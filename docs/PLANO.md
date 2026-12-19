# xxxxx AI — Arquitetura e planejamento

## Visão
Projeto pessoal e privado para estudar e construir uma IA multimodal, com desenvolvimento incremental e testes verificáveis. A arquitetura separa interface, motor, dados e adaptadores de modelos para que cada parte possa evoluir sem reescrever o sistema inteiro.

## Estado real da versão 0.2
- Motor neural educacional em Python: implementado.
- Demonstração XOR: implementada.
- Painel web responsivo com animações e navegação: implementado.
- Diário e progresso: armazenados localmente no navegador.
- Modelo de linguagem conversacional: ainda não implementado.
- Visão computacional, áudio e aplicativo Android: planejados, não implementados.

## Arquitetura proposta
```
xxxxx-ai/
├── engine/       # fundamentos e experimentos neurais
├── web/          # painel de controle local
├── docs/         # arquitetura, decisões e roadmap
├── tests/        # testes automatizados futuros
└── android/      # aplicativo futuro
```

### Camadas futuras
1. **Interface** — painel web e aplicativo Android.
2. **Orquestração** — recebe solicitações e direciona para o módulo adequado.
3. **Modelos** — adaptadores para modelos de texto, visão e áudio.
4. **Memória e dados** — armazenamento local, histórico e conjuntos de treinamento autorizados.
5. **Avaliação** — testes, métricas, logs e comparação de versões.

## Roadmap
1. Fundação: estrutura, motor didático, demonstração XOR e painel.
2. Linguagem: tokenização, preparação de dados e experimentos com modelos pequenos.
3. Conversa: interface e integração com um modelo de linguagem selecionado.
4. Visão: seleção e integração de modelo visual compatível com o hardware.
5. Áudio: reconhecimento e síntese de voz.
6. Android: aplicativo móvel, armazenamento e testes de desempenho.

## Critérios técnicos
- Não misturar dados de usuário com código-fonte.
- Nunca armazenar chaves de API no repositório.
- Registrar requisitos de memória, armazenamento e processamento antes de escolher modelos.
- Criar testes para cada módulo antes da integração.
- Distinguir claramente funções implementadas, experimentais e planejadas.
- Priorizar execução local quando viável; qualquer serviço externo deve ser identificado e configurado conscientemente.

## Painel web
Abra `web/index.html` em um navegador moderno. O painel não exige servidor para a versão atual. Progresso e diário usam localStorage e não sincronizam automaticamente com GitHub.
