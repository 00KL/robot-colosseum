import {
  BODIES,
  BOMBS,
  CPU_PRESETS,
  DEFAULT_CPU_PRESET,
  DEFAULT_P1_LOADOUT,
  GUNS,
  LEGS,
  PODS,
  type BodyId,
  type BombId,
  type CpuPresetId,
  type GunId,
  type LegsId,
  type Loadout,
  type PodId
} from '../config/parts';
import { SIMULATION } from '../config/physics';
import type { InputMeta } from '../input/inputManager';
import type { ArenaSimulation } from '../sim/simulation';
import type { LifeState, RoboState } from '../sim/types';

export interface HudCallbacks {
  onStartBattle: (p1: Loadout, cpu: CpuPresetId) => void;
  onResumeBattle: () => void;
  onRematch: () => void;
  onBackToSetup: () => void;
  onDeadzoneChange: (value: number) => void;
  onPreviewLoadoutChange: (p1: Loadout, cpu: CpuPresetId) => void;
}

export class HudController {
  private hudEl = this.mustGet('hud');
  private setupEl = this.mustGet('setup-overlay');
  private resultEl = this.mustGet('result-overlay');

  private selBody = this.mustGet<HTMLSelectElement>('sel-body');
  private selGun = this.mustGet<HTMLSelectElement>('sel-gun');
  private selBomb = this.mustGet<HTMLSelectElement>('sel-bomb');
  private selPod = this.mustGet<HTMLSelectElement>('sel-pod');
  private selLegs = this.mustGet<HTMLSelectElement>('sel-legs');
  private selCpu = this.mustGet<HTMLSelectElement>('sel-cpu');

  private descBody = this.mustGet('desc-body');
  private descGun = this.mustGet('desc-gun');
  private descBomb = this.mustGet('desc-bomb');
  private descPod = this.mustGet('desc-pod');
  private descLegs = this.mustGet('desc-legs');
  private descCpu = this.mustGet('desc-cpu');
  private statsSummary = this.mustGet('stats-summary');

  private rangeDeadzone = this.mustGet<HTMLInputElement>('range-deadzone');
  private valDeadzone = this.mustGet('val-deadzone');
  private gamepadBadge = this.mustGet('gamepad-status');
  private hudInputStatus = this.mustGet('hud-input-status');

  private btnStart = this.mustGet<HTMLButtonElement>('btn-start');
  private btnResume = this.mustGet<HTMLButtonElement>('btn-resume');
  private btnRematch = this.mustGet<HTMLButtonElement>('btn-rematch');
  private btnBackSetup = this.mustGet<HTMLButtonElement>('btn-back-setup');

  private resultTitle = this.mustGet('result-title');
  private resultSubtitle = this.mustGet('result-subtitle');
  private matchTimerEl = this.mustGet('match-timer');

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

  constructor(private readonly callbacks: HudCallbacks) {
    this.populateSelect(this.selBody, Object.values(BODIES), DEFAULT_P1_LOADOUT.body);
    this.populateSelect(this.selGun, Object.values(GUNS), DEFAULT_P1_LOADOUT.gun);
    this.populateSelect(this.selBomb, Object.values(BOMBS), DEFAULT_P1_LOADOUT.bomb);
    this.populateSelect(this.selPod, Object.values(PODS), DEFAULT_P1_LOADOUT.pod);
    this.populateSelect(this.selLegs, Object.values(LEGS), DEFAULT_P1_LOADOUT.legs);
    this.populateSelect(this.selCpu, Object.values(CPU_PRESETS), DEFAULT_CPU_PRESET);

    const onSelectChange = () => {
      this.refreshSetupDescriptions();
      this.callbacks.onPreviewLoadoutChange(this.getSelectedLoadout(), this.getSelectedCpu());
    };

    for (const sel of [
      this.selBody,
      this.selGun,
      this.selBomb,
      this.selPod,
      this.selLegs,
      this.selCpu
    ]) {
      sel.addEventListener('change', onSelectChange);
    }

    this.rangeDeadzone.addEventListener('input', () => {
      const dz = parseFloat(this.rangeDeadzone.value);
      this.valDeadzone.textContent = dz.toFixed(3).replace(/0$/, '');
      this.callbacks.onDeadzoneChange(dz);
    });

    this.btnStart.addEventListener('click', () => {
      this.callbacks.onStartBattle(this.getSelectedLoadout(), this.getSelectedCpu());
    });
    this.btnResume.addEventListener('click', () => this.callbacks.onResumeBattle());
    this.btnRematch.addEventListener('click', () => this.callbacks.onRematch());
    this.btnBackSetup.addEventListener('click', () => this.callbacks.onBackToSetup());

    this.refreshSetupDescriptions();
  }

