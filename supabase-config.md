# Configuração do Supabase

## Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto com as seguintes variáveis:

```env
# Supabase Database
DATABASE_URL="postgresql://postgres:Hh2NuDSRUVnvSm18@db.cwxjlabcjndkjrehdzmk.supabase.co:5432/postgres"

# NextAuth
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"

# Supabase (opcional para funcionalidades extras)
NEXT_PUBLIC_SUPABASE_URL="https://cwxjlabcjndkjrehdzmk.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="sua-chave-anonima-aqui"

# Email (para envio de questionários)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"
```

## Passos para Configuração

1. **Crie o arquivo `.env.local`** na raiz do projeto
2. **Copie as variáveis acima** para o arquivo
3. **Substitua `your-secret-key-here`** por uma chave secreta aleatória
4. **Execute as migrações** do Prisma

## Gerar Chave Secreta

Para gerar uma chave secreta para o NextAuth, execute:

```bash
openssl rand -base64 32
```

Ou use uma string aleatória de 32 caracteres.

## Executar Migrações

```bash
npx prisma generate
npx prisma migrate dev --name init
```

