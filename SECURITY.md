# Segurança — t4-microservices

Projeto acadêmico. Este documento registra o que foi corrigido e o que continua em aberto por decisão de escopo, para que qualquer avaliador ou colaborador saiba exatamente o que esperar.

## Corrigido nesta rodada

- **Credenciais fora do código**: `school-service` não tem mais usuário/senha de banco hardcoded; vêm de `${DB_USERNAME}` / `${DB_PASSWORD}`, injetadas via `.env` (local) ou `docker-compose.yml` (containers). Também corrigido um bug em que a senha hardcoded (`root`) não batia com a senha real do MySQL definida no `.env`.
- **`.env` fora do controle de versão**: `.gitignore` na raiz agora exclui `.env`, evitando vazamento de segredo no primeiro commit. `.env.example` continua sendo o template público.
- **CORS restrito**: o Gateway não aceita mais `Origin: *`; por padrão libera só `http://localhost:5173` (frontend em dev), configurável via `CORS_ALLOWED_ORIGINS`. Headers liberados restritos a `Content-Type,Authorization`.
- **Rate limiting**: o Gateway aplica um limite de 20 requisições / 10s por IP (em memória, via Bucket4j) em todas as rotas, retornando `429` quando excedido.
- **Actuator reduzido**: o endpoint `gateway` do Actuator (que expõe a tabela de rotas internas) foi removido; só `health` continua exposto.

## Fora de escopo (limitações conhecidas)

- **Sem autenticação/autorização.** Nenhum dos serviços tem Spring Security, login ou tokens. Todos os endpoints de `school-service` e `student-service` são publicamente acessíveis.
- **IDOR não está corrigido de verdade.** Os endpoints `GET/PUT/DELETE /school/{id}` e `/student/{id}` não verificam "dono" do recurso — porque não existe conceito de usuário no sistema. Restringir CORS e adicionar rate limit reduz a superfície de abuso automatizado, mas não impede que qualquer cliente manipule qualquer registro pelo ID. Corrigir isso de verdade exige um modelo de autenticação (ex. Spring Security + JWT) e checagem de ownership nos services — deixado como trabalho futuro.
- **Sem HTTPS/TLS.** Todos os serviços (incluindo a comunicação interna Gateway → serviços e o Feign client entre `student-service` e `school-service`) rodam em HTTP puro. Aceitável para ambiente local/acadêmico, não para produção.
- **Eureka sem autenticação.** O dashboard do Service Registry (`:8761`) é acessível sem senha, expondo a lista de serviços registrados e seus endereços.
- **Swagger/OpenAPI expostos.** `swagger-ui.html` e `api-docs` continuam públicos em ambos os serviços de domínio — mantido de propósito para facilitar teste/avaliação do projeto, mas não deveria ir para produção assim.

## Recomendações para evolução

1. Adicionar Spring Security + JWT no Gateway, propagando identidade para os serviços downstream.
2. Introduzir um modelo de usuário/dono e validar ownership nos services antes de retornar/alterar dados.
3. Habilitar TLS entre Gateway e clientes, e entre serviços internamente.
4. Proteger o dashboard do Eureka com autenticação básica no mínimo.
5. Desabilitar Swagger/Actuator (além de `health`) em um profile de produção.
