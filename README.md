# CourseForge AI

O CourseForge AI é um aplicativo educacional para criar cursos personalizados com inteligência artificial e acompanhar o aprendizado por meio de uma experiência gamificada.

## Tecnologias

- Expo e React Native
- React 19 e TypeScript
- Expo Router
- React Native Web
- Neon PostgreSQL
- Drizzle ORM e Drizzle Kit
- ESLint

## Estado atual

Já está disponível uma tela inicial com identidade visual, apresentação da proposta e uma interação que concede os primeiros 50 XP.

A geração de cursos por IA e a persistência completa dos dados ainda estão em desenvolvimento.

## Como executar

Instale as dependências:

```bash
npm install
```

Inicie o projeto:

```bash
npx expo start
```

Para utilizar o banco PostgreSQL do Neon, crie um arquivo `.env` na raiz do projeto com:

```env
DATABASE_URL=sua_string_de_conexao
```

Em seguida, execute:

```bash
npm run db:generate
npm run db:migrate
```
