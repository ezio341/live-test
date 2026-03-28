# React Technical Test — Realtime Fleet Tracking

## Overview

You are building a **realtime vehicle fleet tracking dashboard**. The app already has:

- Mock vehicle data generator (`src/data/mockVehicles.js`)
- A `Dashboard` component with controls and stats
- A `VehicleList` that renders `VehicleCard` components
- Basic styling

Your job is to make it **live** and **performant**.

---

## Part 1 — Realtime Simulation (required)

Open `src/components/Dashboard.jsx` and implement the tracking simulation:

1. When the user clicks **"Start Tracking"**, begin updating vehicle data every **1–2 seconds**.
2. When the user clicks **"Stop Tracking"**, pause the simulation.
3. Use the provided helper functions from `src/data/mockVehicles.js`:
   - `simulateBatchUpdate(vehicles, batchSize)` — updates a random subset of vehicles
   - `simulateVehicleUpdate(vehicle)` — updates a single vehicle
4. The stats bar (Moving / Idle / Offline counts) should update in realtime.
5. Clean up timers properly (e.g., when switching fleet size or unmounting).

**Hints:**
- Think about `setInterval` / `useEffect` / `useRef` for managing the timer.
- Consider how you merge the batch updates back into the full vehicle list.

---

## Part 2 — Rendering Optimization (required)

Switch the fleet size to **500** or **1000** vehicles and start tracking. You will notice the UI becomes sluggish.

Your task:

### 2a — Prevent unnecessary re-renders
Only the vehicles that actually changed in a tick should re-render. Currently, **every** `VehicleCard` re-renders on every tick.

- Optimize `VehicleCard` so it skips re-rendering when its props haven't changed.
- Uncomment the `console.log` in `VehicleCard` to verify your optimization works.

### 2b — (Bonus) Virtualize the list
With 1000 vehicles, even optimized re-renders mean 1000 DOM nodes. Implement **windowing/virtualization** so only visible cards are rendered.

- You may install a library (e.g., `react-window`, `@tanstack/react-virtual`) or implement your own.

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Evaluation Criteria

| Criteria                     | Weight |
| ---------------------------- | ------ |
| Working realtime simulation  | 40%    |
| Correct state management     | 20%    |
| Re-render optimization       | 25%    |
| Code quality & cleanup       | 15%    |

Good luck!
