# King's Printer

Plataforma web voltada para cálculos, gestão de recursos e ferramentas de apoio para impressão 3D.

## Arquitetura

O backend é estruturado em uma arquitetura de microserviços separados por domínio de negócio, centralizados atrás de um API Gateway (Nginx) e orquestrados via Docker Compose. Cada microserviço segue a organização em camadas (`routes`, `controllers`, `services`, `repositories` e `models`) com banco de dados isolado.

| Serviço | Domínio | Status |
| :--- | :--- | :--- |
| `iam-service` | Autenticação, cadastro, perfil de usuário e controle de acesso | Em desenvolvimento |
| `catalog-service` | Cadastro de impressoras, filamentos, resinas e perfis de material | Planejado |
| `pricing-service` | Motor de cálculos de custo, tempo estimado e histórico de orçamentos | Planejado |

## Tecnologias

- **Runtime e Linguagem:** Node.js 20, TypeScript
- **Framework HTTP:** Express
- **ORM e Driver de Banco:** Sequelize 6, mysql2
- **Segurança:** bcryptjs (hash de senhas)
- **API Gateway:** Nginx
- **Banco de Dados:** MySQL 8
- **Infraestrutura:** Docker e Docker Compose

## Estrutura do Projeto

```text
kings-printer/
├── backend/
│   ├── iam-service/
│   │   ├── src/
│   │   │   ├── config/
│   │   │   │   └── database.ts
│   │   │   ├── controllers/
│   │   │   │   └── usuario.controller.ts
│   │   │   ├── models/
│   │   │   │   └── usuario.model.ts
│   │   │   ├── repositories/
│   │   │   │   └── usuario.repository.ts
│   │   │   ├── routes/
│   │   │   │   └── usuario.routes.ts
│   │   │   ├── services/
│   │   │   │   └── usuario.service.ts
│   │   │   ├── app.ts
│   │   │   └── server.ts
│   │   ├── .dockerignore
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   └── tsconfig.json
│   ├── .env
│   ├── .gitignore
│   ├── docker-compose.yml
│   └── nginx.conf
├── frontend/
└── README.md
```

## Pré-requisitos

- [Docker](https://www.docker.com/)
- [Docker Compose](https://docs.docker.com/compose/)

## Configuração e Execução

1. Clone o repositório:

```bash
git clone <url-do-repositorio>
cd kings-printer/backend
```

2. Crie o arquivo `.env` dentro da pasta `backend/` com base nas variáveis abaixo:

```env
DB_ROOT_PASSWORD=root123
DB_USER=admin
DB_PASSWORD=admin123
IAM_DB_NAME=iam_db
JWT_SECRET=sua_chave_secreta
```

3. Suba o ambiente com Docker Compose:

```bash
docker compose up -d --build
```

4. Acompanhe os logs (opcional):

```bash
docker compose logs -f iam-service
```

Para encerrar os containers:

```bash
docker compose down
```

Para encerrar e limpar os volumes do banco em desenvolvimento:

```bash
docker compose down -v
```

## Endpoints Disponíveis

Todas as requisições passam pelo API Gateway em `http://localhost:8080`.

### IAM Service (`/api/iam`)

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/api/iam/health` | Verifica o status de execução do serviço |
| `POST` | `/api/iam/usuarios` | Cadastra um novo usuário com senha criptografada |
| `GET` | `/api/iam/usuarios` | Lista os usuários cadastrados (sem expor o hash de senha) |

Exemplo de cadastro (`POST /api/iam/usuarios`):

```json
{
  "nome": "Joao",
  "email": "joao@kingsprinter.com",
  "senha": "senha123"
}
```

## Roadmap

- [x] Ambientação inicial com Docker, MySQL 8 e Nginx Gateway
- [x] Estrutura em camadas com Sequelize e cadastro/listagem de usuários no `iam-service`
- [ ] Implementação de login, emissão de JWT e middleware de autenticação no `iam-service`
- [ ] Configuração de migrations com `sequelize-cli` e documentação Swagger
- [ ] Criação do `catalog-service` (impressoras e materiais)
- [ ] Criação do `pricing-service` (cálculos e orçamentos)
- [ ] Desenvolvimento da interface em `frontend/`