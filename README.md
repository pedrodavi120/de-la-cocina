# De La Cocina: Plataforma Web Interativa para Disseminacao e Gestao da Gastronomia Tradicional Argentina

## Instituto Federal de Educacao, Ciencia e Tecnologia do Rio Grande do Norte (IFRN)
### Projeto Final de Conclusao de Curso / Projeto de Ensino

---

## Resumo

O projeto **De La Cocina** consiste em uma aplicacao web desenvolvida no ambito academico do Instituto Federal de Educacao, Ciencia e Tecnologia do Rio Grande do Norte (IFRN). A plataforma tem como objetivo central catalogar, preservar e divulgar receitas, ingredientes e aspectos culturais associados a rica culinaria argentina. O sistema integra interfaces intuitivas para navegacao publica de conteudos gastronomicos e funcionalidades operacionais para gestao completa (criacao, edicao, exclusao e busca semantica) de receitas e ingredientes culinarios.

---

## 1. Introducao e Justificativa

A culinaria tradicional representa um patrimonio imaterial de valor historico, antropologico e cultural. A gastronomia da Argentina resulta da simbiose entre as tradicoes originarias dos povos indigenas (como guaranis e mapuches) e correntes migratorias europeias, destacando-se as influencias espanhola e italiana. Elementos como o asado gaucho, as empanadas regionais, o locro criollo e sobremesas iconicas como os alfajores exigem registro descritivo preciso acerca de seus ingredientes, tecnicas de coccao e variacoes.

Neste contexto, o presente projeto foi concebido para atender a duas demandas essenciais:
1. **Disseminacao cultural e gastronomica:** proporcionar aos usuarios um ambiente digital acessivel, rico em contexto historico, recomendacoes nutricionais e orientacoes praticas.
2. **Aplicacao pratica de engenharia de software e desenvolvimento web:** consolidar competencias tecnicas multidisciplinares englobando arquitetura frontend orientada a componentes, reatividade em tempo real, persistencia local de dados e integracao assincrona com servicos backend para transferencia de midias.

---

## 2. Objetivos

### 2.1. Objetivo Geral
Desenvolver e implementar uma aplicacao web full stack, responsiva e performatica, voltada a documentacao, consulta e gerenciamento de preparacoes culinarias e ingredientes da culinaria argentina.

### 2.2. Objetivos Especificos
- Prover um catalogo estruturado por categorias alimentares (carnes, entradas, doces, acompanhamentos, paes e empanadas, bebidas, molhos e opcoes vegetarianas).
- Implementar mecanismos de busca em tempo real com algoritmo de filtragem instantanea por proximidade nominal e categorica.
- Viabilizar modulos completos de gestao de dados (CRUD - Criacao, Leitura, Atualizacao e Exclusao) para receitas culinarias e insumos/ingredientes.
- Possibilitar a reordenacao dinamica de passos metodologicos e ingredientes por meio de interacoes intuitivas de arrastar e soltar (drag and drop).
- Integrar midias audiovisuais, incluindo visualizadores de alta resolucao em carrossel interativo com ampliacao em tela cheia (lightbox com zoom) e reprodutores de tutoriais do YouTube via iframe incorporado.
- Adotar principios ergonomicos de Interface Humano-Computador (IHC), garantindo legibilidade, consistencia visual e responsividade em multiplos formatos de tela.

---

## 3. Arquitetura e Modelagem do Sistema

A solucao adota uma arquitetura desacoplada dividida em camada de apresentacao (Single Page Application - SPA) e camada de servicos estaticos/backend para ingestao de midia:

### 3.1. Frontend (Camada de Apresentacao)
- **Framework e Biblioteca Base:** React 18 com Vite como ferramenta de empacotamento rapido (HMR e bundling otimizado).
- **Tipagem e Confiabilidade:** TypeScript em conjunto com JavaScript moderno (ES Modules).
- **Roteamento Dinamico:** React Router DOM (v7) com configuracao de rotas declarativas e parametrizacao de entidades via URL amigavel (slugs e identificadores numericos).
- **Estilizacao e Design System:** CSS Modules e variaveis CSS (Vanilla CSS), prevenindo conflitos globais de escopo e implementando microinteracoes suaves, tipografia refinada (Inter e Poppins) e paleta cromatica neutra com alto contraste.
- **Componentes Especializados:**
  - `Swiper` e `Yet-Another-React-Lightbox`: renderizacao performatica de galerias e zoom de imagens em alta definicao.
  - `react-beautiful-dnd`: manipulacao vetorial e reordenacao visual de etapas de preparo e listas de insumos.
  - `SearchBar`: componente de autocompletar com temporizacao debounce (300ms) para consultas instantaneas.

