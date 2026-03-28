import { useState } from "react";
import { generateMockVehicles } from "../data/mockVehicles";
import VehicleList from "./VehicleList";

/**
 * Dashboard — the main tracking dashboard.
 *
 * It initialises mock vehicles and provides controls for the simulation.
 *
 * ─────────────────────────────────────────────────────────────
 *  PART 1 — Realtime Simulation
 * ─────────────────────────────────────────────────────────────
 *  TODO: Wire up the "Start Tracking" button so that vehicle
 *  data updates in realtime (e.g. every 1–2 seconds).
 *
 *  Helpers you can use:
 *    • simulateBatchUpdate(vehicles, batchSize)
 *    • simulateVehicleUpdate(vehicle)
 *  Both are exported from `../data/mockVehicles`.
 *
 *  Requirements:
 *    1. Clicking "Start Tracking" begins the simulation.
 *    2. Clicking "Stop Tracking" pauses it.
 *    3. Each tick, a batch of vehicles should receive new data
 *       and the UI should reflect the changes immediately.
 *
 * ─────────────────────────────────────────────────────────────
 *  PART 2 — Rendering Optimization
 * ─────────────────────────────────────────────────────────────
 *  TODO: Use the vehicle count selector to increase the fleet
 *  to 500 or 1 000 vehicles. You will notice the UI becomes
 *  sluggish. Apply optimizations so the dashboard stays smooth:
 *
 *    a) Prevent unnecessary re-renders of VehicleCard components
 *       whose data hasn't changed in a given tick.
 *    b) (Bonus) Virtualise the list so only visible cards are
 *       rendered in the DOM.
 * ─────────────────────────────────────────────────────────────
 */

const VEHICLE_COUNT_OPTIONS = [10, 50, 100, 500, 1000];

function Dashboard() {
  const [vehicleCount, setVehicleCount] = useState(10);
  const [vehicles, setVehicles] = useState(() =>
    generateMockVehicles(vehicleCount),
  );
  const [isTracking, setIsTracking] = useState(false);

  const handleCountChange = (count) => {
    setVehicleCount(count);
    setVehicles(generateMockVehicles(count));
    setIsTracking(false);
    // NOTE: if you have a running interval/timer, remember to clear it here.
  };

  const handleStartTracking = () => {
    // TODO (Part 1): Start the realtime simulation
    setIsTracking(true);
  };

  const handleStopTracking = () => {
    // TODO (Part 1): Stop the realtime simulation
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
        <h1>🛰️ Realtime Fleet Tracker</h1>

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
              ▶ Start Tracking
            </button>
          ) : (
            <button className="btn btn--stop" onClick={handleStopTracking}>
              ⏹ Stop Tracking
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
