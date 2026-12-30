import './style.css';
import {
  CPU_PRESETS,
  DEFAULT_CPU_PRESET,
  DEFAULT_P1_LOADOUT,
  type CpuPresetId,
  type Loadout
} from './config/parts';
import { SIMULATION } from './config/physics';
import { InputManager } from './input/inputManager';
import { ArenaRenderer } from './render/arenaRenderer';
import { AssetLoader } from './render/assetLoader';
import { BasicAIController } from './sim/ai';
import { ArenaSimulation } from './sim/simulation';
import { HudController } from './ui/hudController';

type AppMode = 'setup' | 'playing' | 'paused' | 'result';

async function bootstrap(): Promise<void> {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement | null;
  if (!canvas) {
    throw new Error('Missing #game-canvas element');
  }

  const assets = new AssetLoader();
  const models = await assets.loadAll();

  let currentP1: Loadout = { ...DEFAULT_P1_LOADOUT };
  let currentCpu: CpuPresetId = DEFAULT_CPU_PRESET;
  let mode: AppMode = 'setup';
  let resultShown = false;

  const sim = new ArenaSimulation(currentP1, CPU_PRESETS[currentCpu].loadout);
  const ai = new BasicAIController(currentCpu);
  const renderer = new ArenaRenderer(canvas, assets, models);
  const input = new InputManager(canvas);

  const hud = new HudController({
    onStartBattle: (p1, cpu) => {
      currentP1 = { ...p1 };
      currentCpu = cpu;
      sim.reset(currentP1, CPU_PRESETS[currentCpu].loadout);
      ai.reset(currentCpu);
      resultShown = false;
      mode = 'playing';
      hud.showBattle();
      hud.updateHud(sim);
    },
    onResumeBattle: () => {
      if (mode === 'paused') {
        mode = 'playing';
        hud.showBattle();
      }
    },
    onRematch: () => {
      sim.reset(currentP1, CPU_PRESETS[currentCpu].loadout);
      ai.reset(currentCpu);
      resultShown = false;
      mode = 'playing';
      hud.showBattle();
      hud.updateHud(sim);
    },
    onBackToSetup: () => {
      mode = 'setup';
      resultShown = false;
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
  ai.reset(currentCpu);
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
        renderer.updateGaragePreview(hud.getSelectedLoadout(), false);
        hud.showSetup(true);
      } else if (mode === 'paused') {
        mode = 'playing';
        hud.showBattle();
      }
    }

    if (input.consumeRematchPressed() && (mode === 'playing' || mode === 'result')) {
      sim.reset(currentP1, CPU_PRESETS[currentCpu].loadout);
      ai.reset(currentCpu);
      resultShown = false;
      mode = 'playing';
      hud.showBattle();
    }

    if (mode === 'playing' || mode === 'result') {
      accumulator += clampedDt;
      let ticks = 0;
      while (accumulator >= SIMULATION.FIXED_DT && ticks < SIMULATION.MAX_TICKS_PER_FRAME) {
        const p1Input = input.sampleTickInput();
        const p2Input = ai.computeInput(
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
        hud.showResult(sim);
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
