
# 🌿 NutriIA — Alimentação Inteligente

O NutriIA é uma aplicação web que utiliza Inteligência Artificial para gerar sugestões de cardápios personalizados, considerando os objetivos, as preferências alimentares, as restrições, o orçamento e os alimentos disponíveis do usuário.

## 📌 Sobre o projeto

Este projeto foi desenvolvido como atividade extra da disciplina de Inteligência Artificial do curso de Análise e Desenvolvimento de Sistemas da Unibalsas.

- **Desenvolvedora:** Victórya Lima Souza 
- **Professor:** Marcos David Souza Ramos
- **Disciplina:** Inteligência Artificial
- **Semestre:** 2026.2

## 🎯 Problema

Muitas pessoas possuem dificuldades para organizar sua alimentação de acordo com seus objetivos, sua rotina e suas condições financeiras.

O NutriIA busca facilitar esse planejamento utilizando Inteligência Artificial para interpretar as necessidades informadas pelo usuário e gerar sugestões personalizadas de alimentação.

## ✨ Funcionalidades

- Geração de cardápios personalizados.
- Sugestões de refeições conforme o objetivo alimentar.
- Consideração das preferências e restrições alimentares.
- Sugestões de receitas e modos de preparo.
- Lista de compras.
- Alternativas econômicas.
- Aproveitamento dos alimentos disponíveis em casa.
- Interface responsiva.
- Integração com a API do Google Gemini.

## 🚀 Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| HTML5 | Estrutura da interface |
| CSS3 | Estilização e responsividade |
| JavaScript | Interatividade e comunicação com a API |
| Node.js | Execução do back-end |
| Express | Criação do servidor e das rotas |
| Google Gemini | Geração inteligente de cardápios |
| Dotenv | Gerenciamento de variáveis de ambiente |
| GitHub | Versionamento e compartilhamento do código |
| Render | Hospedagem da aplicação web |
| Express Rate Limit | Limitação de requisições à API |

## 🧠 Inteligência Artificial

O sistema utiliza a API do Google Gemini, por meio do modelo `gemini-3.5-flash-lite`.

A IA recebe as informações preenchidas pelo usuário e interpreta suas necessidades por meio de um prompt estruturado.

A resposta gerada contém sugestões de refeições, modos de preparo, listas de compras, alternativas econômicas e orientações de organização alimentar.

A Inteligência Artificial é a parte central da aplicação, pois é responsável pela interpretação das informações e pela geração personalizada dos cardápios.

## 🔄 Fluxo de funcionamento

```mermaid
flowchart TD
    A[Usuário] --> B[Formulário HTML]
    B --> C[JavaScript]
    C --> D[API Node.js e Express]
    D --> E[Construção do prompt]
    E --> F[Google Gemini]
    F --> G[Cardápio personalizado]
    G --> H[Exibição na interface]
```

## 📁 Estrutura do projeto

```text
NutriIA/
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## ⚙️ Como executar o projeto

### 1. Pré-requisitos

- Node.js compatível com as dependências instaladas.
- NPM.
- Chave de API do Google Gemini.
- Conexão com a internet.

### 2. Instalar as dependências

Abra o terminal na pasta do projeto e execute:

```bash
npm install
```

### 3. Configurar a chave da API

Acesse o Google AI Studio:

https://aistudio.google.com/apikey

Crie uma chave de API e um arquivo `.env` na raiz do projeto.

Utilize a seguinte configuração:

```env
GEMINI_API_KEY=sua_chave_aqui
PORT=3000
```

Substitua `sua_chave_aqui` pela chave gerada.

Nunca compartilhe ou publique sua chave de API.

### 4. Iniciar o servidor

```bash
node server.js
```

### 5. Acessar a aplicação

Abra o navegador e acesse:

http://localhost:3000

## 🔗 Rotas da API

| Método | Rota | Descrição |
|---|---|---|
| GET | /api/health | Verifica o funcionamento do servidor |
| POST | /api/cardapio | Gera o cardápio personalizado |

## 🧪 Cenários de teste

Foram definidos três cenários para avaliar o sistema:

1. Alimentação equilibrada.
2. Ganho de massa muscular vegetariano.
3. Alimentação com múltiplas restrições e informações contraditórias.

Os cenários utilizam dados fictícios para preservar a privacidade dos usuários.

## ⚠️ Limitações

- O sistema depende de conexão com a internet.
- A geração de cardápios depende da disponibilidade da API.
- A inteligência artificial pode apresentar informações incorretas.
- Os preços dos alimentos não são consultados em tempo real.
- O sistema não realiza acompanhamento nutricional profissional.
- As sugestões precisam ser verificadas, especialmente em casos de alergias alimentares.

## 🔮 Melhorias futuras

- Cadastro e autenticação de usuários.
- Histórico de cardápios.
- Exportação de cardápios em PDF.
- Planejamento alimentar semanal.
- Integração com banco de dados.
- Consulta de preços de alimentos.
- Validação adicional das restrições alimentares.

## 🔒 Segurança e privacidade

A chave da API é armazenada em uma variável de ambiente e não deve ser publicada no GitHub.

O arquivo `.gitignore` impede o versionamento do arquivo `.env`.

Não devem ser utilizados dados pessoais ou médicos reais durante os testes.


## 🌐 Acesse o sistema

O NutriIA está disponível online por meio da plataforma Render.

🔗 [Acessar NutriIA](https://nutriia-cbsn.onrender.com/)

Por utilizar uma hospedagem gratuita, o sistema pode demorar alguns segundos para iniciar após um período de inatividade.


## 📋 Aviso

O NutriIA possui finalidade acadêmica e educativa. As sugestões geradas não substituem o acompanhamento de um nutricionista.

## 👩‍💻 Autora

**Victórya Lima Souza**

Acadêmica de Análise e Desenvolvimento de Sistemas.

Unibalsas — 2026.

---

🌿 NutriIA — Sua alimentação, do seu jeito.
