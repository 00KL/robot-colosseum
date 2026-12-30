import './style.css';
import {
  BODIES,
  BOMBS,
  CPU_PRESETS,
  DEFAULT_CPU_PRESET,
  DEFAULT_P1_LOADOUT,
  GUNS,
  LEGS,
  PAINT_SCHEMES,
  PODS,
  type BodyId,
  type BombId,
  type CpuPresetId,
  type GunId,
  type LegsId,
  type Loadout,
  type PaintSchemeId,
  type PodId
} from './config/parts';
import { AI, SIMULATION } from './config/physics';
import { InputManager } from './input/inputManager';
import { ArenaRenderer } from './render/arenaRenderer';
import { AssetLoader } from './render/assetLoader';
import { BasicAIController, inferAiPresetForLoadout } from './sim/ai';
import { ArenaSimulation } from './sim/simulation';
import { HudController } from './ui/hudController';

type AppMode = 'setup' | 'playing' | 'paused' | 'result';
type MatchMode = 'p1_vs_cpu' | 'bot_vs_bot';

function createRandomLoadout(): Loadout {
  const pick = <T,>(items: T[]): T => items[Math.floor(Math.random() * items.length)];
  return {
    body: pick(Object.keys(BODIES) as BodyId[]),
    gun: pick(Object.keys(GUNS) as GunId[]),
    bomb: pick(Object.keys(BOMBS) as BombId[]),
    pod: pick(Object.keys(PODS) as PodId[]),
    legs: pick(Object.keys(LEGS) as LegsId[]),
    paint: pick(Object.keys(PAINT_SCHEMES) as PaintSchemeId[])
  };
}

function pickRandomCpuPreset(): CpuPresetId {
  const keys = Object.keys(CPU_PRESETS) as CpuPresetId[];
  return keys[Math.floor(Math.random() * keys.length)];
}

