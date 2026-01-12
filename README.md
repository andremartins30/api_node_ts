# API Node.js + TypeScript + PostgreSQL

Template de API RESTful usando Node.js, TypeScript, Express e PostgreSQL para facilitar o início de novos projetos.

## 🚀 Tecnologias

- **Node.js** - Runtime JavaScript
- **TypeScript** - Superset tipado do JavaScript
- **Express** - Framework web minimalista
- **PostgreSQL** - Banco de dados relacional
- **pg** - Client PostgreSQL para Node.js
- **dotenv** - Gerenciamento de variáveis de ambiente
- **ts-node-dev** - Execução e recarga automática em desenvolvimento

## 📁 Estrutura do Projeto

```
api/
├── src/
│   ├── controllers/       # Lógica de negócio e manipuladores de requisições
│   │   └── productsController.ts
│   ├── models/            # Configuração de banco de dados
│   │   └── db.ts
│   └── routes/            # Definição de rotas
│       └── products.ts
├── index.ts               # Ponto de entrada da aplicação
├── tsconfig.json          # Configuração do TypeScript
├── package.json           # Dependências e scripts
└── .env                   # Variáveis de ambiente (não versionado)
```

## ⚙️ Pré-requisitos

- Node.js >= 18.x
- PostgreSQL >= 14.x
- npm ou yarn

## 📦 Instalação

1. Clone o repositório:
```bash
git clone <seu-repositorio>
cd api
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:

Crie um arquivo `.env` na raiz do projeto:
```env
PGHOST=localhost
PGPORT=5432
PGUSER=postgres
PGPASSWORD=sua_senha
PGDATABASE=seu_banco
```

4. Crie a tabela no PostgreSQL:
```sql
CREATE TABLE IF NOT EXISTS produtos (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  descricao TEXT,
  sku VARCHAR(100),
  preco NUMERIC(10,2) NOT NULL,
  ativo BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 🏃 Como Executar

### Modo Desenvolvimento (com recarga automática):
```bash
npm run dev
```

### Modo Produção:
```bash
npm start
```

O servidor estará rodando em `http://localhost:3000`

## 🛣️ Endpoints Disponíveis

### Produtos

#### Listar todos os produtos
```http
GET /products
```

**Resposta de sucesso (200):**
```json
[
  {
    "id": 1,
    "nome": "Produto Exemplo",
    "descricao": "Descrição do produto",
    "sku": "SKU-001",
    "preco": "99.90",
    "ativo": true,
    "created_at": "2026-01-11T20:00:00.000Z",
    "updated_at": "2026-01-11T20:00:00.000Z"
  }
]
```

#### Criar novo produto
```http
POST /products
Content-Type: application/json
```

**Body:**
```json
{
  "nome": "Produto Novo",
  "descricao": "Descrição do produto",
  "sku": "SKU-002",
  "preco": 149.90,
  "ativo": true
}
```

**Resposta de sucesso (201):**
```json
{
  "id": 2,
  "nome": "Produto Novo",
  "descricao": "Descrição do produto",
  "sku": "SKU-002",
  "preco": "149.90",
  "ativo": true,
  "created_at": "2026-01-11T20:30:00.000Z",
  "updated_at": "2026-01-11T20:30:00.000Z"
}
```

**Resposta de erro (400):**
```json
{
  "message": "nome e preco são obrigatórios"
}
```

## 📝 Próximas Funcionalidades

- [ ] Implementar atualização de produtos (PUT/PATCH)
- [ ] Implementar exclusão de produtos (DELETE)
- [ ] Adicionar validação de dados com Zod
- [ ] Implementar autenticação JWT
- [ ] Adicionar testes unitários e de integração
- [ ] Implementar paginação na listagem
- [ ] Adicionar logging estruturado
- [ ] Dockerizar a aplicação

## 📄 Licença

Este projeto é open source e está disponível sob a licença ISC.
