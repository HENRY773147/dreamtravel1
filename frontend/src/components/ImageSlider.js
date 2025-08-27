import React, { useEffect, useState } from "react";
import "./ImageSlider.css"; 


const images = [
  "/taxi1.jpg",
  "/taxi2.jpg",
  "/taxi3.jpg",
  "/taxi5.jpg",

];

function ImageSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % images.length);
    }, 3000); // Change image every 3 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="slider-container">
      <img src={images[current]} alt="Taxi service" className="slider-image" />
      <div className="slider-text">
    Book Your Taxi Now
        
      </div>
    </div>
  );
}

export default ImageSlider;
