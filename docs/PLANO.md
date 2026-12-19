# Plano de desenvolvimento — xxxxx AI

## Objetivo
Construir, em etapas, um projeto pessoal de IA com interfaces web e Android. O desenvolvimento começa com fundamentos pequenos, verificáveis e testáveis.

## Etapas

1. **Fundação (em andamento)**
   - Estrutura do repositório
   - Motor neural didático
   - Demonstração XOR
   - Painel local de acompanhamento

2. **Texto**
   - Preparar processamento de texto
   - Estudar tokenização, vocabulário e conjuntos de dados
   - Criar testes reproduzíveis antes de treinar modelos maiores

3. **Interface de conversa**
   - Criar uma interface web
   - Separar interface, lógica e armazenamento
   - Exibir claramente quando uma resposta é gerada por regra, modelo local ou serviço externo

4. **Imagem**
   - Pesquisar opções de modelos visuais que possam ser executados no hardware disponível
   - Criar um módulo de análise de imagens somente depois de escolher e testar o modelo

5. **Áudio**
   - Avaliar reconhecimento de fala e síntese de voz
   - Implementar controles de permissão e processamento

6. **Android**
   - Criar aplicativo Android após definir a arquitetura e os requisitos mínimos
   - Testar desempenho e armazenamento no aparelho

## Critérios de qualidade
- Cada módulo deve ter instruções de execução.
- Incluir testes para evitar regressões.
- Não afirmar que uma função existe antes de estar implementada e testada.
- Não enviar dados privados para serviços externos sem uma decisão explícita.
- Registrar limitações de desempenho e requisitos de hardware.

## Limite desta versão
O motor atual é uma rede neural pequena para fins didáticos. Ele não entende linguagem natural e não processa imagens ou áudio.
