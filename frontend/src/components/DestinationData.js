import { Component } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";        
import "./DestinationStyles.css";

class DestinationData extends Component {
  render() {
    const { className, heading, location, text, img1, img2 } = this.props;

    return (
      <div className={className}>
        <div className="des-text">
          <h2>{heading}</h2>

          {/* blue location line */}
          {location && (
            <p className="destination-location">
              <FaMapMarkerAlt className="location-icon" />
              {location}
            </p>
          )}

          <p>{text}</p>
        </div>

        <div className="image">
          <img src={img1} alt={heading} />
          <img src={img2} alt={heading} />
        </div>
      </div>
    );
  }
}

export default DestinationData;

