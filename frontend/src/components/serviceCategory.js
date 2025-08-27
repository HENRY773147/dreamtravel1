import "./TripStyles.css"
import TripData from "./TripData";
import taxi3 from "../assets/taxi3.jpg";
import istockphoto from "../assets/istockphoto.jpg";
import istockphoto1 from "../assets/istockphoto1.jpg";
import image3 from "../assets/image3.jpg";
import { Link } from "react-router-dom";



function Trip() {
    return (
        <div className="trip">
            <h1>Our Services</h1>
            <p>Your journey begins with safety, comfort, and trusted service at every step.</p>
            <div className="tripcard">
                <Link to="/Vehicle/Vehicle" style={{ textDecoration: "none", color: "inherit" }}>

                <TripData
                imgs = {taxi3}
                heading = "Rent Vehicle"
                text = "Explore your destination at your own pace with our easy and affordable vehicle rental service. Choose from a wide range of cars, vans, and more — perfect for solo trips, family vacations, or group adventures. "
                />
                </Link>
                
                 <Link to="/hotels" style={{ textDecoration: "none", color: "inherit" }}>

                <TripData
                imgs = {istockphoto}
                heading = "Book Hotel"
                text = "Find comfortable and budget-friendly hotels with just a few clicks. Whether it's a beachside resort or a city-center stay, we help you book the perfect place to rest after your journey."
                />
                </Link>

                <Link to="/guides" style={{ textDecoration: "none", color: "inherit" }}>
                <TripData
                imgs = {istockphoto1}
                heading = "Hire Guider"
                text = "Make the most of your trip with expert local guides. Our professional guiders will show you hidden gems, share local stories, and ensure a safe, fun, and memorable experience."
                />
                </Link>


                  <Link to="/components/tracking" style={{ textDecoration: "none", color: "inherit" }}>
                <TripData
                imgs = {image3}
                heading = "Child Safety"
                text = "Your child's safety is our top priority. Our smart tracking feature alerts you via email if your child goes missing during a trip. Stay informed and act quickly with real-time location updates."
                />
                </Link>
                
            </div>
        </div>
        
    )
}

export default Trip;