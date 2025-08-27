import { useEffect, useState, useContext } from "react";
import axios from "axios";
import ImageSlider from "../../components/ImageSlider";
import { Card, Button } from "react-bootstrap";
import { FaStar } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import "./VehicleRent.css";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";   
import { FaUsers } from "react-icons/fa";
import Footer from "../../components/Footer";


const VehicleRent = () => {
  /* state */
  const [vehicles, setVehicles] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [rentalType, setRentalType] = useState("hour");
  const [duration, setDuration] = useState(1);
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const navigate = useNavigate();
  const { user } = useContext(AuthContext);          //  logged‑in user (null if not logged in)

  /*  fetch vehicles  */
  useEffect(() => {
    axios.get("http://localhost:5000/api/vehicles/available").then((res) => {
      // keep highest‑stock row per vehicle model
      const unique = Object.values(
        res.data.reduce((acc, v) => {
          if (!acc[v.vehicle_name] || acc[v.vehicle_name].stock < v.stock) {
            acc[v.vehicle_name] = v;
          }
          return acc;
        }, {})
      );
      setVehicles(unique);
    });
  }, []);

  /* Book‑Now click handler */
  const handleBookNow = (vehicleName) => {
    // Block if not logged in
    if (!user) {
      alert("Please log in to book a vehicle.");
      navigate("/Auth/Login");            // optional redirect
      return;
    }

    // Continue with availability check
    axios.get("http://localhost:5000/api/vehicles/available").then((res) => {
      const vehicle = res.data.find(
        (v) => v.vehicle_name === vehicleName && v.stock > 0
      );

      if (vehicle) {
        setSelectedVehicle(vehicle);
        setShowPopup(true);
      } else {
        alert("Sorry, this vehicle is not available at the moment.");
      }
    });
  };

  /*misc helpers (unchanged) */
  const handleClose = () => {
    setShowPopup(false);
    setDuration(1);
    setRentalType("hour");
  };

  const totalPrice =
    (selectedVehicle?.vehicle_price || 0) *
    (rentalType === "hour" ? duration : 24 * duration);

  const addToCart = async () => {
    if (!selectedVehicle || selectedVehicle.stock <= 0) {
      alert("This vehicle is no longer available.");
      handleClose();
      return;
    }

    const newItem = {
      vehicle_id: selectedVehicle.vehicle_id,
      vehicle_name: selectedVehicle.vehicle_name,
      vehicle_no: selectedVehicle.vehicle_no,
      vehicle_image: selectedVehicle.vehicle_image,
      rental_type: rentalType,
      duration,
      vehicle_price: selectedVehicle.vehicle_price,
    };
    newItem.price =
      newItem.vehicle_price * (newItem.rental_type === "hour" ? 1 : 24);

    await axios.post("http://localhost:5000/api/cart", newItem, {
      withCredentials: true,
    });
    setCartItems((prev) => [...prev, newItem]);
    handleClose();
  };

  const removeFromCart = (idx) =>
    setCartItems((prev) => prev.filter((_, i) => i !== idx));

  const updateTotalPrice = () =>
    cartItems.reduce((total, item) => total + item.price, 0);

  const placeOrder = () => {
    alert("Order placed!");
    navigate("/rentalform", {
      state: { cartItems, totalPrice: updateTotalPrice() },
    });
    setCartItems([]);
  };

  /* render  */
  return (
    <>
    <div className="container vehicle-rent-container">
      <h1 className="text-center mb-4">Vehicle Rental Services</h1>

      {/* cart icon*/ }
      <div
        className="cart-icon"
        onClick={() => setCartOpen(true)}
        title="View Cart"
      >
        🛒 <span id="cart-count">{cartItems.length}</span>
      </div>

      <ImageSlider />

      {/* vehicle cards */}
      <div className="row mt-5 justify-content-center">
        {vehicles.map((v, i) => (
          <div className="col-md-4 mb-4" key={i}>
            <Card
              className="p-1 "
              style={{ width: "100%", maxWidth: 300, maxHeight: 440 }}
            >
              <Card.Img
                variant="top"
                src={`http://localhost:5000/uploads/${v.vehicle_image}`}
                style={{ width: 290, height: 200, objectFit: "cover" }}
              />
              <Card.Body className="vehicle-card-body">
                <div className="vehicle-header">
                  <h5 className="vehicle-name">{v.vehicle_name}</h5>
                
             
 <p className="vehicle-passengers">
  <FaUsers className="passenger-icon" />
  <span className="passenger-label">Passengers:</span>
  <span className="passenger-count">{v.Passengers}</span>
</p>





                </div>
                <hr className="vehicle-divider" />
                <div className="vehicle-price-row">
                  <span className="vehicle-price-label">Price:</span>
                  <span className="vehicle-price-value">
                    ${v.vehicle_price}/hour
                  </span>
                </div>
                <hr className="vehicle-divider" />
                <div className="vehicle-footer">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleBookNow(v.vehicle_name)}
                  >
                    BOOK NOW
                  </Button>
                  <span className="availability-icon">
                    <FaStar color={v.stock > 0 ? "green" : "red"} />
                  </span>
                </div>
              </Card.Body>
            </Card>
          </div>
        ))}
      </div>

      {/* popup*/ }
      {showPopup && selectedVehicle && (
        <div className="popup-overlay">
          <div className="popup-box">
            <span className="close-btn" onClick={handleClose}>
              &times;
            </span>
            <img
              src={`http://localhost:5000/uploads/${selectedVehicle.vehicle_image}`}
              alt="Vehicle"
              className="popup-image"
            />
            <h4>{selectedVehicle.vehicle_name}</h4>

           

  <div className="rental-radio-group">
  <label>
    <input
      type="radio"
      name="rentalType"
      value="hour"
      checked={rentalType === "hour"}
      onChange={() => setRentalType("hour")}
    />
    Hours
  </label>
  <label>
    <input
      type="radio"
      name="rentalType"
      value="day"
      checked={rentalType === "day"}
      onChange={() => setRentalType("day")}
    />
    Days
  </label>
</div>



            <input
              type="number"
              className="form-control my-2"
              min="1"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
            />

            <p>
              Total Price: <strong>${totalPrice.toFixed(2)}</strong>
            </p>

            <Button variant="success" onClick={addToCart}>
              Add to Cart
            </Button>
          </div>
        </div>
      )}

      {/* sidebar cart */ }
      <div className={`cart-sidebar ${cartOpen ? "open" : ""}`}>
        <div className="cart-header">
          <strong>Your Cart</strong>
        </div>

        <div className="cart-items">
          {cartItems.map((item, idx) => (
            <div
              className="cart-item d-flex align-items-center justify-content-between"
              key={idx}
            >
              <div className="d-flex align-items-center">
                <img
                  src={`http://localhost:5000/uploads/${item.vehicle_image}`}
                  alt={item.vehicle_name}
                  style={{
                    width: 60,
                    height: 40,
                    objectFit: "cover",
                    marginRight: 10,
                  }}
                />
                <div>
                  <strong>{item.vehicle_name}</strong>
                  <br />
                  ID: {item.vehicle_id}
                  <br />
                  No: {item.vehicle_no}
                  <br />
                  {item.rental_type} × {item.duration}
                </div>
              </div>
              <div className="d-flex align-items-center">
                <div className="me-3">${item.price.toFixed(2)}</div>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => removeFromCart(idx)}
                  title="Remove"
                >
                  &times;
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-total">Total: ${updateTotalPrice().toFixed(2)}</div>

        <div className="cart-buttons">
          <button className="cart-close-btn" onClick={() => setCartOpen(false)}>
            Close
          </button>
          <button className="place-order-btn" onClick={placeOrder}>
            Place Order
          </button>
        </div>
      </div>
    </div>
    <Footer />
    </>
  );
};


export default VehicleRent;

