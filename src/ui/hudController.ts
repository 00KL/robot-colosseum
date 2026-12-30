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
} from '../config/parts';
import {
  ARENA_PRESETS,
  DEFAULT_ARENA,
  GARAGE,
  INPUT,
  SIMULATION,
  type ArenaId
} from '../config/physics';
import type { InputMeta } from '../input/inputManager';
import { clamp } from '../sim/math';
import type { ArenaSimulation } from '../sim/simulation';
import type { LifeState, RoboState } from '../sim/types';

export interface HudCallbacks {
  onStartBattle: (p1: Loadout, cpu: CpuPresetId, arena: ArenaId) => void;
  onStartBotVsBot: (p1: Loadout, cpu: CpuPresetId, arena: ArenaId) => void;
  onResumeBattle: () => void;
  onRematch: () => void;
  onBackToSetup: () => void;
  onDeadzoneChange: (value: number) => void;
  onPreviewLoadoutChange: (
    p1: Loadout,
    cpu: CpuPresetId,
    arena: ArenaId,
    triggerSwapPulse: boolean
  ) => void;
}

interface ComputedStats {
  hp: number;
  speed: number;
  jump: number;
  dash: number;
  downRes: number;
  firepower: number;
}

interface SavedGarageData {
  loadout?: Partial<Loadout>;
  cpu?: string;
  arena?: string;
  deadzone?: number;
}

export class HudController {
  private hudEl = this.mustGet('hud');
  private setupEl = this.mustGet('setup-overlay');
  private resultEl = this.mustGet('result-overlay');

  private garageUnitName = this.mustGet('garage-unit-name');
  private garagePaintName = this.mustGet('garage-paint-name');

  private selBody = this.mustGet<HTMLSelectElement>('sel-body');
  private selGun = this.mustGet<HTMLSelectElement>('sel-gun');
  private selBomb = this.mustGet<HTMLSelectElement>('sel-bomb');
  private selPod = this.mustGet<HTMLSelectElement>('sel-pod');
  private selLegs = this.mustGet<HTMLSelectElement>('sel-legs');
  private selArena = this.mustGet<HTMLSelectElement>('sel-arena');
  private selCpu = this.mustGet<HTMLSelectElement>('sel-cpu');

  private paintSwatchesEl = this.mustGet('paint-swatches');
  private descBody = this.mustGet('desc-body');
  private descGun = this.mustGet('desc-gun');
  private descBomb = this.mustGet('desc-bomb');
  private descPod = this.mustGet('desc-pod');
  private descLegs = this.mustGet('desc-legs');
  private descPaint = this.mustGet('desc-paint');
  private descArena = this.mustGet('desc-arena');
  private descCpu = this.mustGet('desc-cpu');
  private statsSummary = this.mustGet('stats-summary');

  private rangeDeadzone = this.mustGet<HTMLInputElement>('range-deadzone');
  private valDeadzone = this.mustGet('val-deadzone');
  private gamepadBadge = this.mustGet('gamepad-status');
  private hudInputStatus = this.mustGet('hud-input-status');
  private hudControlsHint = this.mustGet('hud-controls-hint');

  private btnRandomize = this.mustGet<HTMLButtonElement>('btn-randomize');
  private btnBotBattle = this.mustGet<HTMLButtonElement>('btn-bot-battle');
  private btnStart = this.mustGet<HTMLButtonElement>('btn-start');
  private btnResume = this.mustGet<HTMLButtonElement>('btn-resume');
  private btnRematch = this.mustGet<HTMLButtonElement>('btn-rematch');
  private btnBackSetup = this.mustGet<HTMLButtonElement>('btn-back-setup');

  private resultTitle = this.mustGet('result-title');
  private resultSubtitle = this.mustGet('result-subtitle');
  private matchTimerEl = this.mustGet('match-timer');

  private p1Tag = this.mustGet('p1-tag');
  private p2Tag = this.mustGet('p2-tag');
  private p1Name = this.mustGet('p1-name');
  private p2Name = this.mustGet('p2-name');
  private p1State = this.mustGet('p1-state');
  private p2State = this.mustGet('p2-state');
  private p1HpBar = this.mustGet('p1-hp-bar');
  private p2HpBar = this.mustGet('p2-hp-bar');
  private p1HpText = this.mustGet('p1-hp-text');
  private p2HpText = this.mustGet('p2-hp-text');
  private p1DownBar = this.mustGet('p1-down-bar');
  private p2DownBar = this.mustGet('p2-down-bar');