### 3.2. Persistencia de Dados e Sincronizacao
- Armazenamento em memoria persistente no navegador via `LocalStorage`, contendo schema normalizado de categorias, receitas e ingredientes pre-carregados a partir de conjunto amostral (`data.js`).
- Inicializacao deterministica: deteccao automatica de estado e carga inicial de dados no primeiro ciclo de vida da aplicacao.

### 3.3. Backend (Servico de Upload e Midias)
- Ambiente Node.js com framework Express.
- Gerenciamento de transferencias de arquivos multipart/form-data via `multer`, com gravacao estruturada no sistema de arquivos e fornecimento de URLs publicas estaticas com suporte a CORS.

---

## 4. Estrutura de Diretorios

```text
DeLaCocina/
|-- backend/                        # Servidor Node.js / Express
|   |-- uploads/                    # Diretorio de armazenamento de midias
|   |-- package.json                # Dependencias do servico de upload
|   `-- server.js                   # Rotas de upload multipart e servico estatico
|-- public/                         # Ativos estaticos servidos diretamente
|   |-- favicon-la-cocina.png       # Identidade visual da aplicacao
|   `-- imagens/                    # Imagens de categorias, receitas e icones
|-- src/
|   |-- assets/                     # Recursos graficos e ilustracoes
|   |-- components/                 # Componentes reutilizaveis da aplicacao
|   |   |-- carrossel/              # Carrossel interativo de midias com lightbox
|   |   |-- categoria/              # Cartao de categoria de receitas
|   |   |-- categoriaPaginaPrincipal/ # Cartao de destaque da pagina inicial
|   |   |-- feedback/               # Cartao de depoimento de usuarios
|   |   |-- footer/                 # Rodape institucional e links sociais
|   |   |-- header/                 # Barra de navegacao, busca e menu responsivo
|   |   |-- ingrediente/            # Cartao visual de ingrediente catalogado
|   |   |-- InputIngrediente/       # Formularios para compor lista de ingredientes
|   |   |-- inputPasso/             # Linha editavel de modo de preparo
|   |   |-- listagemDeIngredientes/ # Grade de apresentacao de insumos
|   |   |-- listagemdereceitas/     # Listagem das categorias gastronomicas
|   |   |-- receita/                # Cartao de receita com metadados (tempo, porcoes)
|   |   |-- searchBar/              # Mecanismo de busca preditiva e debounce
|   |   `-- YoutubeIframe/          # Integracao com videos tutoriais
|   |-- lib/                        # Constantes, dados seminais, tipos e utilitarios
|   |   |-- constants.ts            # Unidades de medida suportadas
|   |   |-- data.js                 # Base seminal com informacoes culinarias
|   |   |-- types.ts                # Definicoes estruturais e interfaces TypeScript
|   |   `-- utils.ts                # Formatacao numerica, fracoes, slugs e datas
|   |-- paginas/                    # Visualizacoes e rotas da aplicacao
|   |   |-- categorias/             # Pagina de exibicao das categorias e historia culinaria
|   |   |-- CriarReceitas/          # Formulario de publicacao e submissao de receitas
|   |   |-- criaringredientes/      # Formulario de inclusao de novos ingredientes
|   |   |-- EditarReceitas/         # Atualizacao cadastral de receitas existentes
|   |   |-- editarIngrediente/      # Atualizacao cadastral de ingredientes
|   |   |-- ingredientes/           # Catalogo geral de ingredientes
|   |   |-- paginaprincipal/        # Portal de entrada e destaques da plataforma
|   |   |-- receita/                # Visualizacao detalhada de receita individual
|   |   |-- receitas/               # Listagem de receitas por categoria selecionada
|   |   |-- sobre/                  # Secao institucional, historia e contato
|   |   `-- viewIngrediente/        # Detalhes do ingrediente e receitas associadas
|   |-- App.css                     # Estilos complementares de integracao
|   |-- App.jsx                     # Roteador central e layout da aplicacao
|   |-- index.css                   # Variaveis globais, reset e tipografia
|   `-- main.jsx                    # Ponto de entrada do React no DOM
|-- index.html                      # Documento HTML principal
|-- package.json                    # Dependencias do ecossistema React / Vite
`-- vite.config.js                  # Configuracoes do compilador Vite
```

---

## 5. Requisitos e Instalacao do Ambiente

### 5.1. Pre-requisitos
- Node.js (versao 18.x ou superior recomendada)
- Gerenciador de pacotes npm (versao 9.x ou superior)
- Navegador web compativel com padroes ECMAScript modernos

### 5.2. Instalacao das Dependencias

1. Clone o repositorio para o seu ambiente local:
```bash
git clone https://github.com/seu-usuario/de-la-cocina.git
cd de-la-cocina
```

2. Instale as dependencias do modulo frontend:
```bash
npm install
```

3. Instale as dependencias do servico backend:
```bash
cd backend
npm install
cd ..
```

---

## 6. Execucao da Aplicacao

Para a utilizacao integral de todas as capacidades (incluindo o envio e armazenamento de arquivos de imagem locais), recomenda-se a inicializacao simultanea do frontend e do servidor backend.

### 6.1. Inicializacao do Servidor Backend
Em um terminal aberto no diretorio raiz:
```bash
cd backend
node server.js
```
O servico sera disponibilizado no endereco `http://localhost:3000`.

