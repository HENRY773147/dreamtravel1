import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const backgroundVideo = "https://cdn.coverr.co/videos/coverr-tropical-sea-1590/1080p.mp4";

const GuideDisplay = () => {
  const [guides, setGuides] = useState([]);
  const [activeBookings, setActiveBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchGuidesAndBookings = async () => {
      try {
        const [guidesRes, bookingsRes] = await Promise.all([
          axios.get("http://localhost:5000/guides"),
          axios.get("http://localhost:5000/api/admin/guide-bookings/active"),
        ]);
        const filteredBookings = bookingsRes.data.filter(b => b.status !== "Cancelled");
        setGuides(guidesRes.data);
        setActiveBookings(filteredBookings);
      } catch (err) {
        setError("Failed to load guides or bookings");
      } finally {
        setLoading(false);
      }
    };
    fetchGuidesAndBookings();
  }, []);

  const isGuideBooked = (guideId) => {
    const today = new Date().toISOString().split("T")[0];
    return activeBookings.some(booking =>
      booking.guideId === guideId &&
      booking.status === "Pending" &&
      booking.date >= today
    );
  };

  const filteredGuides = guides.filter(guide =>
    guide.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <div className="guide-display__loading"><p>Loading guides...</p></div>;
  if (error) return <div className="guide-display__error"><p>{error}</p></div>;

  return (
    <div className="guide-display">
      <video className="guide-display__video" autoPlay loop muted playsInline src={backgroundVideo} />
      <div className="guide-display__overlay" />

      <div className="guide-display__content">
        <h2 className="guide-display__title">Available Guides</h2>

        {/* ✅ Search Bar */}
        <div className="guide-display__search">
          <input
            type="text"
            placeholder="🔍 Search by guide name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="guide-display__grid">
          {filteredGuides.length === 0 ? (
            <p style={{ color: '#fff', textAlign: 'center', marginTop: '20px' }}>
              ❌ No guides found with that name.
            </p>
          ) : (
            filteredGuides.map((guide) => {
              const booked = isGuideBooked(guide._id);
              return (
                <div key={guide._id} className="guide-card">
                  <img
                    src={guide.photoBase64 || "https://via.placeholder.com/300x180"}
                    alt={guide.name}
                    className="guide-card__image"
                  />
                  <div className="guide-card__info">
                    <h3>{guide.name}</h3>
                    <p><strong>Offer:</strong> {guide.offer}</p>
                    <p><strong>Price:</strong> {guide.price}</p>
                    <p><strong>Languages:</strong> {guide.languages?.join(", ")}</p>
                    <p><strong>Best For:</strong> {guide.bestFor?.join(", ")}</p>
                    <p><strong>Phone:</strong> {guide.phone}</p>

                    {booked ? (
                      <div className="guide-card__booked-msg" style={{ color: '#e74c3c', fontWeight: '600', marginTop: '10px' }}>
                        ❌ This guide is already booked.
                      </div>
                    ) : (
                      <Link to={`/book/${guide._id}`}>
                        <button className="guide-card__btn">Book Guide</button>
                      </Link>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* ✅ Style */}
      <style>{`
        .guide-display {
          position: relative;
          min-height: 100vh;
          color: #fff;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          overflow-x: hidden;
        }
        .guide-display__video {
          position: fixed;
          top: 0; left: 0; width: 100vw; height: 100vh;
          object-fit: cover;
          z-index: -2;
          filter: brightness(0.6);
        }
        .guide-display__overlay {
          position: fixed;
          top: 0; left: 0; width: 100vw; height: 100vh;
          background: rgba(0,0,0,0.5);
          z-index: -1;
        }
        .guide-display__content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 60px 20px;
          z-index: 1;
          position: relative;
        }
        .guide-display__title {
          text-align: center;
          font-size: 3rem;
          margin-bottom: 30px;
          text-shadow: 0 2px 6px rgba(0,0,0,0.7);
          font-weight: 700;
          margin-top: 40px;
        }
        .guide-display__search {
          display: flex;
          justify-content: center;
          margin-bottom: 40px;
          z-index: 2;
          position: relative;
        }
        .guide-display__search input {
          padding: 12px 20px;
          width: 90%;
          max-width: 400px;
          font-size: 16px;
          border-radius: 8px;
          border: 1px solid #ccc;
          outline: none;
          box-shadow: 0 2px 5px rgba(0,0,0,0.2);
        }
        .guide-display__grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 30px;
        }
        .guide-card {
          background: rgba(255,255,255,0.1);
          border-radius: 12px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.3);
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          display: flex;
          flex-direction: column;
        }
        .guide-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 16px 40px rgba(0,0,0,0.5);
        }
        .guide-card__image {
          width: 100%;
          height: 180px;
          object-fit: cover;
          border-bottom: 1px solid rgba(255,255,255,0.3);
        }
        .guide-card__info {
          padding: 15px 20px;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          color: #eee;
        }
        .guide-card__info h3 {
          margin: 0 0 12px;
          font-size: 1.5rem;
          color: #fff;
          text-shadow: 0 1px 3px rgba(0,0,0,0.6);
        }
        .guide-card__info p {
          margin: 4px 0;
          font-size: 0.9rem;
          line-height: 1.3;
        }
        .guide-card__btn {
          background-color: #00b894;
          border: none;
          padding: 10px 15px;
          margin-top: 15px;
          border-radius: 8px;
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.3s ease;
          align-self: flex-start;
        }
        .guide-card__btn:hover {
          background-color: #019875;
        }
        .guide-card__booked-msg {
          font-size: 1rem;
        }

        @media (max-width: 600px) {
          .guide-display__title {
            font-size: 2.2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default GuideDisplay;
