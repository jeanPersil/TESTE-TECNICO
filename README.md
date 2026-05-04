# Teste Técnico - Gerador de Relatório de Tarefas

Esta aplicação processa um arquivo de log de tarefas (`data.json`) e gera um relatório estatístico (`result.json`) com informações sobre os funcionários e tarefas executadas.

## Tecnologias Utilizadas
- **JavaScript (Node.js)**: Lógica de negócio e manipulação de arquivos (utilizando ES Modules e métodos puros de array/objetos).
- **Docker & Docker Compose**: Para containerização e execução isolada da aplicação.

## Como Executar

A aplicação foi desenvolvida para ser executada exclusivamente via container, sem a necessidade de instalar o Node.js na sua máquina local.

1. Certifique-se de ter o Docker e o Docker Desktop (ou Docker Compose) instalados e rodando.
2. Abra o terminal na raiz do projeto.
3. Execute o seguinte comando:

\`\`\`bash
docker compose up --build
\`\`\`

4. Após a execução, o container será encerrado automaticamente e o arquivo `result.json` será gerado na raiz do projeto contendo o relatório final.

## Estrutura do Projeto
- `app.js`: Arquivo principal responsável por orquestrar a leitura e escrita.
- `taskService.js`: Arquivo focado exclusivamente nas regras de negócio matemáticas e agrupamentos (Separation of Concerns).
- `Dockerfile` / `docker-compose.yml`: Configurações de ambiente e execução.