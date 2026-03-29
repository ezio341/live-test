import { useState } from "react";
import { generateMockVehicles, createVehicleSocket } from "../data/mockVehicles";
import VehicleList from "./VehicleList";

/**
 * Dashboard — the main tracking dashboard.
 *
 * It initialises mock vehicles and provides controls for the simulation.
 *
 * ─────────────────────────────────────────────────────────────
 *  PART 1 — Realtime Simulation
 * ─────────────────────────────────────────────────────────────
 *  TODO: Use the `createVehicleSocket` to subscribe to realtime
 *  vehicle updates and reflect them in the UI.
 *
 *  `createVehicleSocket(initialVehicles, options?)` returns a
 *  socket-like object with:
 *    • socket.onMessage(callback)  — receive an array of updated vehicles
 *    • socket.connect()            — start receiving updates
 *    • socket.disconnect()         — stop receiving updates
 *
 *  Each message contains only the vehicles that changed (a delta),
 *  not the full fleet. You need to merge these into your state.
 *
 *  Requirements:
 *    1. Clicking "Start Tracking" connects the socket.
 *    2. Clicking "Stop Tracking" disconnects it.
 *    3. Each incoming message should update the UI immediately.
 *    4. The stats bar (Moving / Idle / Offline) should stay in sync.
 *    5. Clean up properly when switching fleet size or unmounting.
 *
 * ─────────────────────────────────────────────────────────────
 *  PART 2 — Rendering Optimization
 * ─────────────────────────────────────────────────────────────
 *  TODO: Use the vehicle count selector to increase the fleet
 *  to 500 or 1 000 vehicles. You will notice the UI becomes
 *  sluggish. Apply optimizations so the dashboard stays smooth:
 *
 *    a) Choose a data structure for your vehicle state that makes
 *       merging delta updates efficient. Consider how your choice
 *       affects object reference stability for memoization.
 *
 *    b) Prevent unnecessary re-renders of VehicleCard components
 *       whose data hasn't changed in a given tick.
 * ─────────────────────────────────────────────────────────────
 */

const VEHICLE_COUNT_OPTIONS = [10, 50, 100, 500, 1000];

function Dashboard() {
  const [vehicleCount, setVehicleCount] = useState(10);
  const [vehicles, setVehicles] = useState(() =>
    generateMockVehicles(vehicleCount),
  );
  const [isTracking, setIsTracking] = useState(false);

  const handleCountChange = (count: number) => {
    setVehicleCount(count);
    setVehicles(generateMockVehicles(count));
    setIsTracking(false);
    // NOTE: remember to disconnect any active socket here.
  };

  const handleStartTracking = () => {
    // TODO (Part 1): Create & connect the socket, merge incoming updates into state
    setIsTracking(true);
  };

  const handleStopTracking = () => {
    // TODO (Part 1): Disconnect the socket
    setIsTracking(false);
  };

  // ── Stats bar ──────────────────────────────────────────────
  const movingCount = vehicles.filter((v) => v.status === "moving").length;
  const idleCount = vehicles.filter((v) => v.status === "idle").length;
  const offlineCount = vehicles.filter((v) => v.status === "offline").length;

  return (
    <div className="dashboard">
      {/* ── Header ──────────────────────────────────────────── */}
      <header className="dashboard__header">
        <h1>Realtime Fleet Tracker</h1>

        <div className="dashboard__controls">
          <label className="dashboard__label">
            Fleet size:
            <select
              value={vehicleCount}
              onChange={(e) => handleCountChange(Number(e.target.value))}
              disabled={isTracking}
            >
              {VEHICLE_COUNT_OPTIONS.map((n) => (
                <option key={n} value={n}>
                  {n} vehicles
                </option>
              ))}
            </select>
          </label>

          {!isTracking ? (
            <button className="btn btn--start" onClick={handleStartTracking}>
              Start Tracking
            </button>
          ) : (
            <button className="btn btn--stop" onClick={handleStopTracking}>
              Stop Tracking
            </button>
          )}
        </div>
      </header>

      {/* ── Stats ───────────────────────────────────────────── */}
      <div className="dashboard__stats">
        <div className="stat stat--moving">
          <span className="stat__count">{movingCount}</span>
          <span className="stat__label">Moving</span>
        </div>
        <div className="stat stat--idle">
          <span className="stat__count">{idleCount}</span>
          <span className="stat__label">Idle</span>
        </div>
        <div className="stat stat--offline">
          <span className="stat__count">{offlineCount}</span>
          <span className="stat__label">Offline</span>
        </div>
        <div className="stat stat--total">
          <span className="stat__count">{vehicles.length}</span>
          <span className="stat__label">Total</span>
        </div>
      </div>

      {/* ── Vehicle list ────────────────────────────────────── */}
      <VehicleList vehicles={vehicles} />
    </div>
  );
}

export default Dashboard;
