import type { Vehicle } from "../data/mockVehicles";
import VehicleCard from "./VehicleCard";

interface VehicleListProps {
  vehicles: Vehicle[];
}

/**
 * VehicleList — renders the grid of vehicle cards.
 *
 * ⚠️  CANDIDATE TODO (Part 2):
 *     When rendering hundreds or thousands of cards, the browser will struggle.
 *     Consider how to optimize so only affected cards re-render.
 */
function VehicleList({ vehicles }: VehicleListProps) {
  return (
    <div className="vehicle-grid">
      {vehicles.map((vehicle) => (
        <VehicleCard key={vehicle.id} vehicle={vehicle} />
      ))}
    </div>
  );
}

export default VehicleList;
