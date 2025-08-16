# 🚀 Sistema de Gestão Comportamental

Sistema completo de gestão comportamental para empresas, com funcionalidades multi-tenant, questionários personalizados e analytics avançados.

## ✨ Funcionalidades

- **Multi-tenant**: Cada empresa tem sua própria área isolada
- **Autenticação Segura**: Sistema de login com JWT e NextAuth.js
- **Questionários Inteligentes**: Criação de questionários com diferentes tipos de perguntas
- **Gestão de Usuários**: Controle de colaboradores e permissões
- **Dashboard Analytics**: Visualização de dados em tempo real
- **Personalização**: Logo e cores personalizadas por empresa
- **Responsivo**: Interface adaptável para todos os dispositivos

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 + TypeScript + Tailwind CSS
- **Backend**: Next.js API Routes + Prisma ORM
- **Banco de Dados**: PostgreSQL
- **Autenticação**: NextAuth.js
- **UI Components**: Radix UI + Shadcn/ui
- **Deploy**: Vercel, Railway, ou Heroku

## 🚀 Instalação

### Pré-requisitos

- Node.js 18+
- PostgreSQL
- npm ou yarn

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/gestao-comportamental.git
cd gestao-comportamental
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/gestao_comportamental"

# NextAuth
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"

# Email (para envio de questionários)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"

# API Keys (opcional para MVP)
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
```

### 4. Configure o banco de dados

```bash
# Gere o cliente Prisma
npx prisma generate

# Execute as migrações
npx prisma migrate dev --name init

# (Opcional) Popule com dados de exemplo
npx prisma db seed
```

### 5. Execute o projeto

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no seu navegador.

## 📁 Estrutura do Projeto

```
src/
├── app/                    # App Router do Next.js
│   ├── api/               # API Routes
│   │   ├── auth/          # Autenticação
│   │   └── dashboard/     # APIs do dashboard
│   ├── auth/              # Páginas de autenticação
│   ├── dashboard/         # Dashboard principal
│   └── company/           # Área da empresa
├── components/             # Componentes React
│   ├── ui/                # Componentes base (Button, Input, etc.)
│   ├── forms/             # Formulários específicos
│   └── providers/         # Providers (NextAuth, etc.)
└── lib/                   # Utilitários e configurações
    ├── prisma.ts          # Cliente Prisma
    ├── types.ts           # Tipos TypeScript
    └── utils.ts           # Funções utilitárias
```

## 🔐 Modelo de Dados

### Entidades Principais

- **Company**: Empresa (multi-tenant)
- **User**: Usuários (Admin, Gestor, Colaborador)
- **Questionnaire**: Questionários
- **Question**: Perguntas dos questionários
- **Response**: Respostas dos usuários
- **Plan**: Planos de assinatura
- **Subscription**: Assinaturas das empresas

### Relacionamentos

- Cada empresa tem múltiplos usuários
- Usuários pertencem a uma empresa
- Questionários pertencem a uma empresa
- Respostas são vinculadas a usuários e perguntas

## 🎯 Funcionalidades por Role

### Admin

- Gerenciar empresa (logo, cores, configurações)
- Criar/editar gestores e colaboradores
- Visualizar todos os dados da empresa
- Gerenciar planos e assinaturas

### Gestor

- Criar e gerenciar questionários
- Visualizar respostas e relatórios
- Gerenciar colaboradores da equipe
- Acessar analytics e insights

### Colaborador

- Responder questionários
- Visualizar histórico de respostas
- Acessar perfil pessoal

## 🚀 Deploy

### Vercel (Recomendado)

1. Conecte seu repositório ao Vercel
2. Configure as variáveis de ambiente
3. Deploy automático a cada push

### Railway

1. Conecte seu repositório ao Railway
2. Configure o banco PostgreSQL
3. Configure as variáveis de ambiente
4. Deploy

### Heroku

1. Crie um app no Heroku
2. Adicione o addon PostgreSQL
3. Configure as variáveis de ambiente
4. Deploy via Git

## 📊 Próximos Passos (Roadmap)

### MVP (Atual)

- ✅ Sistema de autenticação
- ✅ Cadastro de empresas e usuários
- ✅ Dashboard básico
- ✅ Estrutura multi-tenant

### Fase 2

- [ ] Criação de questionários
- [ ] Sistema de respostas
- [ ] Relatórios básicos
- [ ] Notificações por email

### Fase 3

- [ ] Analytics avançados
- [ ] Gráficos e visualizações
- [ ] Integração com WhatsApp
- [ ] Planos pagos (Stripe)

### Fase 4

- [ ] IA para análise comportamental
- [ ] Integração com sistemas externos
- [ ] Mobile app
- [ ] API pública

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 🆘 Suporte

- 📧 Email: suporte@gestaocomportamental.com
- 💬 Discord: [Link do servidor]
- 📖 Documentação: [Link da docs]

## 🙏 Agradecimentos

- Next.js team pelo framework incrível
- Prisma team pelo ORM poderoso
- Radix UI pelos componentes acessíveis
- Comunidade open source

---

**Desenvolvido com ❤️ para transformar o comportamento organizacional**
