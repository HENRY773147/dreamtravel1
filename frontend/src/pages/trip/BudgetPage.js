import React from "react";
import "./BudgetPage.css";

const budgetItems = [
  {
    category: "Accommodation",
    amount: "Low: $10/day, Mid: $25/day, High: $60/day",
  },
  {
    category: "Food",
    amount: "Low: $5/day, Mid: $15/day, High: $30/day",
  },
  {
    category: "Transport",
    amount: "Local buses/trains: $1-$5/day, Car rental: $20-$50/day",
  },
  {
    category: "Sightseeing",
    amount: "Low: Free attractions, Mid: $5-$15/day, High: $20-$50/day",
  },
  {
    category: "Miscellaneous",
    amount: "Souvenirs, tips, and other expenses: $5-$20/day",
  },
];

export default function BudgetPage() {
  return (
    <div className="budget-page">
      <header className="budget-header">
        <h1 className="budget-title">Travel Budget Guide</h1>
        <p className="budget-subtitle">
          Plan your trip efficiently! Here’s a clear overview of expected daily expenses for different budget levels in Sri Lanka.
        </p>
      </header>

      <main className="budget-cards">
        {budgetItems.map((item, index) => (
          <div key={index} className="budget-card">
            <h2 className="card-category">{item.category}</h2>
            <p className="card-amount">{item.amount}</p>
          </div>
        ))}
      </main>

      <footer className="budget-footer">
       
      </footer>
    </div>
  );
}
