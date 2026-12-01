# DevFlow Pomodoro

Uma ferramenta de foco minimalista e sem fricção, construída com **HTML, CSS e JavaScript ES6 puro** (sem dependências ou etapa de build). Combina um timer Pomodoro preciso com lista de tarefas integrada ao foco e rádio ambiente curada — tudo funcionando instantaneamente no navegador (*local-first*).

**Demo online:** https://devflow-pomodoro.netlify.app/

## ✨ Funcionalidades

- **Timer Pomodoro preciso:** contagem baseada em timestamp (sem drift quando a aba fica em segundo plano), anel de progresso circular, troca livre entre **Foco**, **Pausa Curta** e **Descanso Longo**, indicador visual de ciclos e botão para pular etapa.
- **Configurações flexíveis:** presets rápidos (`25/5`, `30/5`, `50/10`), tempos personalizados, toggle de auto-início entre etapas, sons de notificação (com pré-aviso de 10s) e suavização automática de volume nas pausas.
- **Tarefas integradas ao foco:** adicione, conclua e fixe uma tarefa como *"Em foco"* para destacá-la diretamente no timer — tudo salvo automaticamente em `localStorage`.
- **Rádio ambiente curada:** player flutuante com 5 estações focadas em concentração (*Lo-Fi Beats, Chill & Groove, Jazz Instrumental, Synthwave e Deep Ambient*), inicia junto com o timer (configurável nas preferências) e atenua o volume proporcionalmente nas pausas respeitando o volume escolhido.
- **Recompensa de pausa:** micro-celebração ao concluir cada bloco de foco com **colheita visual de tomates do dia**, dicas restauradoras (regra 20-20-20, alongamento, hidratação) e **respiração guiada 4-4-4** integrada ao próprio anel do timer.
- **Estatísticas diárias locais:** acompanha ciclos e tempo focado no dia atual.
- **Bilíngue (PT / EN):** alternância instantânea no cabeçalho com 100% da interface traduzida.
- **Atalhos de teclado:** `Space` para iniciar/pausar, `R` para resetar e `Esc` para fechar modais.

## 🛠️ Tecnologias

- **HTML5** semântico com ícones **SVG inline**
- **CSS3** com design tokens (paleta *Verde Floresta · Creme · Tomate* adaptável por modo)
- **JavaScript ES6 Modules** (`type="module"`) + `localStorage`

## 🚀 Como rodar localmente

Por usar módulos ES6 (`type="module"`), abra o projeto por um servidor HTTP local simples:

```bash
# Com Node.js
npx serve .

# Ou com Python
python -m http.server 8000
```

Depois acesse `http://localhost:8000` (ou a porta exibida pelo `serve`).

## 📁 Estrutura de Arquivos

```text
/
├── index.html             # Estrutura semântica e modais
├── style.css              # Design system, temas por modo e layout responsivo
├── script.js              # Engine do timer, tarefas, configurações e rádio
├── i18n.js                # Traduções PT / EN
├── icone.png              # Mascote e favicon
├── short-alarm-clock.mp3  # Alerta de conclusão de etapa
├── tic-tac.mp3            # Pré-aviso dos últimos 10s
└── README.md
```

## 📄 Licença

Código aberto para uso e modificação.
