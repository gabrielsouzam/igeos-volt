# Igeos Volt

Dashboard para monitoramento do balanço energético do Sistema Interligado Nacional (SIN), com estimativa de custos operacionais. Desenvolvido para o desafio técnico Igeos.

## Como Rodar

### Pré-requisitos

- Docker e Docker Compose

### Execução

```bash
git clone https://github.com/gabrielsouzam/igeos-volt.git
cd igeos-volt
docker compose up --build
```

- Frontend: http://localhost:5173
- API docs: http://localhost:8000/docs

O banco é populado automaticamente na primeira execução.

## Decisões Técnicas

Documentadas em [`DECISOES.md`](./docs/DECISOES.md).