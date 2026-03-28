/**
 * Mock vehicle tracking data.
 * Each vehicle has a position (lat/lng), speed, status, and metadata.
 *
 * Use this data as the initial state for your realtime tracking simulation.
 */

const STATUSES = ["moving", "idle", "offline"];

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

function generateVehicle(id) {
  return {
    id: `vehicle-${String(id).padStart(4, "0")}`,
    name: id < VEHICLE_NAMES.length ? VEHICLE_NAMES[id] : `Vehicle ${id + 1}`,
    driverName: `Driver ${id + 1}`,
    lat: -6.2 + Math.random() * 0.1,
    lng: 106.8 + Math.random() * 0.1,
    speed: Math.floor(Math.random() * 80),
    heading: Math.floor(Math.random() * 360),
    status: STATUSES[Math.floor(Math.random() * STATUSES.length)],
    battery: Math.floor(50 + Math.random() * 50),
    lastUpdated: Date.now(),
  };
}

/**
 * Generate an array of mock vehicles.
 * @param {number} count - Number of vehicles to generate (default: 10)
 */
export function generateMockVehicles(count = 10) {
  return Array.from({ length: count }, (_, i) => generateVehicle(i));
}

/**
 * Simulate a realtime update for a single vehicle.
 * Returns a new vehicle object with slightly changed position, speed, and status.
 *
 * @param {object} vehicle - The vehicle to update
 * @returns {object} Updated vehicle
 */
export function simulateVehicleUpdate(vehicle) {
  const statusRoll = Math.random();
  let newStatus = vehicle.status;
  if (statusRoll < 0.05) newStatus = "offline";
  else if (statusRoll < 0.15) newStatus = "idle";
  else newStatus = "moving";

  return {
    ...vehicle,
    lat: vehicle.lat + (Math.random() - 0.5) * 0.002,
    lng: vehicle.lng + (Math.random() - 0.5) * 0.002,
    speed: newStatus === "moving" ? Math.floor(Math.random() * 80) + 10 : 0,
    heading: (vehicle.heading + Math.floor(Math.random() * 30 - 15) + 360) % 360,
    status: newStatus,
    battery: Math.max(0, vehicle.battery - Math.random() * 0.5),
    lastUpdated: Date.now(),
  };
}

/**
 * HELPER: Pick N random vehicles from the list and return updated copies.
 * Useful for simulating a batch update from a websocket message.
 *
 * @param {object[]} vehicles - Full vehicle list
 * @param {number} batchSize - How many vehicles to update per tick
 * @returns {object[]} Array of updated vehicles (only the changed ones)
 */
export function simulateBatchUpdate(vehicles, batchSize = 5) {
  const shuffled = [...vehicles].sort(() => Math.random() - 0.5);
  const toUpdate = shuffled.slice(0, Math.min(batchSize, vehicles.length));
  return toUpdate.map(simulateVehicleUpdate);
}
