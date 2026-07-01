# t4-microservices

Arquitetura de microsserviços com Spring Cloud, containerizados com Docker Compose.

## Arquitetura

```
Cliente
   │
   ▼
CloudGateway (:9090)
   ├──► /school/**  ──► school-service (:8082)  ──► MySQL
   └──► /student/** ──► student-service (:8081) ──► MongoDB
                              │
                              └──► school-service (busca dados da escola)

Todos os serviços se registram em:
Service Registry / Eureka (:8761)
```

## Pré-requisitos

- Docker Desktop instalado e em execução
- Docker Compose v2+

## Como executar

```bash
# Primeira execução (compila as imagens)
docker compose up --build

# Execuções seguintes
docker compose up
```

## Portas e serviços

| Serviço           | Porta  | Descrição                        |
|-------------------|--------|----------------------------------|
| CloudGateway      | 9090   | Ponto de entrada único da API    |
| School Service    | 8082   | CRUD de escolas (MySQL)          |
| Student Service   | 8081   | CRUD de estudantes (MongoDB)     |
| Service Registry  | 8761   | Eureka — descoberta de serviços  |

## Endpoints

### Escolas — via Gateway em `http://localhost:9090`

```bash
# Criar escola
curl -X POST http://localhost:9090/school \
  -H "Content-Type: application/json" \
  -d '{"schoolName":"UFMG","location":"Belo Horizonte","principalName":"João Silva"}'

# Listar todas
curl http://localhost:9090/school

# Buscar por ID
curl http://localhost:9090/school/1
```

### Estudantes — via Gateway em `http://localhost:9090`

```bash
# Criar estudante (schoolId deve existir)
curl -X POST http://localhost:9090/student \
  -H "Content-Type: application/json" \
  -d '{"name":"Maria","age":20,"gender":"F","schoolId":1}'

# Listar todos
curl http://localhost:9090/student

# Buscar por ID (retorna dados da escola aninhados)
curl http://localhost:9090/student/{id}
```

## Documentação da API (Swagger)

- School Service: http://localhost:8082/swagger-ui.html
- Student Service: http://localhost:8081/swagger-ui.html
- Eureka Dashboard: http://localhost:8761

## Configuração

Copie `.env.example` para `.env` e ajuste os valores antes de subir:

```bash
cp .env.example .env
```

## Segurança

Este é um projeto acadêmico. Ver [SECURITY.md](SECURITY.md) para o que foi corrigido (segredos, CORS, rate limiting) e o que fica fora de escopo (autenticação, IDOR, TLS).
