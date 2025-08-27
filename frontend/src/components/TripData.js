

import "./TripStyles.css";
import { useNavigate } from "react-router-dom";

function TripData(props) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (props.heading === "Rent Vehicle") {
      navigate("/Vehicle/Vehicle");
    }
  };

  return (
    <div className="t-card" onClick={handleClick}>
      <div className="t-image">
        <img alt="imgs" src={props.imgs} />
      </div>
      <h4>{props.heading}</h4>
      <p>{props.text}</p>
    </div>
  );
}

export default TripData;