  public getSelectedLoadout(): Loadout {
    return {
      body: this.selBody.value as BodyId,
      gun: this.selGun.value as GunId,
      bomb: this.selBomb.value as BombId,
      pod: this.selPod.value as PodId,
      legs: this.selLegs.value as LegsId
    };
  }

  public getSelectedCpu(): CpuPresetId {
    return this.selCpu.value as CpuPresetId;
  }

  public showSetup(canResume: boolean): void {
    this.setupEl.classList.remove('hidden');
    this.resultEl.classList.add('hidden');
    this.hudEl.classList.toggle('hidden', !canResume);
    this.btnResume.classList.toggle('hidden', !canResume);
    this.btnStart.textContent = canResume
      ? 'REINICIAR COM NOVO LOADOUT'
      : 'INICIAR BATALHA (BASIC ARENA)';
  }

  public showBattle(): void {
    this.setupEl.classList.add('hidden');
    this.resultEl.classList.add('hidden');
    this.hudEl.classList.remove('hidden');
  }

  public showResult(sim: ArenaSimulation): void {
    this.resultEl.classList.remove('hidden');
    if (sim.winner === 0) {
      this.resultTitle.textContent = 'PLAYER 1 WINS';
      this.resultSubtitle.textContent = `${sim.robos[0].name} venceu com ${Math.ceil(sim.robos[0].hp)} HP restante.`;
    } else if (sim.winner === 1) {
      this.resultTitle.textContent = 'CPU WINS';
      this.resultSubtitle.textContent = `${sim.robos[1].name} venceu com ${Math.ceil(sim.robos[1].hp)} HP restante.`;
    } else {
      this.resultTitle.textContent = 'DRAW';
      this.resultSubtitle.textContent = 'Empate na Basic Arena.';
    }
  }

  public updateInputMeta(meta: InputMeta): void {
    if (meta.gamepadConnected) {
      const shortName =
        meta.gamepadName.length > 28 ? `${meta.gamepadName.slice(0, 28)}…` : meta.gamepadName;
      this.gamepadBadge.textContent = `Xbox/Gamepad: ${shortName}`;
      this.gamepadBadge.classList.add('connected');
      this.hudInputStatus.textContent = meta.usingGamepad
        ? `Gamepad ativo (DZ ${meta.deadzone.toFixed(2)})`
        : `Teclado + Gamepad pronto (DZ ${meta.deadzone.toFixed(2)})`;
    } else {
      this.gamepadBadge.textContent = 'Gamepad: aguardando Xbox...';
      this.gamepadBadge.classList.remove('connected');
      this.hudInputStatus.textContent = 'Teclado ativo (conecte controle Xbox a qualquer momento)';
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

  private refreshSetupDescriptions(): void {
    const loadout = this.getSelectedLoadout();
    const cpu = CPU_PRESETS[this.getSelectedCpu()];
    const body = BODIES[loadout.body];
    const gun = GUNS[loadout.gun];
    const bomb = BOMBS[loadout.bomb];
    const pod = PODS[loadout.pod];
    const legs = LEGS[loadout.legs];

    this.descBody.textContent = body.description;
    this.descGun.textContent = gun.description;
    this.descBomb.textContent = bomb.description;
    this.descPod.textContent = pod.description;
    this.descLegs.textContent = legs.description;
    this.descCpu.textContent = cpu.description;

    const effSpeed = (body.moveSpeed * legs.speedMult).toFixed(1);
    const effJump = (body.jumpVelocity * legs.jumpMult).toFixed(1);
    const effDash = (body.dashSpeed * legs.dashSpeedMult).toFixed(1);
    const dashFrames = `${body.dashStartupFrames}/${body.dashActiveFrames}/${body.dashRecoveryFrames}f`;

    this.statsSummary.innerHTML = `
      <div class="stats-grid">
        <div class="stat-item"><span>HP Máximo</span><strong>${body.maxHp}</strong></div>
        <div class="stat-item"><span>Down Limit</span><strong>${body.downThreshold}</strong></div>
        <div class="stat-item"><span>Velocidade</span><strong>${effSpeed} u/s</strong></div>
        <div class="stat-item"><span>Impulso Pulo</span><strong>${effJump} u/s</strong></div>
        <div class="stat-item"><span>Air Dash</span><strong>${effDash} u/s</strong></div>
        <div class="stat-item"><span>Dash S/A/R</span><strong>${dashFrames}</strong></div>
      </div>
    `;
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
