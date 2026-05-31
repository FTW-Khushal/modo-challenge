import { fetchVehicles } from "./lib/vehicles";
import { Vehicle } from "./types/vehicle";
import VehicleCard from "./components/VehicleCard";
import ErrorState from "./components/ErrorState";
import { IoCarSportOutline } from "react-icons/io5";
import ThemeToggle from "./components/ThemeToggle";

export default async function Home() {
  let vehicles: Vehicle[] = [];
  let error: string | null = null;

  try {
    vehicles = await fetchVehicles();
  } catch (err) {
    console.error("[page] Failed to load vehicles:", err);
    error = err instanceof Error ? err.message : "Failed to load vehicles";
  }

  return (
    <main className="page">
      <header className="page-header">
        <div className="flex justify-between items-center mb-4">
          <div className="header-inner mb-0">
            <IoCarSportOutline className="text-3xl car-icon"/>
            <h1>All Vehicles</h1>
          </div>
          <ThemeToggle />
        </div>
        <hr className="divider" />
      </header>

      {error ? (
        <ErrorState message={error} />
      ) : vehicles.length === 0 ? (
        <p className="empty-state">No vehicles available at this time.</p>
      ) : (
        <section className="vehicle-grid" aria-label="Vehicle listing">
          {vehicles.map((v) => (
            <VehicleCard key={v.id} vehicle={v} />
          ))}
        </section>
      )}
    </main>
  );
}

