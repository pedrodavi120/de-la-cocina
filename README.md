<div align="center">
  <img src="docs/logo-badge.png" alt="De La Cocina" width="220" />

  <h1>De La Cocina</h1>

  <p>Plataforma web <strong>Full Stack</strong> para disseminação, catálogo e gestão da gastronomia tradicional argentina.</p>

  <p>
    <img src="https://img.shields.io/badge/Java-17-ED8B00?logo=openjdk&logoColor=white" alt="Java 17" />
    <img src="https://img.shields.io/badge/Spring%20Boot-3.4-6DB33F?logo=springboot&logoColor=white" alt="Spring Boot 3.4" />
    <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black" alt="React 18" />
    <img src="https://img.shields.io/badge/TypeScript-Ready-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/License-MIT-green.svg" alt="License: MIT" />
  </p>
</div>

> **Origem Acadêmica e Evolução para Portfólio**
> Este projeto nasceu originalmente como um **projeto acadêmico no Instituto Federal de Educação, Ciência e Tecnologia do Rio Grande do Norte (IFRN)** e foi posteriormente **rearquitetado e evoluído para um desenvolvimento Full Stack de portfólio** — substituindo o antigo servidor de upload em Node.js/Express por uma **API REST robusta em Java 17 + Spring Boot 3.4**, persistência relacional (JPA / H2 / PostgreSQL), validação e hardening de segurança, testes automatizados e Docker.
>
> **Contribuidores Originais (IFRN):** [@ze-vine](https://github.com/ze-vine) (**José Vine**) e [@joao-victor-f](https://github.com/joao-victor-f) (**João Víctor**).
>
> **Repositório Base Original (2024):** [`marmundo/projeto-ensino-2024`](https://github.com/marmundo/projeto-ensino-2024) (fork histórico: [`pedrodavi120/projeto-ensino-2024`](https://github.com/pedrodavi120/projeto-ensino-2024)).

---

## Sumário

- [Preview (Capturas de Tela)](#preview-capturas-de-tela)
- [Sobre o Projeto](#sobre-o-projeto)
- [Arquitetura](#arquitetura)
- [Stack Tecnológica](#stack-tecnológica)
- [Funcionalidades](#funcionalidades)
- [API REST & Swagger](#api-rest--swagger)
- [Como Executar Localmente](#como-executar-localmente)
- [Executar com Docker](#executar-com-docker)
- [Deploy no Render](#deploy-no-render)
- [Testes e Qualidade](#testes-e-qualidade)
- [Segurança](#segurança)
- [Contribuidores](#contribuidores)
- [Como Contribuir](#como-contribuir)
- [Roadmap](#roadmap)
- [Licença](#licença)

---

## Preview (Capturas de Tela)

### Página Inicial
![Página inicial — De La Cocina](docs/screenshots/home.png)

| Categorias Gastronômicas | Receitas por Categoria |
| :----------------------: | :--------------------: |
| ![Categorias](docs/screenshots/categorias.png) | ![Receitas por categoria](docs/screenshots/receitas.png) |

| Detalhe da Receita (Locro Criollo) | Catálogo de Ingredientes |
| :--------------------------------: | :----------------------: |
| ![Detalhe da receita](docs/screenshots/receita-detalhe.png) | ![Ingredientes](docs/screenshots/ingredientes.png) |

| Nova Receita (Formulário CRUD) | Sobre & Origem IFRN |
| :----------------------------: | :-----------------: |
| ![Criar receita](docs/screenshots/criar-receita.png) | ![Sobre o projeto](docs/screenshots/sobre.png) |

### Documentação Interativa da API (Swagger UI / OpenAPI 3.1)
![Swagger UI — De La Cocina API](docs/screenshots/swagger-api.png)

---

## Sobre o Projeto

**De La Cocina** cataloga receitas, ingredientes e contexto histórico da culinária argentina (como *Locro Criollo*, *Empanadas*, *Parrilla*, *Alfajor*, *Chimichurri* e *Dulce de Leche*), permitindo consulta interativa por categoria, busca instantânea e gerenciamento completo (CRUD) de receitas e ingredientes.

A evolução de portfólio manteve o design visual e a resiliência offline do projeto acadêmico original, adicionando uma camada de backend profissional em **Java / Spring Boot** com sincronização transparente entre API REST e cache local (`localStorage`).

---

## Arquitetura

```mermaid
flowchart LR
    U[Usuário / Navegador] --> FE[Frontend SPA<br/>React 18 + Vite + TypeScript]
    FE -->|REST JSON / Multipart<br/>VITE_API_BASE_URL| API[Backend REST<br/>Java 17 + Spring Boot 3.4]
    FE -.->|Fallback offline| LS[(localStorage)]
    API --> SVC[Camada de Serviços<br/>Catalogo / FileStorage / Contato]
    SVC --> JPA[Spring Data JPA / Hibernate]
    JPA --> DB[(H2 Dev / PostgreSQL Prod)]
    SVC --> FS[(Uploads Validados<br/>MIME + Magic Bytes)]
```

### Estrutura do Repositório

```text
de-la-cocina/
├── .github/
│   ├── ISSUE_TEMPLATE/         # Templates de bug e feature request
│   └── PULL_REQUEST_TEMPLATE.md
├── backend/                    # API REST Java 17 + Spring Boot 3.4
│   ├── src/main/java/br/edu/ifrn/delacocina/
│   │   ├── config/             # CORS, Security Headers, Static Uploads, DataSeeder, OpenAPI
│   │   ├── controller/         # Catalogo, Upload, Contato e GlobalExceptionHandler
│   │   ├── dto/                # Java Records + Bean Validation
│   │   ├── exception/          # Exceções de domínio
│   │   ├── model/              # Entidades JPA
│   │   ├── repository/         # Spring Data Repositories
│   │   └── service/            # Regras de negócio e upload seguro
│   ├── src/main/resources/     # application.properties, prod profile, seed-data.json
│   ├── src/test/java/          # Testes de integração com MockMvc
│   ├── Dockerfile              # Build multi-stage com usuário non-root
│   ├── mvnw / mvnw.cmd         # Maven Wrapper
│   └── pom.xml
├── public/                     # Assets estáticos (imagens e favicon)
├── src/                        # Frontend React 18 + Vite + TypeScript
│   ├── components/             # Header, Footer, Carrossel, SearchBar, YouTubeIframe, etc.
│   ├── context/                # Internacionalização (i18n)
│   ├── lib/                    # api.ts, utils.ts, types.ts, data.js, testes Vitest
│   └── paginas/                # Páginas e fluxos CRUD
├── Dockerfile                  # Build SPA + Nginx com headers de segurança
├── docker-compose.yml          # Orquestração Full Stack (+ profile postgres)
├── nginx.conf                  # Configuração Nginx + CSP
├── .env.example                # Variáveis de ambiente de referência
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
├── SECURITY.md
└── README.md
```

---

## Stack Tecnológica

### Backend
- **Java 17 (LTS)** & **Spring Boot 3.4.4**
- **Spring Web** (API REST) + **Spring Data JPA / Hibernate** + **Flyway** (`V1__initial_schema.sql`, `ddl-auto=validate`)
- **Spring Cache** (`@Cacheable` / `@CacheEvict` em `bootstrap` e `categorias`)
- **Segurança defensiva:** `RateLimitFilter` (429 + `Retry-After`), `WriteApiKeyFilter` opcional (`APP_WRITE_API_KEY` com comparação em tempo constante), upload via *magic bytes*
- **H2 Database** (desenvolvimento/testes) & **PostgreSQL** (profile `prod`)
- **Jakarta Bean Validation** & RFC 7807 `ProblemDetail`
- **Springdoc OpenAPI / Swagger UI** (`2.8.5`)
- **Spring Boot Actuator** (`/actuator/health`)
- **JUnit 5 + Spring Boot Test + MockMvc**

### Frontend
- **React 18** + **Vite 6** + **TypeScript**
- **React Router DOM v7** (rotas dinâmicas e lazy loading)
- **CSS Modules** (design system próprio preservado)
- **Swiper**, **Yet Another React Lightbox**, **react-beautiful-dnd**, **Lucide Icons**
- **Vitest** (testes unitários de utilitários e sanitização)

### Infraestrutura & Qualidade
- **Docker** (multi-stage builds, runtime non-root no backend e Nginx com CSP no frontend)
- **Docker Compose** (H2 padrão + profile opcional `postgres`)
- **Render Blueprint** (`render.yaml`)

---

## Funcionalidades

- **Catálogo de Receitas por Categoria:** 9 categorias tradicionais, 7 receitas detalhadas e 34 ingredientes carregados automaticamente via `DataSeeder` a partir de `seed-data.json`.
- **Busca Instantânea:** filtragem em tempo real por nome, descrição e categoria (`SearchBar` + endpoint `GET /api/v1/receitas?q=...`).
- **CRUD Completo:** criação, edição, visualização e exclusão de receitas e ingredientes com reordenação por *drag and drop*.
- **Navegação Cruzada:** cada ingrediente lista automaticamente as receitas que o utilizam.
- **Upload Seguro de Imagens:** validação por allowlist de MIME/extensão, assinatura binária (*magic bytes*), bloqueio de SVG/HTML/JS, UUID no nome do arquivo e proteção contra *path traversal*.
- **Mídia Enriquecida:** carrossel com zoom em lightbox e vídeos incorporados via `youtube-nocookie.com` com validação estrita de ID.
- **Formulário de Contato Persistido:** endpoint `POST /api/v1/contato` com validação e armazenamento no banco de dados.
- **Resiliência Offline:** caso o backend não esteja em execução, o frontend mantém operação transparente com cache em `localStorage`.

---

## API REST & Swagger

Com o backend ativo em `http://localhost:8080`:

- **Swagger UI:** `http://localhost:8080/swagger-ui.html`
- **OpenAPI JSON:** `http://localhost:8080/v3/api-docs`
- **Health Check:** `http://localhost:8080/actuator/health`

### Principais Endpoints

| Método | Rota | Descrição |
| ------ | ---- | --------- |
| `GET` | `/api/v1/bootstrap` | Retorna categorias, receitas e ingredientes iniciais |
| `GET` | `/api/v1/categorias` | Lista todas as categorias |
| `GET` | `/api/v1/receitas` | Lista receitas (filtros opcionais: `q`, `categoriaPath`) |
| `GET` | `/api/v1/receitas/paged` | Lista receitas paginadas (`page`, `size`, `q`, `categoriaPath`) |
| `GET` | `/api/v1/receitas/{id}` | Busca receita por ID |
| `GET` | `/api/v1/receitas/by-path?path=...` | Busca receita por slug/path |
| `POST` | `/api/v1/receitas` | Cria nova receita |
| `PUT` | `/api/v1/receitas/{id}` | Atualiza receita |
| `DELETE` | `/api/v1/receitas/{id}` | Remove receita |
| `GET` | `/api/v1/ingredientes` | Lista ingredientes |
| `GET` | `/api/v1/ingredientes/{id}` | Busca ingrediente por ID |
| `GET` | `/api/v1/ingredientes/by-path?path=...` | Busca ingrediente por slug/path |
| `POST` | `/api/v1/ingredientes` | Cria novo ingrediente |
| `PUT` | `/api/v1/ingredientes/{id}` | Atualiza ingrediente |
| `DELETE` | `/api/v1/ingredientes/{id}` | Remove ingrediente e desvincula de receitas |
| `POST` | `/api/v1/uploads` | Upload de até 10 imagens (também aceita `/upload`) |
| `POST` | `/api/v1/contato` | Registra mensagem de contato |

---

## Como Executar Localmente

### Pré-requisitos
- **Java 17+**
- **Node.js 20+** e **npm 9+**

### 1. Clonar e configurar variáveis
```bash
git clone https://github.com/pedrodavi120/de-la-cocina.git
cd de-la-cocina
cp .env.example .env
```

### 2. Iniciar o Backend (Java / Spring Boot)
No Linux/macOS:
```bash
cd backend
./mvnw spring-boot:run
```
No Windows PowerShell:
```powershell
cd backend
.\mvnw.cmd spring-boot:run
```
API disponível em `http://localhost:8080`.

### 3. Iniciar o Frontend (React / Vite)
Em outro terminal, na raiz do projeto:
```bash
npm install
npm run dev
```
Aplicação disponível em `http://localhost:5173`.

---

## Executar com Docker

```bash
docker compose up --build
```

- Frontend: `http://localhost:8088`
- Backend API: `http://localhost:8080`
- Swagger UI: `http://localhost:8080/swagger-ui.html`

Para subir com PostgreSQL opcional, defina as credenciais no `.env` (sem senhas padrão no repositório) e aponte o backend para o banco:
```bash
POSTGRES_PASSWORD="sua-senha-forte" \
SPRING_PROFILES_ACTIVE=prod \
SPRING_DATASOURCE_URL="jdbc:postgresql://postgres:5432/delacocina" \
SPRING_DATASOURCE_USERNAME=delacocina \
SPRING_DATASOURCE_PASSWORD="sua-senha-forte" \
SPRING_JPA_DDL_AUTO=update \
docker compose --profile postgres up --build
```

---

## Deploy no Render

O repositório inclui um Blueprint pronto em [`render.yaml`](render.yaml) para subir os dois serviços no Render:

- **Backend (`delacocina-api`):** Docker Web Service (`backend/Dockerfile`), health check em `/actuator/health`.
- **Frontend (`delacocina-web`):** Static Site (`npm ci && npm run build`, publicação em `dist/`, rewrite SPA `/* -> /index.html`).

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://dashboard.render.com/blueprint/new?repo=https://github.com/pedrodavi120/de-la-cocina)

**Observações importantes sobre o plano gratuito do Render:**
- O sistema de arquivos do Web Service gratuito é **efêmero**: o banco H2 local e os uploads em `/app/uploads` são reiniciados em redeploys ou *spin-down*. Para persistência real, ative `SPRING_PROFILES_ACTIVE=prod` com PostgreSQL gerenciado e use object storage (S3/R2) para uploads.
- Após inatividade, o *cold start* da JVM Spring Boot leva cerca de **30–60 segundos**.
- Após criar os serviços, configure `VITE_API_BASE_URL`, `APP_CORS_ALLOWED_ORIGINS` e `APP_PUBLIC_BASE_URL` com as URLs `*.onrender.com` geradas.

---

## Testes e Qualidade

### Frontend
```bash
npm run lint
npm test
npm run build
```

### Backend
```bash
cd backend
./mvnw test -B        # Linux/macOS
.\mvnw.cmd test -B    # Windows PowerShell
```

---

## Segurança

Consulte [SECURITY.md](SECURITY.md) para a política de reporte de vulnerabilidades e a lista de controles implementados (validação de uploads via magic bytes, bloqueio de SVG/XSS, sanitização de URLs e IDs de YouTube, CORS por allowlist, headers de segurança e RFC 7807 `ProblemDetail` sem vazamento de stack traces).

---

## Contribuidores

- **[@ze-vine](https://github.com/ze-vine) (José Vine)** — *Contribuidor original (Projeto Acadêmico IFRN, 2024)*
- **[@joao-victor-f](https://github.com/joao-victor-f) (João Víctor)** — *Contribuidor original (Projeto Acadêmico IFRN, 2024)*
- **[@pedrodavi120](https://github.com/pedrodavi120) (Pedro Davi)** — *Evolução Full Stack para portfólio (Java 17 / Spring Boot, segurança, testes e Docker)*

---

## Como Contribuir

Contribuições são bem-vindas! Leia [CONTRIBUTING.md](CONTRIBUTING.md) e siga nosso [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

---

## Roadmap

- [ ] Autenticação multiusuário com Spring Security (JWT / OAuth2)
- [ ] Armazenamento de imagens em object storage (S3 / Cloudflare R2)
- [x] Paginação nos endpoints de listagem (`/api/v1/receitas/paged`)
- [x] Migrations versionadas com Flyway (`V1__initial_schema.sql`)
- [x] Rate limiting por IP (`RateLimitFilter`) e guarda opcional `X-API-Key` (`WriteApiKeyFilter`)

---

## Licença

Distribuído sob a licença **MIT**. Veja [LICENSE](LICENSE) para mais detalhes.
