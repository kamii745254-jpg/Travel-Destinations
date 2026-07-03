import DestinationCard from "./components/DestinationCard";
import destinations from "./data/destinations";

function App() {
  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <h1 className="text-4xl font-bold text-center mb-8">
        Popular Travel Destinations
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {destinations.map((item) => (
          <DestinationCard
            key={item.id}
            placeName={item.placeName}
            country={item.country}
            budget={item.budget}
            duration={item.duration}
            season={item.season}
          />
        ))}
      </div>
    </div>
  );
}

export default App;