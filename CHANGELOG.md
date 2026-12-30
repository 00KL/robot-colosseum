# Changelog

Todas as mudanças notáveis do projeto **Custom Arena** serão documentadas neste arquivo.

O formato segue o padrão [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e versionamento semântico simples.

## [Unreleased]

### Added
- **Modelos High-Poly (>3× polígonos) e Capacetes Esculpidos** em `scripts/generate-models.mjs`: placas chanfradas 3D octogonais (`makeBeveledBoxGeometry`), cúpulas cranianas curvas (`makeDomeGeometry`) para os 6 capacetes (olhos duplos Gundam / visores curvos, fendas faciais, *ear pods*, câmeras de testa e V-fins/antenas detalhadas) e 6 novas sub-articulações (`forearm_l`, `forearm_r`, `knee_l`, `knee_r`, `skirt_fl`, `skirt_fr`).
- **Animação Natural Aprimorada** em `src/render/roboAnimator.ts`: dobra real de joelhos na corrida/salto/aterrissagem, saias frontais articuladas acompanhando a coxa, balanço de cotovelo/ombro e postura expressiva de mira + recuo articulado de ombro/cotovelo/tronco ao atirar.
- **PBR Real com Normal Maps Sobel + Reflexos Metálicos IBL (`PMREMGenerator`):** novas texturas Nano Banana (`mecha-armor-panel.jpg`, `arena-orbital-floor.jpg`, `lightning-arc-sprite.jpg`), geração automática de *Normal Maps* tangentes em `src/render/textures.ts` e mapa de reflexão de estúdio aplicado à arena e à Garagem 3D.
- **Tiros Elétricos Animados:** projéteis de Gun com 2 arcos elétricos 3D crepitantes em tempo real, sprite aditivo de raios giratório, anéis de choque rotativos, *muzzle flash* duplo com raios + anel de disparo e faíscas contínuas em voo no *pool* de partículas.
- Documento [ROADMAP.md](ROADMAP.md) registrando a ideia futura do **Narrador Holográfico** em sprite 2D posicionado em canto seguro do HUD.
- **4 Novos Robôs Inspirados no Catálogo Custom Robo (`customrobo.fandom.com/wiki/Category:Robos`)** (expandindo para **10 Bodies** e **10 Presets de CPU**):
  - `RH-III Bio-Rahu` (`body-rahu.glb`, inspirado em *Rahu I/III*): carapaça biomecânica branco-osso com cabos carmesim, chifres duplos curvados para trás, 1080 HP, salto duplo e air dash agressivo.
  - `LS-05 Sky Breaker` (`body-lightning.glb`, inspirado em *Lightning Sky / Breaker*): interceptor supersônico com asas a jato, 4 verniers, salto duplo + 2 Air Dashes.
  - `BB-08 Solar Fang` (`body-beast.glb`, inspirado em *Burning Beast / Chickenheart*): predador terrestre carmesim/laranja com orelhas de fera e maior velocidade no solo (`11.2 u/s`).
  - `FB-02 Seal Titan` (`body-bighead.glb`, inspirado em *Funky Big Head / Seal Head*): capacete arredondado icônico superdimensionado, 1140 HP, resistência alta a knockback e salto duplo elástico.
- Renomeação oficial para **Robot Colosseum** (`robot-colosseum`), ajuste de caminhos relativos de assets (`base: './'`) e workflow automático de publicação no **GitHub Pages** (`.github/workflows/deploy-pages.yml`).

## [0.3.0] - 2026-12-30 — "G-FRAME PROTOCOL"

### Added
- **Texturas PBR & VFX geradas com IA (Nano Banana)** em `public/textures/`:
  - `mecha-armor-panel.jpg` (placas de titânio estilo Gundam com linhas de painel e micro-rebites aplicadas como `map` + `bumpMap` em todos os chassis e pinturas).
  - `weapon-metal.jpg` (aço gunmetal militar anodizado para armas, articulações e estruturas).
  - `arena-orbital-floor.jpg` (deck metálico de lançamento orbital com grade holográfica ciano e faixas industriais).
  - `arena-urban-floor.jpg` (interseção urbana de asfalto/concreto realista com malha holográfica de simulação).
  - `arena-colony-skybox.jpg` (sky-dome panorâmico de colônia espacial O'Neill com malha geodésica virtual rotativa).
  - `beam-flare-sprite.jpg` (sprite aditivo de brilho estelar para tiros de beam rifle, muzzle flash, impactos e explosões).
- **Modelos 3D estilo Gundam / Mobile Suit** em `scripts/generate-models.mjs` (suporte a geometrias cilíndricas + caixas chanfradas):
  - **6 Mobile Frames detalhados:** `RX-01 Shining Frame` (V-fin dourada, beam sabers dorsais, saias articuladas), `MR-04 Raider Scout` (radome de ombro e antenas), `SV-09 Phantom Frame`, `MG-88 Heavy Titan` (quad-verniers e pods de mísseis), `AB-07 Seraph Wing` (4 pares de asas articuladas) e `TF-12 Delta Vector` (turbinas e lemes delta).
  - **6 Armas Militares-Mecha realistas:** `RX Beam Rifle` (cano cilíndrico, E-pac e mira óptica), `G-06 Rotary Gatling` (6 canos rotativos + tambor lateral), `Rail Sniper Cannon` (trilhos duplos + luneta), `Tri-Scatter Bazooka`, `Thermite Plasma Gun` e `Harmonic Beam Cannon`.
  - **Novo obstáculo urbano** (`arena-building.glb`) com janelas iluminadas, antena e moldura holográfica.
- **3 Arenas Realistas de Simulação Virtual** selecionáveis na Garagem 3D e rotacionadas automaticamente no modo Bot vs Bot:
  - *Orbital Hangar Deck* (pórticos industriais de hangar espacial + deck orbital).
  - *Sector-07 Urban Sim* (5 bunkers urbanos + skyline 360° de arranha-céus com janelas iluminadas e linhas holográficas).
  - *Neo Holosseum Core* (câmara cibernética com corredores abertos e anéis orbitais).
- **Tiros, Muzzle Flash e Explosões Multi-Camada:** feixes estilo Gundam (núcleo branco incandescente + halo aditivo + sprite flare da Nano Banana + anéis de choque no Rail Sniper), *muzzle flash* na ponta exata do cano, explosões em 3 camadas (flash branco + plasma + malha energética) e *pool* de 20 sprites de brilho em `src/render/vfxSystem.ts`.
- Modo espectador **Bot vs Bot (Ao Vivo)** acessível direto da Garagem 3D com duas IAs independentes (`aiP1` + `aiP2` com seeds distintas e inferência de estilo de combate para o loadout do BOT 1), HUD dedicado (`BOT 1` vs `BOT 2`) e auto-revanche contínuo com sorteio de loadouts/pinturas e rotação das 3 arenas.

## [0.2.0] - 2026-12-30

### Added
- Texturas procedurais leves (`THREE.CanvasTexture` em `src/render/textures.ts`) geradas uma única vez no boot para o piso Holosseum (gradiente radial metálico, placas modulares com micro-rebites, anéis concêntricos e perímetro de atenção), paredes energéticas com *scanlines* holográficas e obstáculos metálicos com faixa ciano.
- Diorama completo do Holosseum com pedestal estrutural chanfrado, 4 pilares luminosos externos, 2 anéis holográficos gigantes contra-rotativos e iluminação de 3 pontos (Key + Fill ciano + Rim traseiro).
- Sistema de VFX leve com *object pooling* (`src/render/vfxSystem.ts`: 192 partículas instanciadas + 24 anéis de onda recicláveis) acionado por eventos em `SimFrameEvents` (`hit`, `blast`, `jump`, `dash`, `rebirth`, `land`) mantendo `src/sim/` desacoplado de Three.js.
- Leitura tática de combate: trilhas luminosas nos projéteis de Gun e arco das Bombs, além de anéis indicadores de perigo pulsantes no piso sob Bombs em voo e Pods ativos.
- Gerador glTF 2.0 refatorado (`scripts/generate-models.mjs`) com hierarquia real de pivôs articulados (`root` → `pelvis` → `torso` → `head`/`visor`, `arm_l`, `arm_r`→`gun_mount`, `backpack`→`wing_l`/`wing_r`/`thruster_glow`, `leg_l`→`leg_mount_l`, `leg_r`→`leg_mount_r`) e materiais padronizados (`armor_primary`, `armor_secondary`, `frame_dark`, `visor_glow`, `accent_trim`).
- 6 modelos `.glb` de Body (`body-shining`, `body-raider`, `body-vanisher`, `body-grappler`, `body-beauty`, `body-flyer`), 6 modelos acopláveis de Gun (`gun-basic`, `gun-gatling`, `gun-sniper`, `gun-spread`, `gun-flame`, `gun-wave`) e 6 modelos acopláveis de Legs (`legs-standard`, `legs-highjump`, `legs-formula`, `legs-feather`, `legs-stabilizer`, `legs-booster`) em `public/models/`.
- 5 esquemas de pintura dinâmica (`PAINT_SCHEMES`: `factory`, `cobalt`, `crimson`, `emerald`, `solar`) e montagem 3D com cache e clonagem independente de materiais em `src/render/assetLoader.ts`.
- Animador procedural articulado (`src/render/roboAnimator.ts`) com amortecimento exponencial suave: respiração em idle com *head-tracking* limitado a ±35°, corrida e *strafe* direcional com contra-balanço de pernas/braços/torso, salto/queda/compressão de aterrissagem, postura aerodinâmica de Air Dash com abertura de asas e pulso de `thruster_glow`, recuo articulado de armas e interpolação progressiva de *get-up* nos primeiros 18 frames do Rebirth.
- Arsenal expandido para **6 opções por categoria** na simulação determinística 60 Hz (`src/config/parts.ts` e `src/sim/simulation.ts`):
  - **6 Bodies:** adicionados *Metal Grappler* (1220 HP, alto `downThreshold` e resistência a knockback), *Aerial Beauty* (2 Air Dashes consecutivos + gravidade de queda suavizada) e *Trick Flyer* (curvatura vetorial durante o Air Dash ativo).
  - **6 Guns:** adicionadas *3-Way Spread Gun* (3 projéteis simultâneos em leque), *Dragon Flame Gun* (rajada térmica curta em arco) e *Wave Pulse Gun* (pulsos largos de zona).
  - **6 Bombs:** adicionadas *Shockwave Bomb* (onda rasteira expansiva pulável), *Tomahawk Bomb* (arco raso e veloz) e *Geo Trap Bomb* (mina armada de proximidade no piso).
  - **6 Pods:** adicionados *Dolphin Pod* (avanço em quiques rítmicos), *Wall Barrier Pod* (cortina vertical de energia bloqueadora com dano de contato) e *Twin Flank Pod* (2 mini-pods simultâneos flanqueando).
  - **6 Legs:** adicionadas *Feather Legs* (menor gravidade de queda e maior aceleração aérea), *Stabilizer Legs* (menor recuo, menor landing lag e maior resistência a knockback) e *Booster Legs* (maior velocidade/duração de Air Dash e menor cooldown).
- IA expandida para **6 presets de CPU** (*Strike Rival*, *Raider Blitz*, *Holosseum Ace*, *Iron Juggernaut*, *Sky Valkyrie*, *Phantom Trickster*) com evasão ativa de ondas `shockwave`, minas `geotrap` e barreiras `wall` (`src/sim/ai.ts`).
- Garagem 3D interativa dedicada (`src/render/garageStage.ts`, `index.html`, `src/style.css`, `src/ui/hudController.ts`):
  - Palco holográfico giratório com iluminação dramática de destaque, arraste do mouse 360° no canvas, zoom suave via scroll, retorno automático à rotação lenta quando ocioso e mini-pose + onda holográfica ao trocar peças ou pintura.
  - Layout *split-screen* desobstruído com painel lateral translúcido para Body (6), Gun (6), Bomb (6), Pod (6), Legs (6), Pintura (5 swatches), Preset CPU (6) e Deadzone Xbox (`0.12–0.15`).
  - Barras comparativas normalizadas (0–100%) de HP, Velocidade, Salto & Ar, Air Dash, Down Resistance e Poder de Fogo com destaque visual de variação (`+/-%`), persistência automática em `localStorage` e botão **Randomizar**.

### Fixed
- Preservação do arco balístico vertical (`arcGravity`) na *Dragon Flame Gun* restringindo o *homing* angular ao plano horizontal (`XZ`) em `src/sim/simulation.ts`.

## [0.1.0] - 2026-12-30

### Added
- Estrutura inicial em TypeScript + Three.js + Vite com loop determinístico de **60 Hz** desacoplado do `requestAnimationFrame`.
- Parâmetros centralizados em `src/config/physics.ts` e `src/config/parts.ts`.
- Gerador procedural de modelos glTF 2.0 binários (`scripts/generate-models.mjs`) criando `body-shining.glb`, `body-raider.glb`, `body-vanisher.glb` e `arena-block.glb` em `public/models/`.
- *Basic Arena* estilo Holosseum com 4 obstáculos baixos, paredes sólidas translúcidas, *blob shadows* e câmera dinâmica compartilhada com *zoom* e *pan*.
- Combate 1v1 contra IA básica 60 Hz com 3 Bodies (*Shining Fighter*, *Little Raider*, *Strike Vanisher*), 3 Guns (*Basic*, *Gatling*, *Sniper*), 3 Bombs (*Standard*, *Gemini*, *Freeze*), 3 Pods (*Seeker*, *Spider*, *Satellite*) e 3 Legs (*Standard*, *High Jump*, *Formula*).
- Mecânicas centrais inspiradas em *Custom Robo* (`GXCE01`): salto solo/aéreo, Air Dash em frames (`startup` → `active` → `recovery`), homing angular limitado nas Guns, arco balístico nas Bombs, Pods autônomos e ciclo completo **Knockdown → Down → Rebirth**.
- Suporte a controles de **Teclado + Mouse** e **Xbox Controller** (USB/Bluetooth no macOS via Gamepad API) com *deadzone* configurável (`0.12–0.15`).
- Tela de setup inicial, HUD de batalha (HP, Down Gauge, estado e cooldowns) e tela de resultado com revanche rápida.