  private p1Cd = {
    gun: this.mustGet('p1-cd-gun'),
    bomb: this.mustGet('p1-cd-bomb'),
    pod: this.mustGet('p1-cd-pod'),
    dash: this.mustGet('p1-cd-dash')
  };
  private p2Cd = {
    gun: this.mustGet('p2-cd-gun'),
    bomb: this.mustGet('p2-cd-bomb'),
    pod: this.mustGet('p2-cd-pod'),
    dash: this.mustGet('p2-cd-dash')
  };

  private selectedPaint: PaintSchemeId = DEFAULT_P1_LOADOUT.paint ?? 'factory';
  private prevStats: ComputedStats | null = null;
  private isSpectator = false;

  constructor(private readonly callbacks: HudCallbacks) {
    const restored = this.loadSavedGarage();
    this.selectedPaint = restored.loadout.paint ?? 'factory';

    this.populateSelect(this.selBody, Object.values(BODIES), restored.loadout.body);
    this.populateSelect(this.selGun, Object.values(GUNS), restored.loadout.gun);
    this.populateSelect(this.selBomb, Object.values(BOMBS), restored.loadout.bomb);
    this.populateSelect(this.selPod, Object.values(PODS), restored.loadout.pod);
    this.populateSelect(this.selLegs, Object.values(LEGS), restored.loadout.legs);
    this.populateSelect(this.selArena, Object.values(ARENA_PRESETS), restored.arena);
    this.populateSelect(this.selCpu, Object.values(CPU_PRESETS), restored.cpu);

    this.rangeDeadzone.value = restored.deadzone.toFixed(3);
    this.valDeadzone.textContent = restored.deadzone.toFixed(3).replace(/0$/, '');

    this.buildPaintSwatches();

    const onPartChange = () => {
      this.refreshSetupDescriptions(true);
      this.saveGarageState();
      this.callbacks.onPreviewLoadoutChange(
        this.getSelectedLoadout(),
        this.getSelectedCpu(),
        this.getSelectedArena(),
        true
      );
    };

    for (const sel of [this.selBody, this.selGun, this.selBomb, this.selPod, this.selLegs]) {
      sel.addEventListener('change', onPartChange);
    }

    const onEnvChange = () => {
      this.refreshSetupDescriptions(false);
      this.saveGarageState();
      this.callbacks.onPreviewLoadoutChange(
        this.getSelectedLoadout(),
        this.getSelectedCpu(),
        this.getSelectedArena(),
        false
      );
    };
    this.selCpu.addEventListener('change', onEnvChange);
    this.selArena.addEventListener('change', onEnvChange);

    this.rangeDeadzone.addEventListener('input', () => {
      const dz = parseFloat(this.rangeDeadzone.value);
      this.valDeadzone.textContent = dz.toFixed(3).replace(/0$/, '');
      this.saveGarageState();
      this.callbacks.onDeadzoneChange(dz);
    });

    this.btnRandomize.addEventListener('click', () => {
      this.randomizeLoadout();
    });

    this.btnBotBattle.addEventListener('click', () => {
      this.saveGarageState();
      this.callbacks.onStartBotVsBot(
        this.getSelectedLoadout(),
        this.getSelectedCpu(),
        this.getSelectedArena()
      );
    });

    this.btnStart.addEventListener('click', () => {
      this.saveGarageState();
      this.callbacks.onStartBattle(
        this.getSelectedLoadout(),
        this.getSelectedCpu(),
        this.getSelectedArena()
      );
    });
    this.btnResume.addEventListener('click', () => this.callbacks.onResumeBattle());
    this.btnRematch.addEventListener('click', () => this.callbacks.onRematch());
    this.btnBackSetup.addEventListener('click', () => this.callbacks.onBackToSetup());

    this.refreshSetupDescriptions(false);
    this.callbacks.onDeadzoneChange(restored.deadzone);
  }

  public getSelectedLoadout(): Loadout {
    return {
      body: this.selBody.value as BodyId,
      gun: this.selGun.value as GunId,
      bomb: this.selBomb.value as BombId,
      pod: this.selPod.value as PodId,
      legs: this.selLegs.value as LegsId,
      paint: this.selectedPaint
    };
  }

  public getSelectedCpu(): CpuPresetId {
    return this.selCpu.value as CpuPresetId;
  }

  public getSelectedArena(): ArenaId {
    return this.selArena.value as ArenaId;
  }

