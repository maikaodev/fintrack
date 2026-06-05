# Fluxo Geral de Uso do App

```mermaid
flowchart TD
    A[Usuário abre o app] --> B[Onboarding]

    B --> C[Apresentação do app]
    C --> D[Benefícios e funcionalidades]
    D --> E[Segurança dos dados]
    E --> F[Começar agora]

    F --> G[Cadastro]

    G --> H{Cadastro realizado?}

    H -->|Não| G
    H -->|Sim| I[Login automático ou tela de login]

    I --> J{Sessão válida?}

    J -->|Não| K[Login]
    K --> L{Login realizado?}
    L -->|Não| K
    L -->|Sim| M[Acessa o app]

    J -->|Sim| M[Acessa o app]

    M --> N[Dashboard / Resumo]

    N --> O[Visualizar saldo atual]
    N --> P[Visualizar total de receitas]
    N --> Q[Visualizar total de despesas]
    N --> R[Visualizar gráficos financeiros]

    M --> S[Menu principal]

    S --> T[Resumo]
    S --> U[Receitas]
    S --> V[Despesas]
    S --> W[Configurações]
    S --> X[Sair]

    T --> N

    U --> U1[Listar receitas]
    U1 --> U2[Criar nova receita]
    U1 --> U3[Editar receita]
    U1 --> U4[Excluir receita]

    U2 --> U5{Receita salva?}
    U5 -->|Sim| U1
    U5 -->|Não| U2

    U3 --> U6{Alteração salva?}
    U6 -->|Sim| U1
    U6 -->|Não| U3

    U4 --> U7{Confirmar exclusão?}
    U7 -->|Sim| U1
    U7 -->|Não| U1

    V --> V1[Listar despesas]
    V1 --> V2[Criar nova despesa]
    V1 --> V3[Editar despesa]
    V1 --> V4[Excluir despesa]

    V2 --> V5{Despesa salva?}
    V5 -->|Sim| V1
    V5 -->|Não| V2

    V3 --> V6{Alteração salva?}
    V6 -->|Sim| V1
    V6 -->|Não| V3

    V4 --> V7{Confirmar exclusão?}
    V7 -->|Sim| V1
    V7 -->|Não| V1

    W --> W1[Alterar nome]
    W --> W2[Alterar imagem]
    W --> W3[Alterar senha]

    W1 --> W4{Dados salvos?}
    W2 --> W4
    W3 --> W4

    W4 -->|Sim| W
    W4 -->|Não| W

    X --> X1[Logout]
    X1 --> K
