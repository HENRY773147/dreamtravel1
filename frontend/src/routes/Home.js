import { useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/hero";
import Destination from "../components/Destination";
import Trip from "../components/trip";
import Footer from "../components/Footer";
import destinationsList from "../components/destinationsList";

function Home() {
  const [query, setQuery] = useState("");

  // case‑insensitive location filter
  const filtered = destinationsList.filter((d) =>
    d.location.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
     
      <Navbar />
      <Hero
        cName="hero"
        videoSrc="/videos/hero-video.mp4"
        title="Your Journey Your Story"
        text="Choose Your Favourite Destination"
        buttonText="View the Map"
        url="/map"
        btnClass="show"
        onSearch={setQuery}          //  passes setQuery to Hero
        searchValue={query}
      />

      

      <Destination destinations={filtered} />

      <Trip />
      <Footer />
    </>
  );
}

export default Home;

