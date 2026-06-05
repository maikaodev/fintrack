# Fluxo Geral de Uso do App

```mermaid
flowchart TD
    A[Usuário abre o app] --> B{Existe token salvo no storage?}

    B -->|Sim| C[Login automático]
    C --> D[Acessa o app]

    B -->|Não| E[Onboarding]

    E --> F[Apresentação do app]
    F --> G[Benefícios e funcionalidades]
    G --> H[Segurança dos dados]
    H --> I[Começar agora]

    I --> J[Cadastro]

    J --> K{Cadastro realizado?}

    K -->|Não| J
    K -->|Sim| L[Tela de login]

    L --> M[Usuário informa e-mail e senha]
    M --> N{Login realizado?}

    N -->|Não| L
    N -->|Sim| O[Salvar token no storage]

    O --> D

    D --> P[Dashboard / Resumo]

    P --> P1[Visualizar saldo atual]
    P --> P2[Visualizar total de receitas]
    P --> P3[Visualizar total de despesas]
    P --> P4[Visualizar gráficos financeiros]

    D --> Q[Menu principal]

    Q --> R[Resumo]
    Q --> S[Receitas]
    Q --> T[Despesas]
    Q --> U[Configurações]
    Q --> V[Sair]

    R --> P

    S --> S1[Listar receitas]
    S1 --> S2[Criar nova receita]
    S1 --> S3[Editar receita]
    S1 --> S4[Excluir receita]

    S2 --> S5{Receita salva?}
    S5 -->|Sim| S1
    S5 -->|Não| S2

    S3 --> S6{Alteração salva?}
    S6 -->|Sim| S1
    S6 -->|Não| S3

    S4 --> S7{Confirmar exclusão?}
    S7 -->|Sim| S1
    S7 -->|Não| S1

    T --> T1[Listar despesas]
    T1 --> T2[Criar nova despesa]
    T1 --> T3[Editar despesa]
    T1 --> T4[Excluir despesa]

    T2 --> T5{Despesa salva?}
    T5 -->|Sim| T1
    T5 -->|Não| T2

    T3 --> T6{Alteração salva?}
    T6 -->|Sim| T1
    T6 -->|Não| T3

    T4 --> T7{Confirmar exclusão?}
    T7 -->|Sim| T1
    T7 -->|Não| T1

    U --> U1[Alterar nome]
    U --> U2[Alterar imagem]
    U --> U3[Alterar senha]

    U1 --> U4{Dados salvos?}
    U2 --> U4
    U3 --> U4

    U4 -->|Sim| U
    U4 -->|Não| U

    V --> V1[Logout]
    V1 --> V2[Remover token do storage]
    V2 --> L
