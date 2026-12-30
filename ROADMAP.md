# Roadmap Futuro — Custom Arena (`ROADMAP.md`)

Este documento registra ideias planejadas e próximas evoluções do projeto **Custom Arena** (*G-Frame Protocol*).

---

## 1. Narrador / Comentarista Holográfico das Lutas (Prioridade Alta — Próxima Fase)
**Objetivo:** dar muito mais vida, personalidade e emoção às batalhas (tanto em `1P vs CPU` quanto especialmente no modo espectador `BOT vs BOT Ao Vivo`), sem atrapalhar a visibilidade da arena.

### Conceito Visual e Posicionamento Seguro
- **Sprite 2D Animado:** personagem comentarista/operador tático estilo anime/mecha (com folha de expressões gerada via Nano Banana) dentro de um pequeno visor holográfico translúcido (`HUD Comms Window`).
- **Posição que não atrapalha a luta:** ancorado em um canto seguro de baixa obstrução (ex.: **canto inferior esquerdo** acima da barra de status ou **lateral compacta abaixo do card do P1**, `~110×110px`, `pointer-events: none`), nunca cobrindo o centro da arena onde os robôs combatem.
- **Controle opcional:** toggle rápido para ativar/ocultar o Narrador na Garagem 3D (persistido em `localStorage`).

### Reatividade em Tempo Real (via `SimFrameEvents`)
O Narrador reagirá dinamicamente aos eventos determinísticos de combate da simulação 60 Hz, trocando expressão do sprite + exibindo uma fala curta e impactante (com animação suave de entrada/saída e cooldown anti-spam):
- **Início da Luta:** expressão animada apresentando o duelo (ex.: *"RX-01 Shining Frame vs MG-88 Heavy Titan — SIMULAÇÃO INICIADA!"*).
- **Primeiro Golpe / Combo:** expressão empolgada comentando a precisão do disparo.
- **Esquiva em Air Dash / Pulo de Shockwave:** expressão surpresa elogiando o reflexo.
- **Knockdown / Down:** expressão de impacto (*"IMPACTO CRÍTICO! UNIDADE DERRUBADA!"*).
- **Rebirth:** expressão alerta (*"Escudo de Rebirth ativo — contra-ataque iminente!"*).
- **HP Crítico (<20%):** expressão tensa de *clutch*.
- **Vitória / KO:** expressão comemorativa anunciando o vencedor (e em modo `BOT vs BOT`, anunciando o próximo setor de arena!).

---

## 2. Outras Ideias Futuras
- **Áudio Sintetizado Leve (Web Audio API):** efeitos procedurais leves de *beam rifle*, *railgun*, propulsores de Air Dash e explosões (sem soundfonts pesados), com controle de volume/mute.
- **Mais Setores de Arena Virtual:** *Desert Outpost Sim* e *Asteroid Field Zero-G Sim*.
- **Modo Torneio Automático (BOT vs BOT Bracket):** chave de 6 ou 8 robôs lutando ao vivo até a final.
