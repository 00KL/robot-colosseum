# Decisões Técnicas e Defaults Assumidos (`DECISIONS.md`)

Este documento registra as decisões tomadas autonomamente durante a construção do protótipo **Custom Arena** (inspirado em *Custom Robo*, GameCube `GXCE01`).

## 1. Localização do Projeto e Toolchain
- **Diretório do projeto:** `/Users/lucas/work/pessoal/custom-robo-arena` (versionado via Git).
- **Stack:** TypeScript 5 + Three.js + Vite 6, sem frameworks pesados de UI (HTML/CSS puro minimalista), sem gerenciamento de estado externo e sem engines de física externas.
- **Gerenciador de pacotes:** `pnpm` (disponível localmente no macOS) ou `npm` como fallback.

## 2. Assets 3D (`public/models/`)
- A pasta `~/Downloads/custom-robo-models` não existia ou não era legível no ambiente local.
- Para evitar dependências externas frágeis ou captchas/login, foi criado o script `scripts/generate-models.mjs`, que gera arquivos `.glb` (glTF 2.0 binários válidos) compostos por malhas geométricas estilizadas diretamente em `public/models/`:
  - `body-shining.glb` (perfil Shining Fighter)
  - `body-raider.glb` (perfil Little Raider)
  - `body-vanisher.glb` (perfil Strike Vanisher)
  - `arena-block.glb` (obstáculos baixos da Basic Arena)
- Em runtime, o `GLTFLoader` do Three.js carrega esses `.glb` e aplica animação procedural (inclinação de movimento/dash, *bob* de corrida, recuo de disparo, queda/rotação de knockdown, piscar de Rebirth e flash de impacto), com fallback geométrico automático caso algum asset falhe.

## 3. Física Determinística 60 Hz
- O loop usa acumulador de tempo fixo (`FIXED_DT = 1 / 60`, com clamp de `frameDt` para evitar *spiral of death* ao trocar de aba).
- Toda a simulação (movimento, gravidade de subida/descida, salto, air dash, homing angular de Gun, trajetória balística de Bomb, máquina de estados de Pod, IA e ciclo Knockdown → Down → Rebirth) roda exclusivamente em ticks discretos de 60 Hz, usando contadores em frames inteiros.
- Todos os parâmetros ajustáveis estão centralizados em `src/config/physics.ts` e `src/config/parts.ts`, sem números mágicos espalhados pela lógica.

## 4. Mecânicas de Combate (Game Feel GXCE01)
- **Air Dash em frames:** possui fases explícitas `startupFrames`, `activeFrames` e `recoveryFrames`. Durante o `active`, o robô ganha velocidade direcional constante e gravidade reduzida; no `recovery`, sofre desaceleração breve para preservar o ritmo tático.
- **Gun com homing angular limitado:** cada projétil rotaciona sua direção horizontal/3D em direção ao alvo respeitando um limite máximo `maxTurnRateRadPerTick`, permitindo esquiva limpa via air dash perpendicular ou cobertura atrás dos obstáculos baixos.
- **Bomb balística:** lançada em arco parabólico em direção à posição prevista/atual do oponente; explode ao atingir o chão, obstáculo, parede ou oponente, criando esfera de área ativa por múltiplos frames.
- **Pod autônomo:** passa pelos estados `launching` → `armed/active` → `detonating`, com 3 comportamentos distintos (`Seeker`, `Spider`, `Satellite`) e limite simultâneo por robô.
- **Knockdown → Down → Rebirth:** cada golpe soma dano de HP e carga no *Down Gauge*. Ao atingir `downThreshold` (ou com golpes de knockdown imediato), o robô entra em `KNOCKDOWN` (arremesso/tombamento), seguido de `DOWN` (no chão, invulnerável) e `REBIRTH` (levanta com invulnerabilidade temporária visualizada por escudo/piscar e pequeno empurrão radial para evitar *spawn-trap*).

