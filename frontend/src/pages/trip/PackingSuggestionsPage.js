import React from "react";
import "./PackingSuggestionsPage.css";

const packingTips = [
  {
    title: "Clothing",
    desc: "Pack light, breathable clothes for the daytime and a jacket for cooler evenings. Comfortable walking shoes are a must.",
  },
  {
    title: "Essentials",
    desc: "Don’t forget sunscreen, insect repellent, a reusable water bottle, and travel-sized toiletries.",
  },
  {
    title: "Documents",
    desc: "Carry a valid passport, travel insurance, ID, hotel bookings, and printed copies of tickets.",
  },
  {
    title: "Electronics",
    desc: "Bring chargers, power banks, and universal adapters. Optional: camera for scenic captures.",
  },
  {
    title: "Health & Safety",
    desc: "Pack basic medications, first aid kit, and masks if needed. Always stay hydrated and follow safety guidelines.",
  },
];

export default function PackingSuggestionsPage() {
  return (
    <div className="packing-page">
      <header className="packing-header">
        <h1 className="packing-title">Packing Suggestions</h1>
        <p className="packing-subtitle">
          Prepare smartly for your trip! Follow these essential packing tips to travel comfortably and safely in Sri Lanka.
        </p>
      </header>

      <main className="packing-cards">
        {packingTips.map((tip, index) => (
          <div key={index} className="packing-card">
            <h2 className="card-title">{tip.title}</h2>
            <p className="card-desc">{tip.desc}</p>
          </div>
        ))}
      </main>

      <footer className="packing-footer">
       
      </footer>
    </div>
  );
}
