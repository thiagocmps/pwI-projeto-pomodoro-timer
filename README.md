# Pomodoro Timer

Uma aplicação web desenvolvida em Vue.js para gerenciamento de tempo utilizando a técnica Pomodoro. Este projeto permite aos usuários criar sessões de foco, gerenciar assuntos de estudo ou trabalho, visualizar citações motivacionais e acompanhar o progresso através de um dashboard intuitivo.

## Funcionalidades

- **Timer Pomodoro**: Sessões de 25 minutos de foco seguidas por pausas curtas (5 minutos) e longas (15 minutos).
- **Dashboard**: Visão geral do progresso, estatísticas e resumo das atividades.
- **Gerenciamento de Assuntos**: Criar, editar e organizar assuntos para estudo ou trabalho.
- **Citações Motivacionais**: Integração com API para exibir citações inspiradoras durante as sessões.
- **Armazenamento Local**: Uso de Pinia para gerenciamento de estado e persistência local.
- **Interface Responsiva**: Design adaptável para diferentes dispositivos.

## Tecnologias Utilizadas

- **Vue 3**: Framework JavaScript progressivo para construção de interfaces de usuário.
- **Vite**: Ferramenta de build rápida e moderna para desenvolvimento frontend.
- **Pinia**: Biblioteca de gerenciamento de estado para Vue.js.
- **Vue Router**: Roteamento oficial para Vue.js.
- **JSON Server**: Simulação de API REST para desenvolvimento e testes.
- **Vitest**: Framework de testes unitários para Vue.js.
- **Vue DevTools**: Ferramentas de desenvolvimento para Vue.js.

## Instalação

1. Clone o repositório:
   ```sh
   git clone <url-do-repositorio>
   cd pwI-projeto-pomodoro-timer
   ```

2. Instale as dependências:
   ```sh
   npm install
   ```

## Como Executar

### Desenvolvimento
Para executar a aplicação em modo de desenvolvimento:
```sh
npm run dev
```

### API Mock
Para simular a API com dados locais (json-server):
```sh
npm run json-server
```

Abra o navegador e acesse `http://localhost:5173` para a aplicação e `http://localhost:3000` para a API mock.

## Testes

Execute os testes com:
```sh
npm test
```

## Estrutura do Projeto

```
src/
├── api/                 # Serviços de API (ex: quotes.service.ts)
├── components/          # Componentes reutilizáveis (AppHeader, MotivationalQuote)
├── router/              # Configuração de rotas
├── stores/              # Stores Pinia (pomodoro, subjects, user)
├── views/               # Páginas da aplicação (Dashboard, Pomodoro, etc.)
├── __tests__/           # Testes unitários
├── App.vue              # Componente raiz
└── main.js              # Ponto de entrada da aplicação

public/                  # Arquivos estáticos
db.json                  # Dados mock para json-server
```

## Scripts Disponíveis

- `npm run dev`: Inicia o servidor de desenvolvimento
- `npm run build`: Builda a aplicação para produção
- `npm run preview`: Visualiza o build de produção
- `npm run json-server`: Inicia o servidor mock de API
- `npm test`: Executa os testes

## Navegador Testado

- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)