  public getSelectedDeadzone(): number {
    return clamp(parseFloat(this.rangeDeadzone.value), INPUT.MIN_DEADZONE, INPUT.MAX_DEADZONE);
  }

  public showSetup(canResume: boolean): void {
    this.setupEl.classList.remove('hidden');
    this.resultEl.classList.add('hidden');
    this.hudEl.classList.add('hidden');
    this.btnResume.classList.toggle('hidden', !canResume);
    this.btnStart.textContent = canResume ? 'REINICIAR BATALHA' : 'INICIAR BATALHA';
  }

  public showBattle(spectatorMode = false): void {
    this.isSpectator = spectatorMode;
    this.setupEl.classList.add('hidden');
    this.resultEl.classList.add('hidden');
    this.hudEl.classList.remove('hidden');

    this.p1Tag.textContent = spectatorMode ? 'BOT 1' : 'P1';
    this.p2Tag.textContent = spectatorMode ? 'BOT 2' : 'CPU';
    this.hudInputStatus.classList.toggle('spectator-pill', spectatorMode);

    if (spectatorMode) {
      this.hudInputStatus.textContent = 'MODO ESPECTADOR • BOT vs BOT AO VIVO';
      this.hudControlsHint.textContent =
        'Luta 100% automática (sem precisar interagir) | R: Nova luta aleatória | Esc: Garagem';
    } else {
      this.hudControlsHint.textContent =
        'WASD/Setas: Mover | Espaço: Pulo/Dash | Shift: Air Dash | J: Gun | K: Bomb | L: Pod | Esc: Garagem | R: Rematch';
    }
  }

  public showResult(sim: ArenaSimulation, spectatorMode = false, autoNextSec?: number): void {
    this.resultEl.classList.remove('hidden');
    const p1Label = spectatorMode ? 'BOT 1' : 'PLAYER 1';
    const p2Label = spectatorMode ? 'BOT 2' : 'CPU';
    const countdownSuffix =
      spectatorMode && typeof autoNextSec === 'number'
        ? ` Próxima luta aleatória em ${Math.max(1, Math.ceil(autoNextSec))}s...`
        : '';

    if (sim.winner === 0) {
      this.resultTitle.textContent = `${p1Label} WINS`;
      this.resultSubtitle.textContent = `${sim.robos[0].name} venceu com ${Math.ceil(sim.robos[0].hp)} HP restante.${countdownSuffix}`;
    } else if (sim.winner === 1) {
      this.resultTitle.textContent = `${p2Label} WINS`;
      this.resultSubtitle.textContent = `${sim.robos[1].name} venceu com ${Math.ceil(sim.robos[1].hp)} HP restante.${countdownSuffix}`;
    } else {
      this.resultTitle.textContent = 'DRAW';
      this.resultSubtitle.textContent = `Empate na Basic Arena.${countdownSuffix}`;
    }

    this.btnRematch.textContent = spectatorMode ? 'PRÓXIMA LUTA ALEATÓRIA (R)' : 'REVANCHE IMEDIATA (R)';
  }

  public updateInputMeta(meta: InputMeta): void {
    if (meta.gamepadConnected) {
      const shortName =
        meta.gamepadName.length > 22 ? `${meta.gamepadName.slice(0, 22)}…` : meta.gamepadName;
      this.gamepadBadge.textContent = `Xbox: ${shortName}`;
      this.gamepadBadge.classList.add('connected');
      if (!this.isSpectator) {
        this.hudInputStatus.textContent = meta.usingGamepad
          ? `Gamepad ativo (DZ ${meta.deadzone.toFixed(2)})`
          : `Teclado + Gamepad pronto (DZ ${meta.deadzone.toFixed(2)})`;
      }
    } else {
      this.gamepadBadge.textContent = 'Gamepad: aguardando Xbox...';
      this.gamepadBadge.classList.remove('connected');
      if (!this.isSpectator) {
        this.hudInputStatus.textContent = 'Teclado ativo (conecte controle Xbox a qualquer momento)';
      }
    }
  }

  public updateHud(sim: ArenaSimulation): void {
    const secondsLeft = Math.ceil(sim.remainingTicks / SIMULATION.FIXED_HZ);
    this.matchTimerEl.textContent = String(Math.max(0, secondsLeft)).padStart(2, '0');

    this.updateFighterHud(
      sim.robos[0],
      this.p1Name,
      this.p1State,
      this.p1HpBar,
      this.p1HpText,
      this.p1DownBar,
      this.p1Cd
    );
    this.updateFighterHud(
      sim.robos[1],
      this.p2Name,
      this.p2State,
      this.p2HpBar,
      this.p2HpText,
      this.p2DownBar,
      this.p2Cd
    );
  }

