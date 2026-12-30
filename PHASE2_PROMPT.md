# Especificação Completa — Fase 2 (`v0.2.0`): Arte, Garagem 3D, Animação Articulada e Arsenal Expandido

> **Repositório:** `/Users/lucas/work/pessoal/custom-robo-arena` (branch `main`, base `v0.1.0`)
> **Modo de execução:** **100% autônomo** — trabalhe do início ao fim **sem interromper o usuário com perguntas, pedidos de opinião, escolhas de design ou aprovações intermediárias**. Assuma defaults sensatos e registre todas as decisões relevantes em `DECISIONS.md`.

---

## 0. Leitura Inicial Obrigatória
Antes de alterar qualquer arquivo, inspecione o estado atual do projeto para respeitar a arquitetura já consolidada:
- `DECISIONS.md` e `CHANGELOG.md`
- `src/config/physics.ts` e `src/config/parts.ts`
- `scripts/generate-models.mjs` e `public/models/`
- `src/sim/types.ts`, `src/sim/math.ts`, `src/sim/simulation.ts`, `src/sim/ai.ts`
- `src/render/assetLoader.ts`, `src/render/arenaRenderer.ts`
- `src/input/inputManager.ts`, `src/ui/hudController.ts`, `src/main.ts`
- `index.html` e `src/style.css`

---

## 1. Regras Obrigatórias de Engenharia, Git e Changelog

### 1.1. Versionamento Atômico (1 Commit por Melhoria)
**NUNCA** junte múltiplas entregas em um único commit. Para cada entrega abaixo:
1. Implemente a melhoria por completo.
2. Rode `pnpm run generate:models` (quando houver mudança nos modelos), `pnpm run typecheck` e `pnpm run build` garantindo **0 erros**.
3. Atualize a seção `## [Unreleased]` do `CHANGELOG.md` com o que entrou nessa entrega.
4. Faça um commit limpo e focado seguindo **Conventional Commits**:
   - **Commit 1:** `feat(art): upgrade Holosseum arena textures, diorama, and pooled VFX`
   - **Commit 2:** `feat(models): add 6 articulated mecha bodies, gun/leg visual variants, and paint palettes`
   - **Commit 3:** `feat(animation): add articulated procedural robo animator`
   - **Commit 4:** `feat(arsenal): expand to 6 bodies, 6 guns, 6 bombs, 6 pods, and 6 legs in 60Hz sim`
   - **Commit 5:** `feat(garage): build interactive 3D robot customization garage with stat comparison`
   - **Commit 6:** `docs(release): prepare v0.2.0 changelog, version bump, and decisions`

### 1.2. Changelog Organizado (`CHANGELOG.md`)
- Seguir estritamente **Keep a Changelog** (`Added`, `Changed`, `Fixed`).
- Durante os commits 1 a 5, acumular itens claros e agrupados sob `## [Unreleased]`.
- No commit 6 (`docs(release)`), promover `## [Unreleased]` para `## [0.2.0] - YYYY-MM-DD`, deixar um `## [Unreleased]` vazio no topo, atualizar `"version": "0.2.0"` no `package.json` e atualizar `DECISIONS.md`.

### 1.3. Parâmetros Centralizados e Performance (M1 16 GB, 60 FPS estáveis)
- **Zero números mágicos** fora de `src/config/physics.ts` e `src/config/parts.ts` (incluindo constantes de VFX, animação procedural, câmera da garagem, stats de novas armas e novos Bodies/Legs).
- **Loop fixo determinístico de 60 Hz** preservado e desacoplado de `requestAnimationFrame` e da renderização.
- **Teclado + Mouse + Controle Xbox (USB/Bluetooth no macOS via Gamepad API)** preservados integralmente, incluindo *deadzone* configurável (`0.12–0.15`).

---

## 2. Detalhamento Técnico das 5 Entregas

### Entrega 1 — Melhorias Artísticas (Visual Estilizado de Holosseum + VFX Leves)
**Objetivo:** elevar drasticamente a presença visual mantendo zero pós-processamento pesado.

