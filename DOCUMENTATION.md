# Documentação do Projeto

## Visão geral
Este repositório contém dois aplicativos separados:

- `apps/web`: aplicação web construída com React, Vite e TypeScript.
- `apps/mobile`: aplicativo mobile construir com Expo Router, React Native e TypeScript.

A documentação abaixo descreve como rodar cada app, as tecnologias usadas e como executar os testes.

---

## Tecnologias usadas

### Web
- React
- React DOM
- Vite
- TypeScript
- ESLint
- Vitest
- Testing Library (`@testing-library/react`)
- jsdom

### Mobile
- Expo Router
- Expo
- React Native
- React Native Web
- React Native Reanimated
- Expo Image
- Expo Safe Area Context
- Jest
- jest-expo
- @react-native/jest-preset
- `@testing-library/react-native`
- `@testing-library/jest-native`

---

## Estrutura de pastas dos testes

### Web
- `apps/web/src/_test_/unit-test`: testes unitários
- `apps/web/src/_test_/component-test`: testes de componente
- `apps/web/src/_test_/setupTests.ts`: setup global de testes

### Mobile
- `apps/mobile/src/_test_/unit-test`: testes unitários
- `apps/mobile/src/_test_/component-test`: testes de componente
- `apps/mobile/src/_test_/jest.setup.js`: setup global de testes
- `apps/mobile/src/_test_/mocks`: mocks usados pelo Jest

---

## Como executar

### Pré-requisitos
- Node.js instalado (versão compatível com Expo e Vite)
- npm disponível
- Para mobile, é recomendável ter o Expo CLI instalado globalmente, mas não é obrigatório se os scripts do npm forem usados.

### Web

1. Entre na pasta do app web:
   ```bash
   cd apps/web
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Rode em modo de desenvolvimento:
   ```bash
   npm run dev
   ```
4. Para gerar build de produção:
   ```bash
   npm run build
   ```
5. Para rodar lint:
   ```bash
   npm run lint
   ```

### Mobile

1. Entre na pasta do app mobile:
   ```bash
   cd apps/mobile
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Rode o aplicativo no modo de desenvolvimento Expo:
   ```bash
   npm start
   ```
4. Para rodar no navegador web via Expo:
   ```bash
   npm run web
   ```
5. Para rodar no Android:
   ```bash
   npm run android
   ```
6. Para rodar no iOS (macOS necessário):
   ```bash
   npm run ios
   ```
7. Para rodar lint:
   ```bash
   npm run lint
   ```

---

## Como executar os testes

### Web

1. Entre na pasta do app web:
   ```bash
   cd apps/web
   ```
2. Rodar todos os testes:
   ```bash
   npm test
   ```
3. Rodar apenas testes unitários:
   ```bash
   npm run test:unit
   ```
4. Rodar apenas testes de componente:
   ```bash
   npm run test:component
   ```

### Mobile

1. Entre na pasta do app mobile:
   ```bash
   cd apps/mobile
   ```
2. Rodar todos os testes:
   ```bash
   npm test
   ```
3. Rodar apenas testes unitários:
   ```bash
   npm run test:unit
   ```
4. Rodar apenas testes de componente:
   ```bash
   npm run test:component
   ```

---

## Observações
- Cada aplicativo (`web` e `mobile`) tem seu próprio `package.json` e deve ser executado separadamente.
- Se algum comando de teste falhar, verifique se as dependências do projeto foram instaladas corretamente antes de rodar novamente.
- O fluxo geral do app também pode ser consultado no `README.md` raiz, que descreve a navegação e o comportamento esperado do usuário.
