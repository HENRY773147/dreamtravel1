import React from "react";
import "./GettingAboutPage.css";

const gettingAboutItems = [
  {
    title: "By Train",
    desc: "Experience scenic train journeys connecting major cities and beautiful landscapes across Sri Lanka.",
  },
  {
    title: "By Bus",
    desc: "Buses are frequent, affordable, and connect even remote destinations efficiently.",
  },
  {
    title: "By Car",
    desc: "Renting a car gives flexibility and freedom to explore hidden gems at your own pace.",
  },
  {
    title: "By Bicycle",
    desc: "Ideal for short distances and eco-friendly travel through charming towns and villages.",
  },
  {
    title: "By Boat",
    desc: "Enjoy coastal and river tours to see wildlife, lagoons, and pristine beaches.",
  },
];

export default function GettingAboutPage() {
  return (
    <div className="getting-page">
      <header className="getting-header">
        <h1 className="getting-title">Getting About</h1>
        <p className="getting-subtitle">
          Explore the different ways to travel across Sri Lanka. Whether you prefer trains, buses, or scenic routes, there’s a perfect mode for everyone.
        </p>
      </header>

      <main className="getting-cards">
        {gettingAboutItems.map((item, index) => (
          <div key={index} className="getting-card">
            <h2 className="card-title">{item.title}</h2>
            <p className="card-desc">{item.desc}</p>
          </div>
        ))}
      </main>

      <footer className="getting-footer">
        
      </footer>
    </div>
  );
}