1. **Texturas Procedurais (`src/render/textures.ts`):**
   - Gerar `THREE.CanvasTexture` leves (256px–512px) em runtime, uma única vez no boot:
     - **Piso Holosseum:** gradiente radial metálico escuro, placas modulares com micro-rebites, linhas táticas luminosas, anéis concêntricos centrais e faixa de perímetro com marcação de atenção.
     - **Paredes Energéticas:** transparência em gradiente vertical com *scanlines* holográficas sutis e malha diagonal.
     - **Obstáculos Táticos:** textura metálica com chanfros/painéis e faixa emissiva ciano para leitura de profundidade.
2. **Diorama de Holosseum (`src/render/arenaRenderer.ts`):**
   - Base estrutural sólida chanfrada sob a arena + 4 pilares luminosos nos vértices externos da moldura.
   - 2 anéis holográficos gigantes fora dos limites jogáveis girando suavemente em sentidos opostos.
   - Iluminação de 3 pontos (Key + Fill ciano + Rim sutil traseiro) para destacar silhuetas metálicas sem *shadow maps* PCF.
3. **Sistema de VFX Leve com Object Pooling (`src/render/vfxSystem.ts` ou integrado em `arenaRenderer.ts`):**
   - Emitir eventos leves de VFX em `SimFrameEvents` (`src/sim/types.ts` e `src/sim/simulation.ts`: `hit`, `blast`, `jump`, `dash`, `rebirth`, `land`) mantendo `src/sim/` 100% livre de Three.js.
   - **ParticlePool pré-alocado** (ex.: 160–200 partículas geométricas recicláveis, sem alocar/descartar geometria ou material a cada frame):
     - Faíscas de impacto (cor âmbar/ciano em *Freeze*), explosão radial nas Bombs/Pods, nuvem/anel de impulso ao pular/pousar, jato direcional de propulsor no Air Dash e onda radial no *Rebirth*.
   - **Leitura Tática de Combate:**
     - Trilhas/caudas luminosas leves nos projéteis de Gun e no arco das Bombs.
     - **Anel indicador de perigo no piso** sob Bombs em voo e Pods ativos (mostrando visualmente o raio de detonação / área de ameaça).

---

### Entrega 2 — Diversidade de Robôs (6 Bodies `.glb` Articulados + Peças Visuais + Pinturas)
**Objetivo:** dar identidade visual única a cada arquétipo de robô, com peças trocáveis visíveis em 3D e hierarquia de juntas reais para animação.

1. **Refatoração do Gerador glTF 2.0 (`scripts/generate-models.mjs`):**
   - Suportar **hierarquia real de nós aninhados** no `.glb` com pivôs posicionados nas articulações corretas:
     - `root`
       - `pelvis` (pivô no quadril)
         - `torso` (pivô na cintura)
           - `head` (pivô no pescoço, com `visor`)
           - `arm_l` (pivô no ombro esquerdo)
           - `arm_r` (pivô no ombro direito) → `gun_mount` (ponto de encaixe da arma!)
           - `backpack` (costas) → `wing_l`, `wing_r`, `thruster_glow`
         - `leg_l` (pivô no quadril esquerdo) → `leg_mount_l`
         - `leg_r` (pivô no quadril direito) → `leg_mount_r`
   - Padronizar nomes de materiais nos `.glb` (`armor_primary`, `armor_secondary`, `frame_dark`, `visor_glow`, `accent_trim`) para permitir **repintura dinâmica limpa** em runtime!
2. **6 Modelos de Body em `public/models/`:**
   - `body-shining.glb` — **Shining Fighter:** equilibrado, estilo Ray-01 (crista dourada, asas médias, torso clássico).
   - `body-raider.glb` — **Little Raider:** silhueta compacta e ágil (antenas duplas, ombros leves, propulsores compactos).
   - `body-vanisher.glb` — **Strike Vanisher:** chassi furtivo angular (lâminas dorsais, visor estreito, ombros afiados).
   - `body-grappler.glb` — **Metal Grappler:** chassi pesado/tanque (torso largo, ombreiras massivas, blindagem frontal grossa, propulsores pesados).
   - `body-beauty.glb` — **Aerial Beauty:** chassi esguio e elegante (asas duplas longas articuladas, silhueta aerodinâmica estreita, visor refinado).
   - `body-flyer.glb` — **Trick Flyer:** chassi delta angular (aletas vetoriais traseiras, cabeça em cunha, propulsores inclinados).
