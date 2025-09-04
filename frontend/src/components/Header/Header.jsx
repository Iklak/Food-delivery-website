import React from "react";
import "./Header.css";

function Header() {
  return (
    <div className="header">
      <div className="header-content">
        <h2>Order your favourte food hear</h2>
        <p>
          Craving something delicious? Explore our menu packed with
          mouth-watering dishes from top restaurants around you. Whether it's
          spicy snacks, hearty meals, or sweet desserts — we've got it all. Fast
          delivery, easy payments, and unbeatable taste!
        </p>
        <button>View Menu</button>
      </div>
    </div>
  );
}

export default Header;
