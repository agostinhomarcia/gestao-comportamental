import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      companyName,
      companySlug,
      userName,
      userEmail,
      userPassword,
      userRole,
    } = body;

    // Validações básicas
    if (
      !companyName ||
      !companySlug ||
      !userName ||
      !userEmail ||
      !userPassword
    ) {
      return NextResponse.json(
        { message: "Todos os campos são obrigatórios" },
        { status: 400 }
      );
    }

    // Verificar se o slug da empresa já existe
    const existingCompany = await prisma.company.findUnique({
      where: { slug: companySlug },
    });

    if (existingCompany) {
      return NextResponse.json(
        { message: "Este slug de empresa já está em uso" },
        { status: 400 }
      );
    }

    // Verificar se o email já existe
    const existingUser = await prisma.user.findUnique({
      where: { email: userEmail },
    });

    if (existingUser) {
      return NextResponse.json(
        { message: "Este email já está em uso" },
        { status: 400 }
      );
    }

    // Hash da senha
    const hashedPassword = await bcrypt.hash(userPassword, 12);

    // Criar empresa e usuário em uma transação
    const result = await prisma.$transaction(async (tx) => {
      // Criar empresa
      const company = await tx.company.create({
        data: {
          name: companyName,
          slug: companySlug,
          primaryColor: "#3B82F6",
          secondaryColor: "#1E40AF",
        },
      });

      // Criar usuário
      const user = await tx.user.create({
        data: {
          name: userName,
          email: userEmail,
          password: hashedPassword,
          role: userRole,
          companyId: company.id,
        },
      });

      // Criar plano padrão
      const plan = await tx.plan.create({
        data: {
          name: "Plano Básico",
          description: "Plano gratuito para começar",
          price: 0,
          maxUsers: 10,
          features: [
            "Questionários básicos",
            "Até 10 usuários",
            "Dashboard simples",
          ],
          companyId: company.id,
        },
      });

      // Criar assinatura
      await tx.subscription.create({
        data: {
          companyId: company.id,
          planId: plan.id,
          status: "ACTIVE",
        },
      });

      return { company, user };
    });

    return NextResponse.json(
      {
        message: "Conta criada com sucesso!",
        company: result.company,
        user: {
          id: result.user.id,
          name: result.user.name,
          email: result.user.email,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Erro ao criar conta:", error);
    return NextResponse.json(
      { message: "Erro interno do servidor" },
      { status: 500 }
    );
  }
}

