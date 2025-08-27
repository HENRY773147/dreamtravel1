import DestinationData from "./DestinationData";
import "./DestinationStyles.css";

const Destination = ({ destinations }) => {
  return (
    <div className="destination">
      <h1>Popular Destinations</h1>
      <p>Tours give you the opportunity to see a lot, within a time frame</p>

      {destinations.length === 0 ? (
        <p style={{ textAlign: "center", fontSize: "1.2rem" }}>
          No destinations found for this location.
        </p>
      ) : (
        destinations.map((dest, idx) => (
          <DestinationData
            key={idx}
            {...dest}         
          />
        ))
      )}
    </div>
  );
};

export default Destination;
