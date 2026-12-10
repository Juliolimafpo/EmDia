# EmDia

O **EmDia** é um aplicativo de autocuidado desenvolvido com React Native. Seu objetivo é ajudar o usuário a acompanhar o consumo diário de água e organizar informações sobre seus medicamentos.

A proposta é reunir esses cuidados em um só lugar, de maneira simples e intuitiva.

## Funcionalidades

- **Início:** visualização do consumo diário de água e acompanhamento de medicamentos.
- **Água:** seleção de volumes, acompanhamento da meta diária e histórico de consumo.
- **Remédios:** visualização dos medicamentos, doses, horários e status.


## Tecnologias utilizadas

- React Native
- Expo SDK 58
- Pacote Expo: 58.1.1
- TypeScript
- Expo Router

## Como executar o projeto

É necessário ter o Node.js instalado.

1. Clone o repositório:

```bash
git clone https://github.com/Juliolimafpo/EmDia.git
```

2. Entre na pasta do projeto:

```bash
cd EmDia
```

3. Instale as dependências:

```bash
npm install
```

4. Inicie o projeto:

```bash
npx expo start
```

## Estrutura do projeto

```text
src/
├── app/
│   ├── _layout.tsx
│   ├── index.tsx
│   ├── Agua.tsx
│   └── Remedio.tsx
│
├── components/
│   ├── button.tsx
│   ├── Card.tsx
│   └── medicineCard.tsx
│
├── context/
│   └── WaterContext.tsx
│
├── routes/
│   └── TabRoute.js
│
└── theme/
```

## Projeto acadêmico

Projeto desenvolvido como atividade prática da disciplina de Webmobile.

## Integrantes

- [Yuri Moura Chaves]
- [Gyselle Alexandre Martins]
- [Francisco Claiton Rodrigues Tavares]
- [Júlio César Azevedo Lima]
- [Gustavo Henrique Alves Moraes]


