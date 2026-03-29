import type { Vehicle } from "../data/mockVehicles";

interface VehicleCardProps {
  vehicle: Vehicle;
}

/**
 * VehicleCard — displays a single vehicle's tracking info.
 *
 * ⚠️  CANDIDATE TODO (Part 2):
 *     This component re-renders every time the parent list re-renders,
 *     even when this specific vehicle's data hasn't changed.
 *     Optimize it so it only re-renders when its own data actually changes.
 */
function VehicleCard({ vehicle }: VehicleCardProps) {
  // Uncomment the line below to observe unnecessary re-renders:
  // console.log(`Rendering VehicleCard: ${vehicle.id}`);

  const statusColor: Record<Vehicle["status"], string> = {
    moving: "#22c55e",
    idle: "#eab308",
    offline: "#ef4444",
  };

  return (
    <div className="vehicle-card">
      <div className="vehicle-card__header">
        <span className="vehicle-card__name">{vehicle.name}</span>
        <span
          className="vehicle-card__status"
          style={{ backgroundColor: statusColor[vehicle.status] }}
        >
          {vehicle.status}
        </span>
      </div>

      <div className="vehicle-card__body">
        <div className="vehicle-card__row">
          <span className="vehicle-card__label">Driver</span>
          <span>{vehicle.driverName}</span>
        </div>
        <div className="vehicle-card__row">
          <span className="vehicle-card__label">Speed</span>
          <span>{vehicle.speed} km/h</span>
        </div>
        <div className="vehicle-card__row">
          <span className="vehicle-card__label">Heading</span>
          <span>{vehicle.heading}°</span>
        </div>
        <div className="vehicle-card__row">
          <span className="vehicle-card__label">Position</span>
          <span>
            {vehicle.lat.toFixed(4)}, {vehicle.lng.toFixed(4)}
          </span>
        </div>
        <div className="vehicle-card__row">
          <span className="vehicle-card__label">Battery</span>
          <span>{Math.round(vehicle.battery)}%</span>
        </div>
        <div className="vehicle-card__row">
          <span className="vehicle-card__label">Last Update</span>
          <span>{new Date(vehicle.lastUpdated).toLocaleTimeString()}</span>
        </div>
      </div>
    </div>
  );
}

export default VehicleCard;
