import { Vehicle } from "../types/vehicle";
import "./VehicleCard.css";

interface VehicleCardProps {
  vehicle: Vehicle;
}

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  const displayName = `${vehicle.year} ${vehicle.make} ${vehicle.model}`;
  const location = vehicle.location_description ?? "Location not available";

  return (
    <article className="vehicle-card">
      <span className="vehicle-id">Vehicle #: {vehicle.id}</span>
      <h2 className="vehicle-name">{displayName}</h2>
      <p className="vehicle-location">{location}</p>
      {vehicle.colour && (
        <span className="vehicle-colour">
          <span
            className="colour-dot"
            style={{ background: vehicle.colour.toLowerCase() }}
            aria-hidden="true"
          />
          {vehicle.colour}
        </span>
      )}
    </article>
  );
}