### 6.2. Inicializacao do Servidor Frontend de Desenvolvimento
Em outro terminal no diretorio raiz do projeto:
```bash
npm run dev
```
A aplicacao sera executada em modo de desenvolvimento (por padrao em `http://localhost:5173`).

### 6.3. Compilacao para Producao
Para gerar os artefatos estaticos minificados e otimizados:
```bash
npm run build
```
Os arquivos finais serao gerados no diretorio `dist/`.

---

## 7. Principais Funcionalidades Implementadas

1. **Catalogo de Receitas por Categoria:**
   Segmentacao sistematizada de pratos tradicionais com informacoes de tempo de preparo, numero de porcoes, lista de ingredientes, instrucoes sequenciais passo a passo, substituicoes sugeridas e dicas culinarias.

2. **Catalogo Cruzado de Insumos (Ingredientes):**
   Mapeamento de ingredientes com identificacao visual e navegacao bidirecional: ao acessar um ingrediente, o sistema identifica e lista todas as receitas cadastradas que demandam aquele item especifico.

3. **Pesquisa Instantanea de Receitas:**
   Busca dinamica no cabecalho que efetua consulta por correspondencia de caracteres, exibindo miniatura, titulo e categoria, com suporte a selecao via teclado ou mouse.

4. **Gerenciamento de Conteudo (CRUD):**
   - Criacao e edicao dinamica de receitas com formularios guiados e validacao de campos obrigatorios.
   - Adicao de novos ingredientes ao acervo comum da plataforma.
   - Reordenacao de instrucoes e ingredientes com persistencia estruturada.
   - Exclusao segura com solicitacao previa de confirmacao de acao pelo operador.

5. **Apresentacao Visual com Suporte a Midia Enriquecida:**
   - Visualizacao de fotos em alta resolucao com carrossel tátil.
   - Ampliacao com controle de escala em modal escuro (lightbox com zoom).
   - Execucao de videos demonstrativos incorporados diretamente do YouTube.

---

## 8. Consideracoes Finais e Contribuicoes Academicas

O desenvolvimento do sistema **De La Cocina** possibilitou articular preceitos fundamentais da Ciencia da Computacao e do Desenvolvimento Web moderno com a divulgacao cultural. Os desafios contemplaram a arquitetura orientada a componentes, integracao com APIs HTTP, normalizacao de dados em armazenamento no lado do cliente, padronizacao de interfaces conforme heurísticas de usabilidade e implementacao de layouts responsivos sem dependencia de frameworks de utilitarios pesados.

O codigo-fonte disponibilizado reflete as boas praticas de engenharia de software preconizadas nos cursos de formacao do IFRN, constituindo base solida para trabalhos futuros de expansao em persistencia remota (bancos de dados relacionais ou NoSQL) e sistemas de autenticacao de usuarios.

---

## Licenca e Vinculacao Institucional

Projeto desenvolvido no ambito do **Instituto Federal de Educacao, Ciencia e Tecnologia do Rio Grande do Norte (IFRN)**.
Distribuido para fins estritamente educacionais e cientificos.