3. **Modelos 3D Acopláveis de Armas e Pernas em `public/models/`:**
   - **6 Guns acopláveis ao `gun_mount`:** `gun-basic.glb`, `gun-gatling.glb` (cano múltiplo), `gun-sniper.glb` (cano longo com mira), `gun-spread.glb` (boca larga tripla), `gun-flame.glb` (canhão dragão curto/grosso), `gun-wave.glb` (emissor duplo em diapasão).
   - **6 Legs acopláveis / substituindo armadura inferior (`leg_mount_l` / `leg_mount_r`):** `legs-standard.glb`, `legs-highjump.glb` (molas/impulsores verticais), `legs-formula.glb` (rodas/patins aerodinâmicos traseiros), `legs-feather.glb` (aletas leves de flutuação), `legs-stabilizer.glb` (bases largas blindadas), `legs-booster.glb` (propulsores grandes nas panturrilhas).
4. **5 Esquemas de Pintura (`PAINT_SCHEMES` em `src/config/parts.ts`):**
   - `factory` (cores originais de cada Body), `cobalt` (Azul Cobalto & Branco), `crimson` (Carmesim & Obsidiana), `emerald` (Esmeralda & Titânio), `solar` (Dourado & Grafite).
   - Atualizar `src/render/assetLoader.ts` para carregar todos os `.glb` em paralelo com cache, clonagem de materiais independentes, acoplamento de `gun` e `legs` e aplicação de pintura por robô.

---

### Entrega 3 — Movimentos Mais Naturais dos Robôs (`src/render/roboAnimator.ts`)
**Objetivo:** substituir inclinação rígida única por animação procedural articulada fluida, mantendo a física 60 Hz 100% determinística e desacoplada.

Criar `src/render/roboAnimator.ts` que recebe o `RoboVisual` (nós articulados resolvidos), o `RoboState`, a posição do oponente e o tempo/tick, animando suavemente com amortecimento (lerp/spring):
- **Idle:** respiração sutil vertical na `pelvis`/`torso`, braços em guarda suave, `head` acompanhando discretamente o ângulo do oponente (limitado a ±35°).
- **Corrida e Strafe direcional:** decompor `vel.x, vel.z` nos eixos locais (`forward`, `right`) do robô:
  - Movimento frontal/traseiro gira `leg_l` / `leg_r` em oposição no eixo X proporcionalmente à velocidade, com contra-balanço de `arm_l` e leve torção do `torso`.
  - Strafe lateral inclina `pelvis`/`torso` no eixo Z e abre levemente o passo lateral.
- **Salto, Queda e Aterrissagem:**
  - Subida: braços ligeiramente recuados, pernas recolhidas em pose atlética.
  - Queda: pernas estendem preparando impacto.
  - Pouso (`landingLagFrames > 0`): compressão vertical suave (`pelvis.position.y` abaixa levemente e retorna com mola).
- **Air Dash:**
  - Inclinação aerodinâmica forte na direção do dash, pernas estendidas para trás, `wing_l` / `wing_r` abrem em ângulo agressivo e `thruster_glow` pulsa/escala durante `dashPhase === 'active'`.
- **Ações de Armas:**
  - **Gun:** recuo articulado no `arm_r` + leve giro compensatório do `torso`.
  - **Bomb / Pod:** elevação breve do `arm_l` / inclinação do `torso` no startup do lançamento.
- **Knockdown → Down → Rebirth:**
  - `knockdown`: tombamento natural no ar com braços e pernas abertos.
  - `down`: corpo estabilizado rente ao piso.
  - `rebirth`: nos primeiros frames do Rebirth (ex.: 18 frames), interpolação progressiva de **get-up** (erguendo torso e pernas do chão para postura de combate) enquanto o escudo translúcido brilha!

---

