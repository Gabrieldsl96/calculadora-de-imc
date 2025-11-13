# 🧮 Calculadora de IMC

Uma aplicação web moderna para calcular o Índice de Massa Corporal (IMC) construída com Next.js, React e TypeScript. Este projeto permite calcular seu IMC de forma rápida e visualizar em qual categoria você se encontra.

🔗 **[Acesse o site aqui](https://calculadora-de-imc-ten-kappa.vercel.app/)**

## ✨ Funcionalidades

- 🧮 Cálculo automático do IMC
- 📊 Visualização das categorias de IMC (Magreza, Normal, Sobrepeso, Obesidade)
- 🎨 Interface visual com cores indicativas para cada categoria
- ✅ Validação de entrada de dados
- 📱 Design responsivo (mobile, tablet e desktop)
- ⚡ Performance otimizada com Next.js
- 🎨 Interface moderna com Tailwind CSS e shadcn/ui

## 🛠️ Tecnologias Utilizadas

- **Next.js 16.0.1** - Framework React com App Router
- **React 19.2.0** - Biblioteca JavaScript para interfaces
- **TypeScript** - Tipagem estática para JavaScript
- **Tailwind CSS 4** - Framework CSS utilitário
- **shadcn/ui** - Componentes de UI modernos
- **React Hook Form** - Gerenciamento de formulários
- **Zod** - Validação de esquemas
- **Lucide React** - Ícones modernos

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- Node.js (versão 18 ou superior)
- npm, yarn, pnpm ou bun

## 🚀 Como Executar

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd imc-calc
```

2. Instale as dependências:
```bash
npm install
# ou
yarn install
# ou
pnpm install
```

3. Execute o servidor de desenvolvimento:
```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
# ou
bun dev
```

4. Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 📁 Estrutura do Projeto

```
imc-calc/
├── public/
│   └── images/          # Ícones das categorias de IMC
├── src/
│   ├── app/
│   │   ├── layout.tsx   # Layout principal
│   │   ├── page.tsx     # Página principal
│   │   └── globals.css  # Estilos globais
│   ├── components/
│   │   ├── Calculate.tsx    # Componente de cálculo
│   │   ├── Header.tsx       # Cabeçalho da aplicação
│   │   ├── Result.tsx       # Componente de resultados
│   │   └── ui/              # Componentes shadcn/ui
│   │       ├── alert.tsx
│   │       ├── button.tsx
│   │       └── input.tsx
│   └── lib/
│       └── utils.ts     # Funções utilitárias
├── package.json
└── README.md
```

## 🎯 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria a build de produção
- `npm run start` - Inicia o servidor de produção
- `npm run lint` - Executa o linter ESLint

## 📝 Como Usar

1. Digite sua altura em metros (ex: 1.75)
2. Digite seu peso em quilogramas (ex: 70.5)
3. Clique no botão "Calcular"
4. Visualize seu IMC e a categoria correspondente destacada na tela

## 📊 Categorias de IMC

- **Magreza**: IMC entre 0 e 18.4
- **Normal**: IMC entre 18.5 e 24.9
- **Sobrepeso**: IMC entre 25 e 29.9
- **Obesidade**: IMC acima de 30

## 🔧 Personalização

O projeto utiliza componentes modulares e pode ser facilmente personalizado:

- Modifique as cores das categorias em `src/components/Result.tsx`
- Ajuste os estilos globais em `src/app/globals.css`
- Adicione novas funcionalidades seguindo a estrutura de componentes existente

## 👨‍💻 Autor

Gabriel Lemos
