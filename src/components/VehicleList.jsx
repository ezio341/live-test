import VehicleCard from "./VehicleCard";

/**
 * VehicleList — renders the grid of vehicle cards.
 *
 * ⚠️  CANDIDATE TODO (Part 2):
 *     When rendering hundreds or thousands of cards, the browser will struggle.
 *     Consider virtualization / windowing so only visible cards are in the DOM.
 */
function VehicleList({ vehicles }) {
  return (
    <div className="vehicle-grid">
      {vehicles.map((vehicle) => (
        <VehicleCard key={vehicle.id} vehicle={vehicle} />
      ))}
    </div>
  );
}

export default VehicleList;
