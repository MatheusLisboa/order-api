# Order API

API REST para gerenciamento de pedidos, desenvolvida com Node.js, Express e MongoDB.

## Tecnologias

- Node.js + Express
- MongoDB + Mongoose
- JWT (autenticação)
- bcryptjs (hash de senha)

## Instalação

```bash
# Clone o repositório
git clone <url-do-repo>
cd order-api

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env
# Edite o .env com suas configurações

# Inicie o servidor
npm run dev
```

## Variáveis de Ambiente (.env)

```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/order-api
JWT_SECRET=sua_chave_secreta_aqui
JWT_EXPIRES_IN=1d
```

---

## Endpoints

### Autenticação

#### Registrar usuário
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "123456"}'
```

#### Login (obter token)
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "123456"}'
```
Resposta:
```json
{ "token": "eyJhbGci..." }
```

> Todas as rotas de pedido exigem o header: `Authorization: Bearer <token>`

---

### Pedidos

#### Criar pedido — POST /order
```bash
curl -X POST http://localhost:3000/order \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "numeroPedido": "v10089015vdb-01",
    "valorTotal": 10000,
    "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
    "items": [
      { "idItem": "2434", "quantidadeItem": 1, "valorItem": 1000 }
    ]
  }'
```

#### Buscar pedido — GET /order/:orderId
```bash
curl http://localhost:3000/order/v10089015vdb-01 \
  -H "Authorization: Bearer <token>"
```

#### Listar todos — GET /order/list
```bash
curl http://localhost:3000/order/list \
  -H "Authorization: Bearer <token>"
```

#### Atualizar pedido — PUT /order/:orderId
```bash
curl -X PUT http://localhost:3000/order/v10089015vdb-01 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "valorTotal": 20000,
    "items": [
      { "idItem": "2434", "quantidadeItem": 2, "valorItem": 1000 }
    ]
  }'
```

#### Deletar pedido — DELETE /order/:orderId
```bash
curl -X DELETE http://localhost:3000/order/v10089015vdb-01 \
  -H "Authorization: Bearer <token>"
```

---

## Mapeamento de Campos

| Recebido (request)  | Salvo no banco (MongoDB) |
|---------------------|--------------------------|
| numeroPedido        | orderId                  |
| valorTotal          | value                    |
| dataCriacao         | creationDate             |
| items[].idItem      | items[].productId        |
| items[].quantidadeItem | items[].quantity      |
| items[].valorItem   | items[].price            |

## Códigos HTTP utilizados

| Código | Situação                        |
|--------|---------------------------------|
| 200    | Sucesso                         |
| 201    | Recurso criado                  |
| 400    | Dados inválidos                 |
| 401    | Não autenticado                 |
| 404    | Recurso não encontrado          |
| 409    | Recurso já existe               |
| 500    | Erro interno do servidor        |
