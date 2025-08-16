import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession();

    if (!session?.user) {
      return NextResponse.json({ message: "Não autorizado" }, { status: 401 });
    }

    const companyId = session.user.companyId;

    // Buscar estatísticas da empresa
    const [totalUsers, totalQuestionnaires, totalResponses, weeklyResponses] =
      await Promise.all([
        // Total de usuários ativos
        prisma.user.count({
          where: {
            companyId,
            isActive: true,
          },
        }),

        // Total de questionários ativos
        prisma.questionnaire.count({
          where: {
            companyId,
            isActive: true,
          },
        }),

        // Total de respostas hoje
        prisma.response.count({
          where: {
            questionnaire: {
              companyId,
            },
            createdAt: {
              gte: new Date(new Date().setHours(0, 0, 0, 0)),
            },
          },
        }),

        // Respostas da semana passada para calcular taxa
        prisma.response.count({
          where: {
            questionnaire: {
              companyId,
            },
            createdAt: {
              gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
            },
          },
        }),
      ]);

    // Calcular taxa de resposta (simplificado)
    const responseRate =
      totalUsers > 0
        ? Math.round((weeklyResponses / (totalUsers * 7)) * 100)
        : 0;

    return NextResponse.json({
      totalUsers,
      totalQuestionnaires,
      totalResponses,
      responseRate: Math.min(responseRate, 100),
    });
  } catch (error) {
    console.error("Erro ao buscar estatísticas:", error);
    return NextResponse.json(
      { message: "Erro interno do servidor" },
      { status: 500 }
    );
  }
}

