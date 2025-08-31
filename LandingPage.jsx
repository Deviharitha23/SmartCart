// src/components/LandingPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const [section, setSection] = useState("home");
  const navigate = useNavigate();

  return (
    <div className="landing">
      {/* Header */}
      <header>
        <h1>SmartCart</h1>
        <nav>
          <a onClick={() => setSection("home")}>Home</a>
          <a onClick={() => setSection("about")}>About</a>
          <a onClick={() => setSection("contact")}>Contact</a>
        </nav>
      </header>

      {/* Sections */}
      <main>
        {section === "home" && (
          <section className="hero">
            <h2>Personalized Shopping Made Easy</h2>
            <p>
              Welcome to SmartCart — your personalized supermarket assistant.
              Discover offers, get product recommendations, and enjoy a smooth
              shopping-to-payment experience.
            </p>
            <div>
              <button className="btn btn-login" onClick={() => navigate("/login")}>
                Login
              </button>
              <button className="btn btn-signup" onClick={() => navigate("/signup")}>
                Sign Up
              </button>
            </div>
          </section>
        )}

        {section === "about" && (
          <section>
            <h2>About Us</h2>
            <p>
              SmartCart is designed to transform your supermarket shopping into
              a smarter, faster, and more personalized experience. We use
              intelligent recommendation systems to suggest products based on
              your preferences, budget, and purchase history.
            </p>
          </section>
        )}

        {section === "contact" && (
          <section>
            <h2>Contact Us</h2>
            <p>
              📍 123 SmartCart Street, Hyderabad, India <br />
              📧 support@smartcart.com <br />
              📞 +91 98765 43210
            </p>
          </section>
        )}
      </main>

      <footer>
        <p>© 2025 SmartCart | Designed for a seamless shopping experience</p>
      </footer>
    </div>
  );
}
