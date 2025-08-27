import React from "react";
import { FaSmile, FaShieldAlt, FaHeartbeat, FaMapMarkedAlt } from "react-icons/fa";
import "./SriLankaSafetyPage.css";

const safetyInfo = [
  {
    icon: <FaSmile />,
    title: "Friendly People",
    desc: "Sri Lankans are known for their warm hospitality and kindness.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Low Crime Rate",
    desc: "Tourist areas are generally very safe, with supportive local authorities.",
  },
  {
    icon: <FaHeartbeat />,
    title: "Health & Safety",
    desc: "Quality healthcare and emergency services are available nationwide.",
  },
  {
    icon: <FaMapMarkedAlt />,
    title: "Safe Destinations",
    desc: "Popular attractions and tourist spots maintain high safety standards.",
  },
];

export default function SriLankaSafetyPage() {
  return (
    <div className="sri-container">
      <h1 className="sri-header">Is Sri Lanka Safe?</h1>
      <p className="sri-subheader">
        Traveling to Sri Lanka is considered safe for tourists. Here are some key points that make your journey smooth and secure.
      </p>

      <div className="sri-cards">
        {safetyInfo.map((info, index) => (
          <div key={index} className="sri-card">
            <div className={`sri-icon icon-${index}`}>{info.icon}</div>
            <h2 className="sri-title">{info.title}</h2>
            <p className="sri-desc">{info.desc}</p>
          </div>
        ))}
      </div>

      <div className="sri-footer">
        Enjoy your safe travel experience in Sri Lanka! 🌴✨
      </div>
    </div>
  );
}
