# 🌐 Web App - Guia de Desenvolvimento

## 🏗️ Estrutura da Aplicação Web

Esta é uma aplicação React + Vite com estilos em Styled-Components.

### Estrutura Padrão

```
src/
├── @types/              # Tipos e interfaces globais
├── screens/             # Telas/Páginas
├── components/          # Componentes reutilizáveis
├── store/              # Estado global (Context API)
├── utils/              # Funções utilitárias
├── hooks/              # Hooks customizados
├── constants/          # Constantes
├── assets/             # Imagens e assets
└── _test_/             # Testes
```

## 🎯 Como Criar Uma Nova Screen/Página

### 1. Criar a pasta em `src/screens/`

```bash
mkdir src/screens/Products
```

### 2. Criar os 3 arquivos padrão

**src/screens/Products/index.tsx:**
```tsx
import { useProductsHook } from './hook';
import { ProductsContainer, ProductList, ProductCard } from './style';

export default function Products() {
  const { products, handleAddToCart } = useProductsHook();

  return (
    <ProductsContainer>
      <h1>Produtos</h1>
      <ProductList>
        {products.map(product => (
          <ProductCard key={product.id}>
            <h3>{product.name}</h3>
            <p>R$ {product.price.toFixed(2)}</p>
            <button onClick={() => handleAddToCart(product.id)}>
              Adicionar ao Carrinho
            </button>
          </ProductCard>
        ))}
      </ProductList>
    </ProductsContainer>
  );
}
```

**src/screens/Products/hook.tsx:**
```tsx
import { useState, useEffect } from 'react';
import { useAppContext } from '@/store';

export interface Product {
  id: string;
  name: string;
  price: number;
}

export const useProductsHook = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const { isLoading, setIsLoading } = useAppContext();

  useEffect(() => {
    // Simular chamada de API
    setIsLoading(true);
    setTimeout(() => {
      setProducts([
        { id: '1', name: 'Produto 1', price: 99.99 },
        { id: '2', name: 'Produto 2', price: 149.99 },
      ]);
      setIsLoading(false);
    }, 1000);
  }, []);

  const handleAddToCart = (productId: string) => {
    // Lógica de adicionar ao carrinho
    console.log('Produto adicionado:', productId);
  };

  return { products, isLoading, handleAddToCart };
};
```

**src/screens/Products/style.ts:**
```tsx
import styled from 'styled-components';

export const ProductsContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;

  h1 {
    font-size: 2rem;
    margin-bottom: 30px;
    color: #333;
  }
`;

export const ProductList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
`;

export const ProductCard = styled.div`
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
    transform: translateY(-4px);
  }

  h3 {
    margin: 0 0 10px 0;
    font-size: 1.2rem;
  }

  p {
    color: #667eea;
    font-weight: bold;
    margin: 10px 0;
  }

  button {
    width: 100%;
    padding: 10px;
    background-color: #667eea;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;

    &:hover {
      background-color: #764ba2;
    }
  }
`;
```

## 🎨 Componentes Reutilizáveis

### Exemplo: Componente Card

**src/components/Card/index.tsx:**
```tsx
import { CardProps } from '@/@types/card.types';
import { useCardHook } from './hook';
import { StyledCard, CardTitle, CardContent } from './style';

export default function Card({
  title,
  children,
  onClick,
}: CardProps) {
  const { handleClick } = useCardHook(onClick);

  return (
    <StyledCard onClick={handleClick}>
      {title && <CardTitle>{title}</CardTitle>}
      <CardContent>{children}</CardContent>
    </StyledCard>
  );
}
```

**src/components/Card/hook.tsx:**
```tsx
export const useCardHook = (onClick?: () => void) => {
  const handleClick = () => {
    onClick?.();
  };

  return { handleClick };
};
```

**src/components/Card/style.ts:**
```tsx
import styled from 'styled-components';

export const StyledCard = styled.div`
  background: white;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
    transform: translateY(-4px);
  }
`;

export const CardTitle = styled.h3`
  margin: 0 0 12px 0;
  font-size: 1.1rem;
  color: #333;
`;

export const CardContent = styled.div`
  color: #666;
  font-size: 0.95rem;
`;
```

## 🌍 Usando o Store Global

### 1. Envolver a App com AppProvider

