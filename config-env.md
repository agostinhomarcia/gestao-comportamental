# ⚠️ IMPORTANTE: Configure o arquivo .env.local

Antes de continuar, você precisa criar um arquivo `.env.local` na raiz do projeto com o seguinte conteúdo:

## 1. Crie o arquivo .env.local na raiz do projeto

## 2. Adicione o seguinte conteúdo:

```env
# Supabase Database
DATABASE_URL="postgresql://postgres:Hh2NuDSRUVnvSm18@db.cwxjlabcjndkjrehdzmk.supabase.co:5432/postgres"

# NextAuth
NEXTAUTH_SECRET="sua-chave-secreta-aqui-32-caracteres"
NEXTAUTH_URL="http://localhost:3000"
```

## 3. Gere uma chave secreta para o NextAuth

Execute no terminal:

```bash
openssl rand -base64 32
```

Ou use uma string aleatória de 32 caracteres.

## 4. Depois de criar o arquivo, execute:

```bash
npx prisma migrate dev --name init
```

## Estrutura do arquivo:

```
gestao-comportamental/
├── .env.local          ← CRIE ESTE ARQUIVO
├── prisma/
├── src/
└── ...
```

