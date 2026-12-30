import { INPUT, SIMULATION } from '../config/physics';
import { clamp, lengthXZ } from '../sim/math';
import type { InputFrame } from '../sim/types';

export interface InputMeta {
  gamepadConnected: boolean;
  gamepadName: string;
  usingGamepad: boolean;
  deadzone: number;
}

export class InputManager {
  private keysDown = new Set<string>();
  private mouseButtonsDown = new Set<number>();
  private deadzone: number = INPUT.DEFAULT_DEADZONE;

  // Edge latches consumed by the fixed 60 Hz simulation step
  private pendingJump = false;
  private pendingDash = false;
  private pendingGun = false;
  private pendingBomb = false;
  private pendingPod = false;
  private pendingPause = false;
  private pendingRematch = false;

  // Previous gamepad button states for rising-edge detection
  private prevGpJump = false;
  private prevGpDash = false;
  private prevGpGun = false;
  private prevGpBomb = false;
  private prevGpPod = false;
  private prevGpPause = false;

  private activeGamepadName = '';
  private gamepadConnected = false;
  private usingGamepad = false;

  constructor(private readonly canvas: HTMLCanvasElement) {
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onBlur);
    this.canvas.addEventListener('mousedown', this.onMouseDown);
    window.addEventListener('mouseup', this.onMouseUp);
    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    window.addEventListener('gamepadconnected', (e) => {
      this.gamepadConnected = true;
      this.activeGamepadName = e.gamepad.id;
    });
    window.addEventListener('gamepaddisconnected', () => {
      this.refreshGamepadConnection();
    });
  }

  public setDeadzone(value: number): void {
    this.deadzone = clamp(value, INPUT.MIN_DEADZONE, INPUT.MAX_DEADZONE);
  }

  public getMeta(): InputMeta {
    return {
      gamepadConnected: this.gamepadConnected,
      gamepadName: this.activeGamepadName,
      usingGamepad: this.usingGamepad,
      deadzone: this.deadzone
    };
  }

  public consumePausePressed(): boolean {
    const v = this.pendingPause;
    this.pendingPause = false;
    return v;
  }

  public consumeRematchPressed(): boolean {
    const v = this.pendingRematch;
    this.pendingRematch = false;
    return v;
  }

  public pollSystemButtons(): void {
    const gp = this.getActiveGamepad();
    if (!gp) {
      this.prevGpPause = false;
      return;
    }
    const pauseIdx =
      gp.mapping === 'standard' ? INPUT.STANDARD_BUTTONS.PAUSE : INPUT.FALLBACK_BUTTONS.PAUSE;
    const pauseNow = this.isButtonPressed(gp, pauseIdx);
    if (pauseNow && !this.prevGpPause) {
      this.pendingPause = true;
    }
    this.prevGpPause = pauseNow;
  }

  /**
   * Samples keyboard + Xbox Gamepad (USB/Bluetooth) and consumes latched edge inputs
   * once per 60 Hz simulation tick.
   */
  public sampleTickInput(): InputFrame {
    let moveX = 0;
    let moveZ = 0;

    if (this.keysDown.has('KeyA') || this.keysDown.has('ArrowLeft')) moveX -= 1;
    if (this.keysDown.has('KeyD') || this.keysDown.has('ArrowRight')) moveX += 1;
    if (this.keysDown.has('KeyW') || this.keysDown.has('ArrowUp')) moveZ -= 1;
    if (this.keysDown.has('KeyS') || this.keysDown.has('ArrowDown')) moveZ += 1;

    if (lengthXZ(moveX, moveZ) > 1) {
      const len = lengthXZ(moveX, moveZ);
      moveX /= len;
      moveZ /= len;
    }

    let gunHeld =
      this.keysDown.has('KeyJ') ||
      this.keysDown.has('KeyZ') ||
      this.keysDown.has('KeyU') ||
      this.mouseButtonsDown.has(0);

    let jumpPressed = this.pendingJump;
    let dashPressed = this.pendingDash;
    let gunPressed = this.pendingGun;
    let bombPressed = this.pendingBomb;
    let podPressed = this.pendingPod;

    this.pendingJump = false;
    this.pendingDash = false;
    this.pendingGun = false;
    this.pendingBomb = false;
    this.pendingPod = false;

    const gp = this.getActiveGamepad();
    if (gp) {
      const stick = this.readStickWithDeadzone(gp);
      if (lengthXZ(stick.x, stick.z) > SIMULATION.EPSILON) {
        moveX = stick.x;
        moveZ = stick.z;
        this.usingGamepad = true;
      }

      const gpState = this.readGamepadButtons(gp);
      if (gpState.jump && !this.prevGpJump) {
        jumpPressed = true;
        this.usingGamepad = true;
      }
      if (gpState.dash && !this.prevGpDash) {
        dashPressed = true;
        this.usingGamepad = true;
      }
      if (gpState.gun && !this.prevGpGun) {
        gunPressed = true;
        this.usingGamepad = true;
      }
      if (gpState.gun) {
        gunHeld = true;
      }
      if (gpState.bomb && !this.prevGpBomb) {
        bombPressed = true;
        this.usingGamepad = true;
      }
      if (gpState.pod && !this.prevGpPod) {
        podPressed = true;
        this.usingGamepad = true;
      }
      if (gpState.pause && !this.prevGpPause) {
        this.pendingPause = true;
      }

      this.prevGpJump = gpState.jump;
      this.prevGpDash = gpState.dash;
      this.prevGpGun = gpState.gun;
      this.prevGpBomb = gpState.bomb;
      this.prevGpPod = gpState.pod;
      this.prevGpPause = gpState.pause;
    } else {
      this.prevGpJump = false;
      this.prevGpDash = false;
      this.prevGpGun = false;
      this.prevGpBomb = false;
      this.prevGpPod = false;
      this.prevGpPause = false;
    }

    return {
      moveX,
      moveZ,
      jumpPressed,
      dashPressed,
      gunPressed,
      gunHeld,
      bombPressed,
      podPressed
    };
  }

  private getActiveGamepad(): Gamepad | null {
    if (typeof navigator === 'undefined' || !navigator.getGamepads) {
      return null;
    }
    const pads = navigator.getGamepads();
    for (const gp of pads) {
      if (gp && gp.connected) {
        this.gamepadConnected = true;
        this.activeGamepadName = gp.id;
        return gp;
      }
    }
    this.gamepadConnected = false;
    this.activeGamepadName = '';
    return null;
  }

  private refreshGamepadConnection(): void {
    this.getActiveGamepad();
  }

  private readStickWithDeadzone(gp: Gamepad): { x: number; z: number } {
    let rawX = gp.axes[0] ?? 0;
    let rawZ = gp.axes[1] ?? 0;

    // D-Pad override on standard mapping
    if (gp.mapping === 'standard') {
      const b = INPUT.STANDARD_BUTTONS;
      if (this.isButtonPressed(gp, b.DPAD_LEFT)) rawX = -1;
      if (this.isButtonPressed(gp, b.DPAD_RIGHT)) rawX = 1;
      if (this.isButtonPressed(gp, b.DPAD_UP)) rawZ = -1;
      if (this.isButtonPressed(gp, b.DPAD_DOWN)) rawZ = 1;
    } else if (gp.axes.length >= 8) {
      // macOS non-standard D-pad hat axes fallback
      const hatX = gp.axes[6] ?? 0;
      const hatY = gp.axes[7] ?? 0;
      if (Math.abs(hatX) > INPUT.DPAD_AXIS_THRESHOLD) rawX = Math.sign(hatX);
      if (Math.abs(hatY) > INPUT.DPAD_AXIS_THRESHOLD) rawZ = Math.sign(hatY);
    }

    const mag = lengthXZ(rawX, rawZ);
    if (mag < this.deadzone) {
      return { x: 0, z: 0 };
    }
    const scaled = clamp((mag - this.deadzone) / (1 - this.deadzone), 0, 1);
    return {
      x: (rawX / mag) * scaled,
      z: (rawZ / mag) * scaled
    };
  }

  private readGamepadButtons(gp: Gamepad): {
    jump: boolean;
    dash: boolean;
    gun: boolean;
    bomb: boolean;
    pod: boolean;
    pause: boolean;
  } {
    if (gp.mapping === 'standard') {
      const b = INPUT.STANDARD_BUTTONS;
      return {
        jump: this.isButtonPressed(gp, b.JUMP),
        dash: this.isButtonPressed(gp, b.DASH_PRIMARY) || this.isButtonPressed(gp, b.DASH_ALT),
        gun: this.isButtonPressed(gp, b.GUN) || this.isButtonPressed(gp, b.GUN_ALT),
        bomb: this.isButtonPressed(gp, b.BOMB) || this.isButtonPressed(gp, b.BOMB_ALT),
        pod: this.isButtonPressed(gp, b.POD),
        pause: this.isButtonPressed(gp, b.PAUSE)
      };
    }

    // Fallback mapping for non-standard Xbox Bluetooth reports on macOS
    const f = INPUT.FALLBACK_BUTTONS;
    const ltAxis = gp.axes.length > 4 ? (gp.axes[4] + 1) * 0.5 : 0;
    const rtAxis = gp.axes.length > 5 ? (gp.axes[5] + 1) * 0.5 : 0;
    return {
      jump: this.isButtonPressed(gp, f.JUMP),
      dash: this.isButtonPressed(gp, f.DASH_PRIMARY) || ltAxis >= INPUT.TRIGGER_THRESHOLD,
      gun: this.isButtonPressed(gp, f.GUN) || rtAxis >= INPUT.TRIGGER_THRESHOLD,
      bomb: this.isButtonPressed(gp, f.BOMB) || this.isButtonPressed(gp, f.BOMB_ALT),
      pod: this.isButtonPressed(gp, f.POD),
      pause: this.isButtonPressed(gp, f.PAUSE)
    };
  }

  private isButtonPressed(gp: Gamepad, index: number): boolean {
    const btn = gp.buttons[index];
    if (!btn) return false;
    return btn.pressed || btn.value >= INPUT.TRIGGER_THRESHOLD;
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    if (
      e.code === 'Space' ||
      e.code === 'ArrowUp' ||
      e.code === 'ArrowDown' ||
      e.code === 'ArrowLeft' ||
      e.code === 'ArrowRight'
    ) {
      e.preventDefault();
    }

    const wasDown = this.keysDown.has(e.code);
    this.keysDown.add(e.code);
    this.usingGamepad = false;

    if (wasDown) return;

    if (e.code === 'Space') this.pendingJump = true;
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') this.pendingDash = true;
    if (e.code === 'KeyJ' || e.code === 'KeyZ' || e.code === 'KeyU') this.pendingGun = true;
    if (e.code === 'KeyK' || e.code === 'KeyX' || e.code === 'KeyI') this.pendingBomb = true;
    if (e.code === 'KeyL' || e.code === 'KeyE' || e.code === 'KeyC' || e.code === 'KeyO') {
      this.pendingPod = true;
    }
    if (e.code === 'Escape' || e.code === 'KeyP') this.pendingPause = true;
    if (e.code === 'KeyR') this.pendingRematch = true;
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    this.keysDown.delete(e.code);
  };

  private onMouseDown = (e: MouseEvent): void => {
    this.mouseButtonsDown.add(e.button);
    this.usingGamepad = false;
    if (e.button === 0) this.pendingGun = true;
    if (e.button === 2) this.pendingBomb = true;
  };

  private onMouseUp = (e: MouseEvent): void => {
    this.mouseButtonsDown.delete(e.button);
  };

  private onBlur = (): void => {
    this.keysDown.clear();
    this.mouseButtonsDown.clear();
  };
}
