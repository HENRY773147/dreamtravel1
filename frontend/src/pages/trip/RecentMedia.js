import React from "react";
import "./RecentMediaPage.css";

const mediaArticles = [
  {
    title: "Sri Lanka Tourism Booms in 2025",
    desc: "International travelers are flocking to Sri Lanka as safety and hospitality rise to new levels.",
  },
  {
    title: "Top Destinations in Sri Lanka",
    desc: "Discover the most Instagram-worthy destinations across the island.",
  },
  {
    title: "Eco-Tourism Trends",
    desc: "Sri Lanka leads in eco-friendly tourism initiatives attracting sustainable travelers.",
  },
  {
    title: "Local Culture Spotlight",
    desc: "Media highlights Sri Lanka's vibrant culture and unique experiences for tourists.",
  },
  {
    title: "Adventure Tourism Rising",
    desc: "Sri Lanka's adventurous terrains are attracting thrill-seekers from around the globe.",
  },
];

export default function RecentMediaPage() {
  return (
    <div className="media-page">
      <header className="media-header-section">
        <h1 className="media-title">Recent Media Coverage</h1>
        <p className="media-subtitle">
          Stay updated with the latest news and features about Sri Lanka's tourism scene.
        </p>
      </header>

      <main className="media-cards-container">
        {mediaArticles.map((article, index) => (
          <div key={index} className="media-card">
            <h2 className="card-title">{article.title}</h2>
            <p className="card-desc">{article.desc}</p>
          </div>
        ))}
      </main>

      <footer className="media-footer">
       
      </footer>
    </div>
  );
}