### Entrega 4 — Arsenal e Robôs Expandidos na Simulação 60 Hz (`src/config/parts.ts`, `src/sim/simulation.ts`, `src/sim/ai.ts`)
Expandir para **6 opções taticamente distintas por categoria** (todos os números centralizados em `src/config/parts.ts` e `src/config/physics.ts`):

1. **6 Bodies (`BODIES`):**
   - `shining` (equilibrado, 1 salto + 1 air dash)
   - `raider` (alta velocidade, 1 air jump + 1 air dash)
   - `vanisher` (air dash longo + camuflagem visual parcial)
   - `grappler` (HP alto ex. `1220`, `downThreshold` alto ex. `165`, multiplicador de resistência a knockback `knockbackResist`, dash curto de alta aceleração)
   - `beauty` (`maxAirDashes: 2`, multiplicador de gravidade de queda suave `fallGravityMult < 1`, excelente controle aéreo)
   - `flyer` (air dash vetorial de alta curvatura/ajuste direcional durante o ativo + alta aceleração aérea)
2. **6 Guns (`GUNS`):**
   - `basic` (rajada de 3 com homing suave)
   - `gatling` (rajada rápida de 5 com spread)
   - `sniper` (tiro único ultrarrápido com knockdown imediato)
   - `spread` (**3-Way Spread:** dispara 3 projéteis simultâneos em leque por disparo, ótimo a curta/média distância)
   - `flame` (**Dragon / Flame Gun:** rajada curta em arco leve com alto dano e curto alcance, pune invasões)
   - `wave` (**Wave / Pulse Gun:** projéteis largos de maior raio com homing médio e boa pressão de zona)
3. **6 Bombs (`BOMBS`):**
   - `standard` (arco clássico, explosão média)
   - `gemini` (2 bombas em leque)
   - `freeze` (explosão criogênica com *slow*)
   - `shockwave` (**Shockwave Bomb:** ao atingir o solo gera uma onda expansiva baixa e larga — cilindro/anel rasteiro que obriga o oponente a pular!)
   - `tomahawk` (**Tomahawk Bomb:** arco mais raso e muito mais veloz para punir erros rapidamente)
   - `geotrap` (**Geo Trap Bomb:** pousa no chão como mina armada por vários segundos; detona por proximidade do inimigo ou ao expirar o tempo!)
4. **6 Pods (`PODS`):**
   - `seeker` (persegue em 3D e detona)
   - `spider` (patrulha pelo chão)
   - `satellite` (flutua e dispara pulsos guiados)
   - `dolphin` (**Dolphin Pod:** avança quicando em arcos rítmicos pelo chão rumo ao alvo, passando por cima de tiros baixos)
   - `wall` (**Wall / Umbrella Pod:** ao armar ou se aproximar, detona formando uma cortina/barreira vertical de energia que bloqueia passagem por alguns frames e causa dano de contato)
   - `twin` (**Twin Pod:** lança 2 mini-pods simultâneos flanqueando pela esquerda e direita)
5. **6 Legs (`LEGS`):**
   - `standard` (neutro)
   - `highjump` (+impulso vertical, subida mais leve)
   - `formula` (+velocidade terrestre e aceleração, salto menor)
   - `feather` (**Feather Legs:** reduz gravidade de queda e melhora aceleração aérea)
   - `stabilizer` (**Stabilizer Legs:** reduz recuo das Guns, reduz `landingLagFrames` e aumenta resistência a knockback)
   - `booster` (**Booster Legs:** aumenta velocidade/duração do Air Dash e reduz seu cooldown)
6. **6 Presets de CPU (`CPU_PRESETS`):**
   - Expandir os presets da IA para cobrir os novos arquétipos (ex.: *Strike Rival*, *Raider Blitz*, *Holosseum Ace*, *Iron Juggernaut [Grappler]*, *Sky Valkyrie [Beauty]*, *Phantom Trickster [Flyer]*) e ensinar `src/sim/ai.ts` a reagir a minas `geotrap` e ondas `shockwave` (pulando!).

---

### Entrega 5 — Tela Dedicada de Customização de Robôs (Garage 3D)
**Objetivo:** transformar o setup inicial em uma experiência autêntica de Garagem 3D de Custom Robo (HTML/CSS limpo + Three.js, sem React/frameworks).

