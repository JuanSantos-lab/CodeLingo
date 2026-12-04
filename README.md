CodeLingo

Plataforma web gamificada para o ensino prático de programação voltada a estudantes iniciantes, desenvolvida como projeto da disciplina de Engenharia de Software no curso Superior de Tecnologia em Análise e Desenvolvimento de Sistemas (ADS) da UNIFIP — Centro Universitário.

Sobre o Projeto

Aprender a programar do zero costuma gerar frustração devido ao excesso de teoria inicial e à falta de retorno visual imediato. O CodeLingo propõe uma abordagem inspirada em plataformas gamificadas (como o Duolingo) combinada a uma identidade visual retrô, transformando o estudo inicial de desenvolvimento web (HTML, CSS e JavaScript) em desafios curtos, progressivos e interativos.

Objetivos Principais:

Reduzir a barreira de entrada para estudantes iniciantes e autodidatas.

Estruturar o aprendizado em trilhas sequenciais com lições curtas e exercícios práticos.

Aplicar mecânicas de engajamento, como pontos de experiência (XP), moedas virtuais (Bits), sistema de vidas, missões diárias, sequência de dias ativos (ofensiva), conquistas e ranking semanal.

Estado Atual do Desenvolvimento

O projeto encontra-se na etapa de protótipo funcional de interfaces (Front-end estático) voltado para desktop:

Implementado:

Fluxo completo de telas de acesso (index.html, cadastro.html, cadastro-concluido.html, recuperar-senha.html, recuperacao-enviada.html).

Painel principal (painel.html) com visão geral de progresso, sequência e atalhos.

Catálogo de trilhas (trilhas.html, trilha-html.html, trilha-css.html, trilha-javascript.html), lições em duas partes (licao-html-1.html, licao-html-2.html) e fluxo de exercício (exercicio.html, desafio-concluido.html).

Telas de gamificação e suporte (conquistas.html, ranking.html, perfil.html, configuracoes.html, suporte.html).

Folha de estilos unificada (styles.css) e estrutura inicial de script (script.js).

Previsto para as próximas etapas (Backlog técnico):

Implementação completa da lógica em JavaScript (validação de respostas dos exercícios, cálculo dinâmico de XP/nível, controle de vidas e persistência local no navegador).

Correção dos defeitos identificados nos testes manuais (BUG-01 a BUG-05, incluindo validação de seleção no exercício, verificação de credenciais, direcionamento das trilhas de CSS/JavaScript, atualização de XP no painel e envio seguro de formulários).

Integração de autenticação externa via OAuth (Google e GitHub).

Tecnologias Utilizadas

HTML5: Estruturação semântica das interfaces e do conteúdo das lições.

CSS3: Estilização, layout e identidade visual da plataforma.

JavaScript (ES6+): Esboço inicial de comportamento no navegador (em expansão para lógica de gamificação e persistência local).

Figma: Prototipação e validação visual das telas.

Git & GitHub: Controle de versão e hospedagem do código e da documentação.

Estrutura do Repositório

codelingo/
├── docs/
│   └── dossie-codelingo.pdf      # Dossiê completo de Engenharia de Software (Cap. 1 a 6)
├── src/
│   ├── index.html                # Tela inicial / Login
│   ├── cadastro.html             # Criação de conta
│   ├── cadastro-concluido.html   # Confirmação de cadastro
│   ├── recuperar-senha.html      # Solicitação de recuperação de senha
│   ├── recuperacao-enviada.html  # Confirmação de envio de recuperação
│   ├── painel.html               # Visão geral do estudante
│   ├── trilhas.html              # Catálogo de trilhas de aprendizado
│   ├── trilha-html.html          # Detalhes e etapas da trilha de HTML
│   ├── trilha-css.html           # Detalhes e etapas da trilha de CSS
│   ├── trilha-javascript.html    # Detalhes e etapas da trilha de JavaScript
│   ├── licao-html-1.html         # Lição 01 (Parte 1)
│   ├── licao-html-2.html         # Lição 01 (Parte 2)
│   ├── exercicio.html            # Desafio prático de múltipla escolha
│   ├── desafio-concluido.html    # Tela de conclusão e recompensa de XP
│   ├── conquistas.html           # Emblemas e medalhas
│   ├── ranking.html              # Tabela de ligas / classificação semanal
│   ├── perfil.html               # Perfil do usuário
│   ├── configuracoes.html        # Preferências da conta e de estudo
│   ├── suporte.html              # Ajuda e formulário de contato
│   ├── styles.css                # Estilos globais da aplicação
│   └── script.js                 # Scripts de comportamento da interface
├── .env.example                  # Modelo de variáveis de ambiente para etapas futuras
├── .gitignore                    # Arquivos e diretórios ignorados pelo Git
└── README.md                     # Documentação principal do repositório


Como Executar o Projeto Localmente

Como a versão atual não depende de servidor ou banco de dados, basta abrir os arquivos diretamente no navegador:

Clone ou baixe este repositório:

git clone https://github.com/SEU-USUARIO/codelingo.git


Acesse a pasta src/.

Abra o arquivo index.html (ou painel.html) em qualquer navegador web moderno (Chrome, Edge, Firefox).

Documentação e Testes

Toda a especificação do projeto — incluindo contextualização, descoberta e personas, requisitos funcionais e não funcionais, regras de negócio, diagrama de casos de uso, arquitetura da solução e os 10 casos de teste manuais executados (CT-01 a CT-10) — está disponível em docs/.

Equipe e Orientação

Integrantes: João Gabriel, Juan Dias e Rafael Nóbrega

Professora Orientadora: Keila Lucas

Instituição: UNIFIP — Centro Universitário (ADS — P2 Manhã)
