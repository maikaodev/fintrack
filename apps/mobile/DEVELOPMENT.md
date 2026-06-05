# 📱 Mobile App - Guia de Desenvolvimento

## 🏗️ Estrutura da Aplicação Mobile

Esta é uma aplicação Expo + React Native com roteamento usando Expo Router.

### Estrutura Padrão

```
src/
├── @types/              # Tipos e interfaces globais
├── screens/             # Telas (estrutura alternativa)
├── components/          # Componentes reutilizáveis
├── store/              # Estado global (Context API)
├── app/                # Roteamento (Expo Router)
│   ├── (tabs)/
│   ├── _layout.tsx
│   └── index.tsx
├── utils/              # Funções utilitárias
├── hooks/              # Hooks customizados
├── constants/          # Constantes
└── _test_/             # Testes
```

## 🎯 Como Criar Uma Nova Tela

### 1. Criar a pasta em `src/screens/`

```bash
mkdir src/screens/Profile
```

### 2. Criar os 3 arquivos padrão

**src/screens/Profile/index.tsx:**
```tsx
import { View, Text } from 'react-native';
import { useProfileHook } from './hook';
import { profileStyles } from './style';

export default function ProfileScreen() {
  const { user, handleLogout } = useProfileHook();

  return (
    <View style={profileStyles.container}>
      <Text style={profileStyles.title}>Perfil</Text>
      {user && (
        <Text style={profileStyles.text}>
          Bem-vindo, {user.name}!
        </Text>
      )}
    </View>
  );
}
```

**src/screens/Profile/hook.tsx:**
```tsx
import { useAppContext } from '@/store';

export const useProfileHook = () => {
  const { user, logout } = useAppContext();

  const handleLogout = () => {
    logout();
  };

  return { user, handleLogout };
};
```

**src/screens/Profile/style.ts:**
```tsx
import { StyleSheet } from 'react-native';

export const profileStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  text: {
    fontSize: 16,
    color: '#666',
  },
});
```

## 🧭 Roteamento com Expo Router

### Estrutura de Pastas de Roteamento

```
app/
├── (tabs)/
│   ├── _layout.tsx    # Layout das tabs
│   ├── index.tsx      # Home
│   └── explore.tsx    # Explore
├── _layout.tsx        # Root layout
└── login/
    └── index.tsx      # Tela de login
```

### Como Navegar

```tsx
import { useRouter } from 'expo-router';

export const useNavigationHook = () => {
  const router = useRouter();

  const goToProfile = () => {
    router.push('/profile');
  };

  const goToHome = () => {
    router.push('/(tabs)');
  };

  return { goToProfile, goToHome };
};
```

## 🎨 Componentes Customizados

### Exemplo: Componente Button

**src/components/Button/index.tsx:**
```tsx
import { Pressable, Text, StyleSheet } from 'react-native';
import { useButtonHook } from './hook';
import { buttonStyles } from './style';

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary';
}

export default function Button({
  label,
  onPress,
  variant = 'primary',
}: ButtonProps) {
  const { handlePress } = useButtonHook(onPress);
  const styles = buttonStyles(variant);

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
      ]}
      onPress={handlePress}
    >
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );
}
```

## 🌍 Usando o Store Global

### 1. Acessar dados globais em qualquer screen

```tsx
import { useAppContext } from '@/store';

export const useMyScreenHook = () => {
  const { user, isLoading, setUser } = useAppContext();

  const handleLogin = (email: string, password: string) => {
    // Lógica de login
    setUser({ id: '1', name: 'João', email });
  };

  return { user, isLoading, handleLogin };
};
```

### 2. Disparar actions globais

```tsx
const { logout, setTheme } = useAppContext();

// Fazer logout
logout();

// Mudar tema
setTheme('dark');
```

## 📝 Tipagem com TypeScript

### Definir tipos em `@types/app.types.ts`

```tsx
export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
}

export interface AppContextType {
  user: User | null;
  isLoading: boolean;
  theme: 'light' | 'dark';
  setUser: (user: User | null) => void;
  setIsLoading: (loading: boolean) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  logout: () => void;
}
```

### Usar types nos hooks

```tsx
import { User } from '@/@types/app.types';

export const useUserHook = () => {
  const [user, setUser] = useState<User | null>(null);

  return { user, setUser };
};
```

## 🧪 Testes

### Estrutura de testes

```
src/
└── _test_/
    ├── unit-test/
    │   └── utils/
    │       └── helper.test.ts
    └── component-test/
        └── Button.component.test.tsx
```

### Executar testes

```bash
npm run test              # Testes unitários + componentes
npm run test:unit       # Apenas testes unitários
npm run test:component  # Apenas testes de componentes
```

## 🔧 Configuração

### Path Aliases

Já configurado em `tsconfig.json`:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

### Imports Recomendados

```tsx
// ✅ Bom
import HomeScreen from '@/screens/Home';
import Button from '@/components/Button';
import { useAppContext } from '@/store';
import { User } from '@/@types/app.types';

// ❌ Evitar
import HomeScreen from '../../screens/Home';
import Button from '../../../components/Button';
```

## 🚀 Iniciando o Projeto

### Instalação de dependências

```bash
npm install
```

### Desenvolvimento

```bash
npm start           # Iniciar Expo
npm run android     # Android
npm run ios        # iOS
npm run web        # Web
```

### Build

```bash
eas build --platform android
eas build --platform ios
```

## 📚 Links Úteis

- [Expo Documentation](https://docs.expo.dev/)
- [Expo Router](https://docs.expo.dev/routing/introduction/)
- [React Native](https://reactnative.dev/)
- [TypeScript](https://www.typescriptlang.org/)

---

**Última atualização:** 2026-06-05