async function bootstrap(): Promise<void> {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement | null;
  if (!canvas) {
    throw new Error('Missing #game-canvas element');
  }

  const assets = new AssetLoader();
  const models = await assets.loadAll();

  let currentP1: Loadout = { ...DEFAULT_P1_LOADOUT };
  let currentCpu: CpuPresetId = DEFAULT_CPU_PRESET;
  let bot1Loadout: Loadout = { ...DEFAULT_P1_LOADOUT };
  let bot2Loadout: Loadout = { ...CPU_PRESETS[currentCpu].loadout };

  let mode: AppMode = 'setup';
  let matchMode: MatchMode = 'p1_vs_cpu';
  let resultShown = false;
  let botMatchIndex = 0;
  let spectatorRematchTimer = 0;

  const sim = new ArenaSimulation(currentP1, CPU_PRESETS[currentCpu].loadout);
  const aiP1 = new BasicAIController(inferAiPresetForLoadout(currentP1), 1);
  const aiP2 = new BasicAIController(currentCpu, 2);
  const renderer = new ArenaRenderer(canvas, assets, models);
  const input = new InputManager(canvas);

  const startHumanBattle = (p1: Loadout, cpu: CpuPresetId): void => {
    matchMode = 'p1_vs_cpu';
    currentP1 = { ...p1 };
    currentCpu = cpu;
    sim.reset(currentP1, CPU_PRESETS[currentCpu].loadout);
    aiP2.reset(currentCpu, 2);
    resultShown = false;
    spectatorRematchTimer = 0;
    mode = 'playing';
    hud.showBattle(false);
    hud.updateHud(sim);
  };

  const startBotVsBotBattle = (l1: Loadout, l2: Loadout, preset2?: CpuPresetId): void => {
    matchMode = 'bot_vs_bot';
    botMatchIndex++;
    bot1Loadout = { ...l1 };
    bot2Loadout = { ...l2 };
    sim.reset(bot1Loadout, bot2Loadout);
    aiP1.reset(inferAiPresetForLoadout(bot1Loadout), botMatchIndex * 2 + 1);
    aiP2.reset(preset2 ?? inferAiPresetForLoadout(bot2Loadout), botMatchIndex * 2 + 2);
    resultShown = false;
    spectatorRematchTimer = 0;
    mode = 'playing';
    hud.showBattle(true);
    hud.updateHud(sim);
  };

  const hud = new HudController({
    onStartBattle: (p1, cpu) => {
      startHumanBattle(p1, cpu);
    },
    onStartBotVsBot: (p1, cpu) => {
      currentP1 = { ...p1 };
      currentCpu = cpu;
      startBotVsBotBattle(currentP1, CPU_PRESETS[currentCpu].loadout, currentCpu);
    },
    onResumeBattle: () => {
      if (mode === 'paused') {
        mode = 'playing';
        hud.showBattle(matchMode === 'bot_vs_bot');
      }
    },
    onRematch: () => {
      if (matchMode === 'bot_vs_bot') {
        const nextPreset2 = pickRandomCpuPreset();
        startBotVsBotBattle(createRandomLoadout(), createRandomLoadout(), nextPreset2);
      } else {
        startHumanBattle(currentP1, currentCpu);
      }
    },
    onBackToSetup: () => {
      mode = 'setup';
      resultShown = false;
      spectatorRematchTimer = 0;
      sim.reset(currentP1, CPU_PRESETS[currentCpu].loadout);
      renderer.updateGaragePreview(currentP1, false);
      hud.showSetup(false);
    },
    onDeadzoneChange: (value) => {
      input.setDeadzone(value);
    },
    onPreviewLoadoutChange: (p1, cpu, triggerSwapPulse) => {
      renderer.updateGaragePreview(p1, triggerSwapPulse);
      if (mode === 'setup') {
        currentP1 = { ...p1 };
        currentCpu = cpu;
        sim.reset(currentP1, CPU_PRESETS[currentCpu].loadout);
      }
    }
  });

  // Sync restored persisted loadout from localStorage into sim & 3D garage stage
  currentP1 = hud.getSelectedLoadout();
  currentCpu = hud.getSelectedCpu();
  sim.reset(currentP1, CPU_PRESETS[currentCpu].loadout);
  aiP2.reset(currentCpu, 2);
  renderer.updateGaragePreview(currentP1, false);
  hud.showSetup(false);

  // Fixed 60 Hz simulation accumulator decoupled from requestAnimationFrame
  let lastTimeMs = performance.now();
  let accumulator = 0;

  const frameLoop = (nowMs: number): void => {
    const rawDt = Math.max(0, (nowMs - lastTimeMs) / 1000);
    lastTimeMs = nowMs;
    const clampedDt = Math.min(rawDt, SIMULATION.MAX_FRAME_DT);

    input.pollSystemButtons();
    hud.updateInputMeta(input.getMeta());

    if (input.consumePausePressed()) {
      if (mode === 'playing') {
        mode = 'paused';
        spectatorRematchTimer = 0;
        renderer.updateGaragePreview(hud.getSelectedLoadout(), false);
        hud.showSetup(true);
      } else if (mode === 'paused') {
        mode = 'playing';
        hud.showBattle(matchMode === 'bot_vs_bot');
      }
    }

    if (input.consumeRematchPressed() && (mode === 'playing' || mode === 'result')) {
      if (matchMode === 'bot_vs_bot') {
        const nextPreset2 = pickRandomCpuPreset();
        startBotVsBotBattle(createRandomLoadout(), createRandomLoadout(), nextPreset2);
      } else {
        startHumanBattle(currentP1, currentCpu);
      }
    }

    if (mode === 'playing' || mode === 'result') {
      accumulator += clampedDt;
      let ticks = 0;
      while (accumulator >= SIMULATION.FIXED_DT && ticks < SIMULATION.MAX_TICKS_PER_FRAME) {
        const p1Input =
          matchMode === 'bot_vs_bot'
            ? aiP1.computeInput(
                sim.robos[0],
                sim.robos[1],
                sim.guns,
                sim.bombs,
                sim.pods,
                sim.blasts
              )
            : input.sampleTickInput();
        const p2Input = aiP2.computeInput(
          sim.robos[1],
          sim.robos[0],
          sim.guns,
          sim.bombs,
          sim.pods,
          sim.blasts
        );
        sim.step(p1Input, p2Input);
        renderer.notifySimEvents(sim);
        accumulator -= SIMULATION.FIXED_DT;
        ticks++;
      }

      if (sim.winner !== null && !resultShown) {
        resultShown = true;
        mode = 'result';
        if (matchMode === 'bot_vs_bot') {
          spectatorRematchTimer = AI.SPECTATOR_AUTO_REMATCH_SEC;
          hud.showResult(sim, true, spectatorRematchTimer);
        } else {
          hud.showResult(sim, false);
        }
      }

      // Auto-queue next randomized Bot vs Bot fight in spectator mode
      if (mode === 'result' && matchMode === 'bot_vs_bot' && spectatorRematchTimer > 0) {
        spectatorRematchTimer -= clampedDt;
        if (spectatorRematchTimer <= 0) {
          const nextPreset2 = pickRandomCpuPreset();
          startBotVsBotBattle(createRandomLoadout(), createRandomLoadout(), nextPreset2);
        } else {
          hud.showResult(sim, true, spectatorRematchTimer);
        }
      }

      hud.updateHud(sim);
    } else {
      // Avoid stale backlog while paused or in garage
      accumulator = 0;
    }

    renderer.render(sim, mode === 'setup' || mode === 'paused');
    requestAnimationFrame(frameLoop);
  };

  requestAnimationFrame(frameLoop);
}

bootstrap().catch((err) => {
  console.error('Failed to bootstrap Custom Arena:', err);
});
