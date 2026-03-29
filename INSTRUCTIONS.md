# React Technical Test — Realtime Fleet Tracking

## Overview

You are building a **realtime vehicle fleet tracking dashboard**. The app already has:

- A mock tracking socket (`src/data/mockVehicles.js`)
- A `Dashboard` component with controls and stats
- A `VehicleList` that renders `VehicleCard` components
- Basic styling

Your job is to make it **live** and **performant**.

---

## Part 1 — Realtime Simulation (required)

Open `src/components/Dashboard.jsx` and wire up the socket simulation.

The mock module provides:

- `generateMockVehicles(count)` — returns the initial fleet as an array (like a REST response).
- `createVehicleSocket(initialVehicles, options?)` — returns a socket-like object:

```js
const socket = createVehicleSocket(vehicles);
socket.onMessage((updatedVehicles) => {
  // `updatedVehicles` is an array of ONLY the vehicles that changed (a delta).
  // Each object has the same shape as the initial data, including `id`.
});
socket.connect();     // start receiving updates
socket.disconnect();  // stop receiving updates
```

### Requirements

1. Clicking **"Start Tracking"** connects the socket and the UI begins updating.
2. Clicking **"Stop Tracking"** disconnects the socket.
3. Each incoming message is a **delta** — only the changed vehicles. You must merge these into your state so the full fleet is always rendered.
4. The stats bar (Moving / Idle / Offline counts) should stay in sync.
5. Clean up properly (disconnect the socket) when switching fleet size or when the component unmounts.

---

## Part 2 — Rendering Optimization (required)

Switch the fleet size to **500** or **1000** vehicles and start tracking. You will notice the UI becomes sluggish.

### 2a — Optimize state updates
Each socket message only changes ~5 vehicles, yet the entire list re-renders. Think about:
- What **data structure** would let you merge delta updates efficiently?
- How does your choice affect **object reference stability** for unchanged vehicles?

### 2b — Prevent unnecessary re-renders
Only the vehicles that actually changed in a tick should re-render their card.
- Optimize `VehicleCard` so it skips re-rendering when its data hasn't changed.
- Uncomment the `console.log` in `VehicleCard` to verify your optimization works.

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Evaluation Criteria

| Criteria                            | Weight |
| ----------------------------------- | ------ |
| Working realtime simulation         | 30%    |
| State structure & merge strategy    | 25%    |
| Re-render optimization              | 20%    |
| Correct cleanup & state management  | 15%    |
| Code quality                        | 10%    |

Good luck!