```tsx
// src/App.tsx
import { AppProvider } from '@/store';
import Home from '@/screens/Home';

function App() {
  return (
    <AppProvider>
      <Home />
    </AppProvider>
  );
}

export default App;
```

### 2. Acessar dados globais em qualquer componente

```tsx
import { useAppContext } from '@/store';

export const useMyScreenHook = () => {
  const { user, setUser, isLoading, setIsLoading } = useAppContext();

  const handleLogin = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      // Chamada de API
      const userData = { id: '1', name: 'João', email };
      setUser(userData);
    } finally {
      setIsLoading(false);
    }
  };

  return { user, isLoading, handleLogin };
};
```

## 📝 Tipagem com TypeScript

### Definir types em `@types/`

```tsx
// src/@types/product.types.ts
export interface Product {
  id: string;
  name: string;
  price: number;
  description?: string;
  image?: string;
}

export interface ProductContextType {
  products: Product[];
  addProduct: (product: Product) => void;
  removeProduct: (productId: string) => void;
}
```

### Usar types nos componentes

```tsx
import { Product } from '@/@types/product.types';

interface ProductCardProps {
  product: Product;
  onSelect?: (product: Product) => void;
}

export default function ProductCard({ product, onSelect }: ProductCardProps) {
  // Componente com types bem definidos
}
```

## 🎨 Styled-Components

### Tema e Variáveis

```tsx
// src/constants/theme.ts
export const theme = {
  colors: {
    primary: '#667eea',
    secondary: '#764ba2',
    success: '#10b981',
    error: '#ef4444',
    warning: '#f59e0b',
    background: '#f5f5f5',
    text: '#333',
    textLight: '#666',
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
  },
};

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto',
      'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans',
      'Helvetica Neue', sans-serif;
    background-color: ${props => props.theme.colors.background};
    color: ${props => props.theme.colors.text};
  }
`;
```

### Usar tema em componentes

```tsx
import styled from 'styled-components';

export const PrimaryButton = styled.button`
  background-color: ${props => props.theme.colors.primary};
  padding: ${props => props.theme.spacing.md};
  border-radius: ${props => props.theme.borderRadius.md};
  color: white;
  border: none;
  cursor: pointer;

  &:hover {
    background-color: ${props => props.theme.colors.secondary};
  }
`;
```

## 🧪 Testes

### Estrutura de testes

```
src/
└── _test_/
    ├── unit-test/
    │   ├── utils/
    │   │   └── counter.test.ts
    │   └── hooks/
    │       └── useFormValidation.test.ts
    └── component-test/
        ├── App.test.tsx
        ├── screens/
        │   └── Home.test.tsx
        └── components/
            └── Button.test.tsx
```

### Exemplo de teste de componente

```tsx
import { render, screen } from '@testing-library/react';
import Button from '@/components/Button';

describe('Button Component', () => {
  it('deve renderizar com o texto correto', () => {
    render(<Button>Clique-me</Button>);
    expect(screen.getByText('Clique-me')).toBeInTheDocument();
  });

  it('deve chamar onClick quando clicado', () => {
    const handleClick = vitest.fn();
    render(<Button onClick={handleClick}>Clique</Button>);
    
    screen.getByText('Clique').click();
    expect(handleClick).toHaveBeenCalled();
  });
});
```

### Executar testes

```bash
npm run test              # Testes unitários + componentes
npm run test:unit       # Apenas testes unitários
npm run test:component  # Apenas testes de componentes
```

## 🔧 Configuração

### Environment Variables

```bash
# .env
VITE_API_URL=http://localhost:3000
VITE_APP_NAME=Minha App
```

### Uso em código

```tsx
const apiUrl = import.meta.env.VITE_API_URL;
```

### Path Aliases

Já configurado em `tsconfig.json`:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

## 🚀 Iniciando o Projeto

### Instalação de dependências

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev      # Inicia servidor de desenvolvimento
npm run lint     # Verifica linting
npm run build    # Build para produção
npm run preview  # Preview da build
```

### Build para Produção

```bash
npm run build    # Cria pasta dist/
npm run preview  # Testa localmente a build
```

## 📚 Links Úteis

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Styled-Components](https://styled-components.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vitest](https://vitest.dev/)

---

**Última atualização:** 2026-06-05
