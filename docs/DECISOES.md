# Decisões Técnicas — Igeos Volt
 
## Stack
 
**Python + FastAPI** por familiaridade pessoal e já ter trabalhado em projetos anteriores. Além disso, o ecossistema também é muito propício para projetos que necessitam manipular dados, com diversas bibliotecas que auxiliam. 
 
**SQLModel** pois ele unifica Pydantic e SQLAlchemy em uma só biblioteca.
 
**PostgreSQL** por tratar de um banco de dados relacional e já ter utilizado anteriormente.
 
**React + TypeScript + Recharts** — React por domínio prévio e ter trabalho em projetos anteriores. TypeScript pela tipagem dos dados. Recharts pela integração nativa com React e suporte a gráficos compostos, além de também já ter utilizado em projetos anteriores. Optei pelo react vanilla em vez do next.js por ser um projeto mais simples e não necessitar de tantas funcionalidades que o next.js oferece.

## Arquitetura

**Backend** Optei por organizar em camadas. Em `routes` temos os endpoints; em `services` temos a lógica de negócio extraída para essa camada a parte; em `models`/`schemas` a modelagem dos dados e classes. Também temos migrações via Alembic para ter controle de versão das alterações no banco.

**Frontend** foi construído com componentes reutilizáveis, além de uma definição dos `types` utilizados que garantem mais consistência nos tipos manipulados. Também há um `useEnergy` que encapsula todas as chamadas à API via SWR, gerenciando cache, loading e erro em um arquivo.

## Recorte Temporal

Utilizei dados de 2020 a 2024. Esse intervalo é suficiente para observar tendências e padrões sazonais, sem pesar a ingestão.
 
## Escala dos Dados
 
O dataset da Base dos Dados armazena valores sem separador decimal. Ao comparar com dados reais do ONS vi que o fator de correção é **÷ 10⁸**. Assim, essa divisão é aplicada logo na ingestão em que o banco armazena valores já em MWmed reais. 
 
## CVU: Dado Real
 
Extraí o CVU médio do dataset oficial `CVU_USINA_TERMICA_2024` (ONS). Filtrei usinas ativas (CVU > 0), calculei a média por usina ao longo do ano e depois a média geral. O resultado de **R$ 813,54/MWh** é usado como default.
 
## Custo: MWmed → MWh
 
Os registros são horários. A soma dos MWmed no período equivale ao total em MWh. O custo é `Σ(geracao_termica) × CVU` — sem conversão adicional necessária.
 
## API: Endpoints

Os endpoints em questão foram pensados para atender às dores do cliente, e trazer dados que agregassem e de fato fossem úteis para melhor entedimento.

| Endpoint | Retorno |
|----------|---------|
| `/kpis` | Médias de geração por fonte, carga total e percentuais |
| `/generation-mix` | Série temporal de geração por matriz energética |
| `/subsystems-comparison` | Geração, carga e intercâmbio por região |
| `/cost-estimate` | Custo estimado da geração térmica por subsistema |
| `/filters` | Anos e subsistemas disponíveis no banco |
| `/insights` | Crescimento de renováveis, anomalias térmicas e dependência regional |
 
## Docker
 
Ao longo do desenvolvimento utilizei somente o PostgreSQL em container e tanto o backend como o frontend executei localmente para ter a meu favor o hot-reload. Em produção há `docker-compose` com os 3 serviços.

Os dados são importados via script no momento da inicialização do container, e antes de importar verifica se os dados já estão presentes no banco.


> As variáveis de ambiente (credenciais do banco, URLs) estão em hardcode no `docker-compose.yml` por se tratar de um ambiente exclusivamente local. Em um cenário com ambientes de desenvolvimento/produção, seriam gerenciadas via `.env` e nunca versionadas.