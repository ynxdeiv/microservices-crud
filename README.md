# 🚀 Microservices CRUD

Projeto de aprendizado de arquitetura de microserviços com Node.js, Express e SQLite, demonstrando comunicação entre serviços independentes.

## 📋 Sobre o Projeto

Este projeto implementa uma arquitetura de microserviços simples com dois serviços independentes que se comunicam via HTTP:

- **Users Service**: Gerenciamento de usuários
- **Orders Service**: Gerenciamento de pedidos vinculados a usuários

## 🏗️ Arquitetura

```
microservices-crud/
│
├── users-service/          # Serviço de Usuários (Porta 3000)
│   ├── db.js              # Configuração do banco SQLite
│   ├── index.js           # API REST de usuários
│   ├── package.json       # Dependências
│   └── users.db           # Banco de dados (gerado automaticamente)
│
├── orders-service/         # Serviço de Pedidos (Porta 3001)
│   ├── db.js              # Configuração do banco SQLite
│   ├── index.js           # API REST de pedidos
│   ├── package.json       # Dependências
│   └── orders.db          # Banco de dados (gerado automaticamente)
│
├── .gitignore             # Arquivos ignorados pelo Git
└── README.md              # Este arquivo
```

### Comunicação entre Microserviços

O **Orders Service** valida a existência de usuários consultando o **Users Service** via HTTP antes de criar ou listar pedidos:

```
Cliente → Orders Service → Users Service (validação)
                ↓
         Cria/Lista pedido
```

## 🛠️ Tecnologias

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **SQLite3** - Banco de dados relacional
- **Axios** - Cliente HTTP para comunicação entre serviços

## 📦 Instalação

### Pré-requisitos

- Node.js (v14 ou superior)
- npm

### Passos

1. Clone o repositório:

```bash
git clone <url-do-repositorio>
cd microservices-crud
```

2. Instale as dependências do Users Service:

```bash
cd users-service
npm install
```

3. Instale as dependências do Orders Service:

```bash
cd ../orders-service
npm install
```

## 🚀 Como Executar

Você precisa executar ambos os serviços simultaneamente em terminais diferentes:

### Terminal 1 - Users Service

```bash
cd users-service
node index.js
```

Servidor rodando em: `http://localhost:3000`

### Terminal 2 - Orders Service

```bash
cd orders-service
node index.js
```

Servidor rodando em: `http://localhost:3001`

## 📚 API Endpoints

### Users Service (Porta 3000)

#### Criar Usuário

```bash
POST /users
Content-Type: application/json

{
  "name": "João Silva"
}
```

#### Listar Todos os Usuários

```bash
GET /users
```

#### Buscar Usuário por ID

```bash
GET /users/:id
```

#### Deletar Usuário

```bash
DELETE /users/:id
```

### Orders Service (Porta 3001)

#### Criar Pedido

```bash
POST /orders
Content-Type: application/json

{
  "user_id": 1,
  "product": "Notebook",
  "quantity": 2
}
```

**Nota**: O `user_id` é validado no Users Service antes de criar o pedido.

#### Listar Todos os Pedidos

```bash
GET /orders
```

#### Buscar Pedido por ID

```bash
GET /orders/:id
```

#### Listar Pedidos de um Usuário

```bash
GET /users/:userId/orders
```

**Nota**: Valida se o usuário existe antes de retornar os pedidos.

#### Deletar Pedido

```bash
DELETE /orders/:id
```

## 🧪 Exemplos de Uso com cURL

```bash
# 1. Criar um usuário
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Maria Santos"}'

# Resposta: {"id": 1, "name": "Maria Santos"}

# 2. Criar um pedido para o usuário
curl -X POST http://localhost:3001/orders \
  -H "Content-Type: application/json" \
  -d '{"user_id": 1, "product": "Mouse Gamer", "quantity": 1}'

# Resposta: {"id": 1, "user_id": 1, "product": "Mouse Gamer", "quantity": 1}

# 3. Listar pedidos do usuário
curl http://localhost:3001/users/1/orders

# 4. Listar todos os usuários
curl http://localhost:3000/users

# 5. Listar todos os pedidos
curl http://localhost:3001/orders
```

## 💡 Conceitos de Microserviços Demonstrados

1. **Independência**: Cada serviço tem seu próprio banco de dados e pode ser desenvolvido/implantado separadamente
2. **Comunicação HTTP**: Serviços se comunicam via chamadas REST API
3. **Validação Distribuída**: Orders Service valida dados consultando Users Service
4. **Portas Diferentes**: Cada serviço roda em sua própria porta
5. **Responsabilidade Única**: Cada serviço gerencia apenas seu domínio

## 🔒 Tratamento de Erros

O projeto implementa tratamento de erros para:

- Usuário não encontrado (404)
- Erros de validação entre serviços
- Erros de banco de dados (500)
- Erros de comunicação entre microserviços

## 📝 Estrutura do Banco de Dados

### Users Service - Tabela `users`

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL
)
```

### Orders Service - Tabela `orders`

```sql
CREATE TABLE orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  product TEXT NOT NULL,
  quantity INTEGER NOT NULL
)
```

## 🤝 Contribuindo

Sinta-se à vontade para fazer fork do projeto e enviar pull requests com melhorias!

## 📄 Licença

ISC

## 👨‍💻 Autor

Desenvolvido como projeto de aprendizado de arquitetura de microserviços.