## 5. Controles (Teclado + Xbox no macOS)
- **Gamepad API:** suporta o mapeamento `standard` do macOS (USB/Bluetooth) e um mapeamento fallback para controladores reportados como não-standard.
- **Deadzone:** configurável entre `0.12` e `0.15` (padrão `0.14`) diretamente na tela de setup, com re-normalização radial suave da margem útil do analógico.
- **Teclado:** `WASD`/Setas para mover, `Espaço` para pular (e acionar Air Dash no ar após esgotar pulos), `Shift` para Air Dash dedicado, `J`/Clique Esq. para Gun, `K`/Clique Dir. para Bomb, `L`/`E` para Pod, `Esc` para abrir Setup/Pausa e `R` para revanche rápida.

## 6. Performance e Escopo Negativo
- Zero pós-processamento (sem bloom/SSAO/DOF) e zero *shadow maps* PCF pesados: sombras projetadas usam *blob shadows* leves no piso (o que também melhora a leitura de altura nos saltos, como no original de GameCube).
- Sem áudio/soundfonts pesados, sem backend/WebSockets e sem engines de física de terceiros.

## 7. Decisões da Fase 2 (`v0.2.0`): Arte, Modelos Articulados, Animação, Arsenal 6×5 e Garagem 3D
- **Texturas Procedurais & Diorama (`src/render/textures.ts`, `src/render/arenaRenderer.ts`):** texturas `CanvasTexture` (256px–512px) geradas uma única vez no boot dão acabamento metálico/holográfico ao piso, paredes e obstáculos sem aumentar o peso do bundle nem depender de ativos externos. Iluminação de 3 pontos (Key + Fill ciano + Rim traseiro) destaca silhuetas mantendo zero *shadow maps*.
- **VFX com Object Pooling (`src/render/vfxSystem.ts`):** 192 partículas geométricas pré-alocadas em um único `THREE.InstancedMesh` (1 *draw call*) + 24 anéis de onda recicláveis, alimentados por eventos leves `SimFrameEvents.vfx` emitidos em `src/sim/` (100% livre de Three.js).
- **Hierarquia glTF 2.0 Articulada e Repintura Dinâmica (`scripts/generate-models.mjs`, `src/render/assetLoader.ts`):** todos os 6 Bodies compartilham a árvore de pivôs `root → pelvis → torso → (head/visor, arm_l, arm_r→gun_mount, backpack→wing_l/wing_r/thruster_glow)` e `pelvis → (leg_l→leg_mount_l, leg_r→leg_mount_r)`, com 5 slots padronizados de material (`armor_primary`, `armor_secondary`, `frame_dark`, `visor_glow`, `accent_trim`). No esquema `factory`, Gun e Legs acopladas herdam automaticamente a paleta de fábrica do Body escolhido; nos demais esquemas (`cobalt`, `crimson`, `emerald`, `solar`), o robô completo é repintado de forma coesa.
- **Animador Procedural (`src/render/roboAnimator.ts`):** todas as rotações/posições de juntas usam amortecimento exponencial (`1 - Math.exp(-rate * dt)`) lendo o estado determinístico 60 Hz (`RoboState`), garantindo corrida/strafe direcionais naturais, abertura de asas/pulso de propulsor no Air Dash e interpolação suave de *get-up* nos primeiros 18 frames do Rebirth.
- **Arsenal 6×5 e IA (`src/config/parts.ts`, `src/sim/simulation.ts`, `src/sim/ai.ts`):**
  - *Aerial Beauty* zera o cooldown interno entre o 1º e o 2º Air Dash aéreo enquanto ainda há carga disponível no salto, reproduzindo o encadeamento fluido de dashes aéreos.
  - *Dragon Flame Gun* aplica *homing* apenas no plano `XZ` para preservar o arco balístico vertical (`arcGravity`).
  - *Shockwave Bomb* gera uma onda cilíndrica baixa (`shockwaveHeight: 1.05`) pulável; *Geo Trap* planta-se como mina armada no piso por 5 s quando não acerta diretamente; *Wall Barrier Pod* abre uma cortina vertical de energia que bloqueia tiros inimigos e repele passagem.
  - Os 6 presets de IA inspecionam `blasts` e minas armadas para saltar ondas `shockwave` e contornar `geotrap`/`wall`.