1. **Palco 3D da Garagem (em `src/render/arenaRenderer.ts` ou `src/render/garageStage.ts`):**
   - Quando o app está no modo `setup` (ou `paused`), ativar um modo de câmera focado no **robô do P1 sobre um pedestal giratório holográfico iluminado**, com iluminação dramática de destaque.
   - Suportar **arraste do mouse no canvas para girar o robô 360°** e **scroll para zoom leve** (voltando à auto-rotação lenta quando ocioso).
   - Ao trocar **Body**, **Gun**, **Legs**, **Bomb**, **Pod** ou **Pintura**, atualizar o modelo 3D imediatamente (inclusive reproduzindo uma mini-animação de pose/brilho ao trocar peça!).
2. **Interface da Garagem (`index.html`, `src/style.css`, `src/ui/hudController.ts`):**
   - Layout em split-screen limpo: **viewport 3D aberto e desobstruído à esquerda/centro** + **painel lateral compacto e translúcido à direita** para escolher:
     - Body (6), Gun (6), Bomb (6), Pod (6), Legs (6), Pintura (5), Preset da CPU (6) e slider de Deadzone Xbox (`0.12–0.15`).
   - **Barras visuais comparativas de atributos** (HP, Velocidade, Salto, Air Dash, Down Resistance, Poder de Fogo) normalizadas de 0–100% com indicação visual clara dos valores reais e destaque quando uma peça muda o atributo.
   - **Persistência em `localStorage`** do loadout + pintura do P1 (carregando automaticamente ao abrir o jogo), botão **Randomizar Loadout** e botão **Iniciar Batalha**.

---

## 3. Restrições (Escopo Negativo)
- **NÃO** adicionar engines de física externas (Ammo, Cannon, Rapier, Havok), frameworks pesados de UI (React, MUI, Tailwind, Radix) nem gerenciadores de estado (Redux, Zustand).
- **NÃO** adicionar pós-processamento pesado (EffectComposer, Bloom, SSAO, DOF) nem *shadow maps* PCF pesados.
- **NÃO** adicionar áudio/soundfonts pesados nem backend/WebSockets/multiplayer online.
- **NÃO** espalhar números mágicos fora de `src/config/physics.ts` e `src/config/parts.ts`.
- **NÃO** quebrar os controles de teclado/mouse ou Gamepad Xbox.

---

## 4. Validação Final Obrigatória Antes de Encerrar
1. `pnpm run generate:models` gerando todos os `.glb` (6 Bodies + 6 Guns + 6 Legs + arena-block) com cabeçalho glTF 2.0 válido e hierarquia de pivôs articulados conferida.
2. `pnpm run typecheck` (`tsc --noEmit`) com **0 erros**.
3. `pnpm run build` (`vite build`) com **0 erros**.
4. Rodar um script automatizado de simulação determinística a **60 Hz** que exercite **todos os 6 Bodies, 6 Guns, 6 Bombs, 6 Pods e 6 Legs**, verificando:
   - Zero `NaN` ou exceções.
   - Todas as novas mecânicas acionadas (`spread`, `flame`, `wave`, `shockwave`, `tomahawk`, `geotrap`, `dolphin`, `wall`, `twin`, `grappler`, `beauty` 2 air dashes, `flyer`, `feather`, `stabilizer`, `booster`).
   - Ciclo completo `active → knockdown → down → rebirth`.
5. Conferir `git status` limpo e `git log --oneline` exibindo os commits atômicos organizados + `CHANGELOG.md` na versão `0.2.0`.

## 5. Formato da Resposta Final
1. Lista dos commits criados (`git log --oneline -n 8`).
2. Resumo das melhorias entregues (espelhando a seção `v0.2.0` do `CHANGELOG.md`).
3. Resultado exato das validações (`generate:models`, `typecheck`, `build`, teste 60 Hz de todo o arsenal).
4. Comando único para iniciar e testar no macOS (`cd ~/work/pessoal/custom-robo-arena && pnpm dev --open`).