  private buildPaintSwatches(): void {
    this.paintSwatchesEl.innerHTML = '';
    for (const scheme of Object.values(PAINT_SCHEMES)) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `paint-swatch-btn${scheme.id === this.selectedPaint ? ' active' : ''}`;
      btn.dataset.paint = scheme.id;
      btn.title = scheme.name;
      btn.innerHTML = `
        <span class="swatch-dot" style="background: linear-gradient(135deg, ${scheme.swatchPrimary} 55%, ${scheme.swatchAccent} 55%);"></span>
        <span>${scheme.id.toUpperCase()}</span>
      `;
      btn.addEventListener('click', () => {
        this.selectedPaint = scheme.id;
        this.updatePaintSwatchSelection();
        this.refreshSetupDescriptions(false);
        this.saveGarageState();
        this.callbacks.onPreviewLoadoutChange(
          this.getSelectedLoadout(),
          this.getSelectedCpu(),
          this.getSelectedArena(),
          true
        );
      });
      this.paintSwatchesEl.appendChild(btn);
    }
  }

  private updatePaintSwatchSelection(): void {
    const buttons = this.paintSwatchesEl.querySelectorAll<HTMLButtonElement>('.paint-swatch-btn');
    for (const btn of buttons) {
      btn.classList.toggle('active', btn.dataset.paint === this.selectedPaint);
    }
  }

  private randomizeLoadout(): void {
    const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
    this.selBody.value = pick(Object.keys(BODIES) as BodyId[]);
    this.selGun.value = pick(Object.keys(GUNS) as GunId[]);
    this.selBomb.value = pick(Object.keys(BOMBS) as BombId[]);
    this.selPod.value = pick(Object.keys(PODS) as PodId[]);
    this.selLegs.value = pick(Object.keys(LEGS) as LegsId[]);
    this.selArena.value = pick(Object.keys(ARENA_PRESETS) as ArenaId[]);
    this.selectedPaint = pick(Object.keys(PAINT_SCHEMES) as PaintSchemeId[]);
    this.updatePaintSwatchSelection();
    this.refreshSetupDescriptions(true);
    this.saveGarageState();
    this.callbacks.onPreviewLoadoutChange(
      this.getSelectedLoadout(),
      this.getSelectedCpu(),
      this.getSelectedArena(),
      true
    );
  }

  private computeStats(loadout: Loadout): ComputedStats {
    const body = BODIES[loadout.body];
    const legs = LEGS[loadout.legs];
    const gun = GUNS[loadout.gun];
    const bomb = BOMBS[loadout.bomb];
    const pod = PODS[loadout.pod];

    const hp = body.maxHp;
    const speed = body.moveSpeed * legs.speedMult;
    const jump =
      body.jumpVelocity * legs.jumpMult +
      body.maxAirJumps * 1.4 +
      (1 - body.fallGravityMult * legs.fallGravityMult) * 2.5;
    const dash =
      body.dashSpeed * legs.dashSpeedMult +
      (body.maxAirDashes - 1) * 3.2 +
      (legs.dashDurationMult - 1) * 4.0 +
      body.dashTurnRateRadPerTick * 18;
    const downRes = body.downThreshold / Math.max(0.4, body.knockbackResist * legs.knockbackResistMult);
    const gunBurst = gun.damage * gun.burstCount * gun.pelletsPerShot;
    const bombPotency = bomb.damage * bomb.count;
    const podPotency = pod.damage * pod.spawnCount;
    const firepower = gunBurst * 0.55 + bombPotency * 0.9 + podPotency * 0.75;

    return { hp, speed, jump, dash, downRes, firepower };
  }

  private refreshSetupDescriptions(highlightDiff: boolean): void {
    const loadout = this.getSelectedLoadout();
    const cpu = CPU_PRESETS[this.getSelectedCpu()];
    const arena = ARENA_PRESETS[this.getSelectedArena()];
    const body = BODIES[loadout.body];
    const gun = GUNS[loadout.gun];
    const bomb = BOMBS[loadout.bomb];
    const pod = PODS[loadout.pod];
    const legs = LEGS[loadout.legs];
    const paint = PAINT_SCHEMES[this.selectedPaint];

    this.garageUnitName.textContent = body.name.toUpperCase();
    this.garagePaintName.textContent = paint.name;

    this.descBody.textContent = body.description;
    this.descGun.textContent = gun.description;
    this.descBomb.textContent = bomb.description;
    this.descPod.textContent = pod.description;
    this.descLegs.textContent = legs.description;
    this.descPaint.textContent = paint.description;
    this.descArena.textContent = arena.description;
    this.descCpu.textContent = cpu.description;

    const cur = this.computeStats(loadout);
    const prev = highlightDiff ? this.prevStats : null;

    const rows: Array<{
      label: string;
      value: number;
      prevValue: number | null;
      max: number;
      display: string;
    }> = [
      {
        label: 'HP Máximo',
        value: cur.hp,
        prevValue: prev ? prev.hp : null,
        max: GARAGE.STAT_MAX.HP,
        display: `${Math.round(cur.hp)}`
      },
      {
        label: 'Velocidade',
        value: cur.speed,
        prevValue: prev ? prev.speed : null,
        max: GARAGE.STAT_MAX.SPEED,
        display: `${(body.moveSpeed * legs.speedMult).toFixed(1)} u/s`
      },
      {
        label: 'Salto & Ar',
        value: cur.jump,
        prevValue: prev ? prev.jump : null,
        max: GARAGE.STAT_MAX.JUMP,
        display: `${(body.jumpVelocity * legs.jumpMult).toFixed(1)} u/s${body.maxAirJumps > 0 ? ' +2x' : ''}`
      },
      {
        label: 'Air Dash',
        value: cur.dash,
        prevValue: prev ? prev.dash : null,
        max: GARAGE.STAT_MAX.DASH,
        display: `${(body.dashSpeed * legs.dashSpeedMult).toFixed(1)} u/s${body.maxAirDashes > 1 ? ` (${body.maxAirDashes}x)` : ''}`
      },
      {
        label: 'Down Resistance',
        value: cur.downRes,
        prevValue: prev ? prev.downRes : null,
        max: GARAGE.STAT_MAX.DOWN_RES,
        display: `${body.downThreshold} (${Math.round((1 - body.knockbackResist * legs.knockbackResistMult) * 100)}% KB)`
      },
      {
        label: 'Poder de Fogo',
        value: cur.firepower,
        prevValue: prev ? prev.firepower : null,
        max: GARAGE.STAT_MAX.FIREPOWER,
        display: `${Math.round(cur.firepower)} pts`
      }
    ];

    this.statsSummary.innerHTML = rows
      .map((row) => {
        const pct = clamp((row.value / row.max) * 100, 5, 100);
        let deltaHtml = '';
        let fillClass = 'stat-fill';
        if (row.prevValue !== null) {
          const diffPct = Math.round(((row.value - row.prevValue) / Math.max(row.prevValue, 1)) * 100);
          if (diffPct >= 1) {
            deltaHtml = `<span class="stat-delta up">+${diffPct}%</span>`;
            fillClass = 'stat-fill changed-up';
          } else if (diffPct <= -1) {
            deltaHtml = `<span class="stat-delta down">${diffPct}%</span>`;
            fillClass = 'stat-fill changed-down';
          }
        }
        return `
          <div class="stat-bar-row">
            <div class="stat-bar-head">
              <span class="stat-bar-label">${row.label}</span>
              <span class="stat-bar-val">${deltaHtml}<strong>${row.display}</strong></span>
            </div>
            <div class="stat-track">
              <div class="${fillClass}" style="width: ${pct.toFixed(1)}%"></div>
            </div>
          </div>
        `;
      })
      .join('');

    this.prevStats = cur;
  }

  private saveGarageState(): void {
    try {
      const payload: SavedGarageData = {
        loadout: this.getSelectedLoadout(),
        cpu: this.getSelectedCpu(),
        arena: this.getSelectedArena(),
        deadzone: this.getSelectedDeadzone()
      };
      window.localStorage.setItem(GARAGE.STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota or private mode restrictions
    }
  }

  private loadSavedGarage(): {
    loadout: Loadout;
    cpu: CpuPresetId;
    arena: ArenaId;
    deadzone: number;
  } {
    const fallback = {
      loadout: { ...DEFAULT_P1_LOADOUT },
      cpu: DEFAULT_CPU_PRESET,
      arena: DEFAULT_ARENA,
      deadzone: INPUT.DEFAULT_DEADZONE as number
    };
    try {
      const raw = window.localStorage.getItem(GARAGE.STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw) as SavedGarageData;
      const l = parsed.loadout ?? {};
      const body = l.body && l.body in BODIES ? (l.body as BodyId) : fallback.loadout.body;
      const gun = l.gun && l.gun in GUNS ? (l.gun as GunId) : fallback.loadout.gun;
      const bomb = l.bomb && l.bomb in BOMBS ? (l.bomb as BombId) : fallback.loadout.bomb;
      const pod = l.pod && l.pod in PODS ? (l.pod as PodId) : fallback.loadout.pod;
      const legs = l.legs && l.legs in LEGS ? (l.legs as LegsId) : fallback.loadout.legs;
      const paint =
        l.paint && l.paint in PAINT_SCHEMES
          ? (l.paint as PaintSchemeId)
          : (fallback.loadout.paint ?? 'factory');
      const cpu =
        parsed.cpu && parsed.cpu in CPU_PRESETS
          ? (parsed.cpu as CpuPresetId)
          : fallback.cpu;
      const arena =
        parsed.arena && parsed.arena in ARENA_PRESETS
          ? (parsed.arena as ArenaId)
          : fallback.arena;
      const deadzone =
        typeof parsed.deadzone === 'number' && Number.isFinite(parsed.deadzone)
          ? clamp(parsed.deadzone, INPUT.MIN_DEADZONE, INPUT.MAX_DEADZONE)
          : fallback.deadzone;

      return {
        loadout: { body, gun, bomb, pod, legs, paint },
        cpu,
        arena,
        deadzone
      };
    } catch {
      return fallback;
    }
  }

  private updateFighterHud(
    robo: RoboState,
    nameEl: HTMLElement,
    stateEl: HTMLElement,
    hpBar: HTMLElement,
    hpText: HTMLElement,
    downBar: HTMLElement,
    cdEls: { gun: HTMLElement; bomb: HTMLElement; pod: HTMLElement; dash: HTMLElement }
  ): void {
    nameEl.textContent = robo.name.toUpperCase();

    const hpPct = (robo.hp / Math.max(robo.maxHp, 1)) * 100;
    hpBar.style.width = `${Math.max(0, Math.min(100, hpPct)).toFixed(1)}%`;
    hpText.textContent = `${Math.ceil(robo.hp)} / ${robo.maxHp}`;

    const downPct = (robo.downGauge / Math.max(robo.downThreshold, 1)) * 100;
    downBar.style.width = `${Math.max(0, Math.min(100, downPct)).toFixed(1)}%`;

    this.applyStateBadge(stateEl, robo.lifeState);

    const gunMax = GUNS[robo.loadout.gun].cooldownFrames;
    const bombMax = BOMBS[robo.loadout.bomb].cooldownFrames;
    const podMax = PODS[robo.loadout.pod].cooldownFrames;
    const dashMax = Math.max(
      1,
      Math.round(BODIES[robo.loadout.body].dashCooldownFrames * LEGS[robo.loadout.legs].dashCooldownMult)
    );

    cdEls.gun.style.width = `${(1 - robo.gunCooldown / Math.max(gunMax, 1)) * 100}%`;
    cdEls.bomb.style.width = `${(1 - robo.bombCooldown / Math.max(bombMax, 1)) * 100}%`;
    cdEls.pod.style.width = `${(1 - robo.podCooldown / Math.max(podMax, 1)) * 100}%`;
    cdEls.dash.style.width = `${(1 - robo.dashCooldown / Math.max(dashMax, 1)) * 100}%`;
  }

  private applyStateBadge(el: HTMLElement, state: LifeState): void {
    el.textContent = state.toUpperCase();
    el.className = `state-badge state-${state}`;
  }

  private populateSelect(
    select: HTMLSelectElement,
    items: Array<{ id: string; name: string }>,
    selectedId: string
  ): void {
    select.innerHTML = '';
    for (const item of items) {
      const opt = document.createElement('option');
      opt.value = item.id;
      opt.textContent = item.name;
      if (item.id === selectedId) opt.selected = true;
      select.appendChild(opt);
    }
  }

  private mustGet<T extends HTMLElement = HTMLElement>(id: string): T {
    const el = document.getElementById(id);
    if (!el) {
      throw new Error(`Missing required DOM element: #${id}`);
    }
    return el as T;
  }
}