- **Garagem 3D Dedicada (`src/render/garageStage.ts`, `src/ui/hudController.ts`):** usa uma `THREE.Scene` e `PerspectiveCamera` próprias (renderizadas pelo mesmo `WebGLRenderer`) quando em `setup` ou `paused`, evitando conflito com luzes/estado da partida pausada, com deslocamento horizontal de câmera para enquadrar o mecha no viewport aberto à esquerda/centro, arraste 360°, zoom via scroll, mini-pose de troca de peça e persistência automática em `localStorage` (`custom-robo-arena:v2:garage`).

## 8. Decisões da Fase 3 (`v0.3.0 — "G-FRAME PROTOCOL"`): Texturas IA (Nano Banana), Mobile Suits e Arenas Realistas Virtuais
- **Texturas PBR & VFX via Nano Banana (`public/textures/`):** geradas 6 texturas dedicadas (`mecha-armor-panel.jpg`, `weapon-metal.jpg`, `arena-orbital-floor.jpg`, `arena-urban-floor.jpg`, `arena-colony-skybox.jpg`, `beam-flare-sprite.jpg`). A textura neutra de titânio (`mecha-armor-panel.jpg`) é aplicada como `map` e `bumpMap` em `armor_primary`/`armor_secondary`, permitindo que todas as cores de fábrica e 5 pinturas exibam linhas de painel e micro-rebites estilo *Gunpla* sem multiplicar arquivos.
- **Modelagem Multi-Primitiva (`scripts/generate-models.mjs`):** adicionada geração de cilindros/cones fechados (`makeCylinderGeometry`) para canos de rifle, cluster rotativo de 6 canos da Gatling, lunetas ópticas, pistões hidráulicos de cintura, verniers cônicos e rodas/turbinas das pernas, mantendo 100% da hierarquia de pivôs articulados.
- **Simulação Realista com Identidade Virtual:** todas as 3 arenas (*Orbital Hangar Deck*, *Sector-07 Urban Sim*, *Neo Holosseum Core*) combinam ambientes realistas (doca espacial, skyline urbano com 13 torres ao redor) com elementos virtuais de simulador (sky-dome com malha geodésica ciano, paredes energéticas com *scanlines*, bordas holográficas nos prédios e *tone mapping* ACESFilmic), mantendo **zero pós-processamento pesado** e 60 FPS estáveis.
- **Tiros Multi-Camada + Sprite Flares Aditivos:** projéteis de Gun combinam núcleo branco incandescente + manga de plasma aditiva + rastro + sprite estelar aditivo da Nano Banana, entregando visual brilhante de feixes Gundam sem custo de *bloom*.
- **High-Poly Chanfrado, Capacetes Esculpidos, Sub-Juntas & PBR Normal/IBL (`v0.3.1`):**
  - Geometria atualizada com placas chanfradas octogonais 3D (`makeBeveledBoxGeometry`, 60 triângulos/placa) e cúpulas cranianas curvas (`makeDomeGeometry`) dobrando/triplicando a contagem de polígonos (~4.700–5.100 triângulos por chassi + ~550 arma + ~700 pernas), com capacetes detalhados (olhos duplos Gundam ou visor tático curvo, fendas de ventilação, *ear pods* e câmeras de testa).
  - Adicionadas 6 sub-articulações reais (`forearm_l`, `forearm_r`, `knee_l`, `knee_r`, `skirt_fl`, `skirt_fr`) no `RoboAnimator` para dobra natural de joelhos na corrida/pouso, elevação automática das saias frontais e postura expressiva de mira/recuo nos cotovelos e tronco ao atirar.
  - Gerador Sobel em `src/render/textures.ts` deriva *Normal Maps* tangentes em runtime das texturas Nano Banana, combinado a um *environment map* IBL (`PMREMGenerator`) em `ArenaRenderer` e `GarageStage` para reflexos metálicos reais a 60 FPS.
  - Projéteis de Gun agora animam 2 arcos elétricos 3D crepitantes (`THREE.Line`), sprite aditivo de raios (`lightning-arc-sprite.jpg`), anéis de choque rotativos e emissão contínua de faíscas no *pool* de partículas.
- **Backlog Registrado — Narrador Holográfico:** documentado em `ROADMAP.md` o planejamento do Narrador das lutas em sprite 2D posicionado em canto seguro do HUD, reagindo aos eventos de combate sem obstruir a arena.
