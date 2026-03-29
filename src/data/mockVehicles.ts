/**
 * Mock vehicle tracking data & socket-like simulator.
 *
 * This module simulates a realtime tracking backend.
 * - `generateMockVehicles()` returns the initial fleet snapshot (like a REST fetch).
 * - `createVehicleSocket()` returns a fake socket that emits batch updates.
 *
 * The interviewee decides how to store, merge, and render the data.
 */

export interface Vehicle {
  id: string;
  name: string;
  driverName: string;
  lat: number;
  lng: number;
  speed: number;
  heading: number;
  status: "moving" | "idle" | "offline";
  battery: number;
  lastUpdated: number;
}

export interface VehicleSocket {
  /** Register a callback to receive update messages. */
  onMessage(callback: (updatedVehicles: Vehicle[]) => void): void;
  /** Start emitting updates at the configured interval. */
  connect(): void;
  /** Stop emitting updates. */
  disconnect(): void;
}

export interface VehicleSocketOptions {
  /** How often to emit updates in ms (default: 1000) */
  intervalMs?: number;
  /** How many vehicles change per tick (default: 5) */
  batchSize?: number;
}

const STATUSES: Vehicle["status"][] = ["moving", "idle", "offline"];

const VEHICLE_NAMES = [
  "Truck Alpha",
  "Truck Bravo",
  "Truck Charlie",
  "Van Delta",
  "Van Echo",
  "Van Foxtrot",
  "Bike Golf",
  "Bike Hotel",
  "Car India",
  "Car Juliet",
];

function generateVehicle(id: number): Vehicle {
  return {
    id: `vehicle-${String(id).padStart(4, "0")}`,
    name: id < VEHICLE_NAMES.length ? VEHICLE_NAMES[id]! : `Vehicle ${id + 1}`,
    driverName: `Driver ${id + 1}`,
    lat: -6.2 + Math.random() * 0.1,
    lng: 106.8 + Math.random() * 0.1,
    speed: Math.floor(Math.random() * 80),
    heading: Math.floor(Math.random() * 360),
    status: STATUSES[Math.floor(Math.random() * STATUSES.length)]!,
    battery: Math.floor(50 + Math.random() * 50),
    lastUpdated: Date.now(),
  };
}

function simulateVehicleUpdate(vehicle: Vehicle): Vehicle {
  const statusRoll = Math.random();
  let newStatus: Vehicle["status"] = vehicle.status;
  if (statusRoll < 0.05) newStatus = "offline";
  else if (statusRoll < 0.15) newStatus = "idle";
  else newStatus = "moving";

  return {
    ...vehicle,
    lat: vehicle.lat + (Math.random() - 0.5) * 0.002,
    lng: vehicle.lng + (Math.random() - 0.5) * 0.002,
    speed: newStatus === "moving" ? Math.floor(Math.random() * 80) + 10 : 0,
    heading:
      (vehicle.heading + Math.floor(Math.random() * 30 - 15) + 360) % 360,
    status: newStatus,
    battery: Math.max(0, vehicle.battery - Math.random() * 0.5),
    lastUpdated: Date.now(),
  };
}

/**
 * Returns the initial fleet snapshot — an array of vehicle objects.
 * Think of this as the response from `GET /api/vehicles`.
 */
export function generateMockVehicles(count = 10): Vehicle[] {
  return Array.from({ length: count }, (_, i) => generateVehicle(i));
}

/**
 * Creates a fake WebSocket-like connection that emits vehicle updates.
 *
 * Usage:
 *   const socket = createVehicleSocket(initialVehicles);
 *   socket.onMessage((updatedVehicles) => { ... });
 *   socket.connect();     // starts emitting updates
 *   socket.disconnect();  // stops emitting
 *
 * Each "message" is an array of updated vehicle objects (a subset of the fleet).
 * The array only contains vehicles whose data changed — like a real delta update
 * from a tracking server. Each vehicle object has the same shape as the initial
 * data and includes the vehicle `id` so you can match it to your state.
 */
export function createVehicleSocket(
  initialVehicles: Vehicle[],
  { intervalMs = 1000, batchSize = 5 }: VehicleSocketOptions = {},
): VehicleSocket {
  let vehicles = [...initialVehicles];
  let intervalId: ReturnType<typeof setInterval> | null = null;
  let listener: ((updatedVehicles: Vehicle[]) => void) | null = null;

  return {
    onMessage(callback) {
      listener = callback;
    },

    connect() {
      if (intervalId) return;
      intervalId = setInterval(() => {
        const shuffled = [...vehicles].sort(() => Math.random() - 0.5);
        const toUpdate = shuffled.slice(
          0,
          Math.min(batchSize, vehicles.length),
        );
        const updated = toUpdate.map(simulateVehicleUpdate);

        // Keep internal state in sync so future updates build on the latest data
        updated.forEach((uv) => {
          const idx = vehicles.findIndex((v) => v.id === uv.id);
          if (idx !== -1) vehicles[idx] = uv;
        });

        if (listener) listener(updated);
      }, intervalMs);
    },

    disconnect() {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    },
  };
}
