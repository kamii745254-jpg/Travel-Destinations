function DestinationCard({
  placeName,
  country,
  budget,
  duration,
  season,
}) {
  return (
    <div className="bg-white shadow-lg rounded-lg p-5">
      <h2 className="text-2xl font-bold">{placeName}</h2>

      <p><strong>Country:</strong> {country}</p>

      <p><strong>Budget:</strong> Rs. {budget}</p>

      <p><strong>Duration:</strong> {duration}</p>

      <p><strong>Season:</strong> {season}</p>

      <span className="mt-3 inline-block px-3 py-1 rounded bg-blue-500 text-white">
        {budget < 50000 ? "Budget Friendly" : "Luxury Trip"}
      </span>
    </div>
  );
}

export default DestinationCard;