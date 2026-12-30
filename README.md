# Robot Colosseum (`G-Frame Protocol`)

A fast-paced **60 Hz deterministic 3D mecha arena combat game** built with TypeScript, Three.js, and Vite.

- **Play Live (GitHub Pages):** https://00kl.github.io/robot-colosseum/

## Features
- **Interactive 3D Customization Garage:** 360° drag rotation, scroll zoom, comparative stat bars, 5 paint schemes, and `localStorage` persistence.
- **10 Articulated High-Poly Mecha Bodies:** each with sculpted helmets, beveled armor plates, elbow/knee/waist-skirt procedural animation, PBR normal maps, and studio IBL reflections.
- **Expanded Modular Arsenal:** 6 Guns, 6 Bombs, 6 Autonomous Pods, and 6 Legs.
- **3 Virtual-Sim Battle Arenas:** *Orbital Hangar Deck*, *Sector-07 Urban Sim*, and *Neo Holosseum Core*.
- **1P vs CPU & Live BOT vs BOT Spectator Mode:** watch continuous automated AI vs AI battles across all 10 archetypes and 3 arenas.
- **Controls:** Keyboard + Mouse and Xbox Controller (USB/Bluetooth via Gamepad API with configurable deadzone).

## Controls
- **Move:** `WASD` / Arrow Keys / Left Stick
- **Jump (+ Air Dash in mid-air):** `Space` / Xbox `A`
- **Dedicated Air Dash:** `Shift` / Xbox `LB` or `LT`
- **Gun:** `J` / Left Click / Xbox `X` or `RT`
- **Bomb:** `K` / Right Click / Xbox `B` or `RB`
- **Pod:** `L` / `E` / Xbox `Y`
- **Garage / Pause:** `Esc` or `P` / Xbox `Menu`
- **Quick Rematch:** `R`

## Local Development
```bash
pnpm install
pnpm run dev --open
```
