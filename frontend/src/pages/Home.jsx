import React from "react";
import "./Home.css";
import bloodImage from "../images/blood-donation.jpg";
import { Link } from "react-router-dom";

function Home() {
    const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

    return (
        <div className="home">

            {/* Hero Section */}

            <section className="hero">

                <div className="hero-content">

                    <span className="tag">
                        🩸 24/7 Emergency Network
                    </span>

                    <h1>
                        Donate Blood,
                        <br />
                        <span>Save Lives ❤️</span>
                    </h1>

                    <p>
                        Connect blood donors, hospitals and blood banks
                        to provide blood quickly during emergencies.
                    </p>

                    <div className="hero-buttons">

                        {/* <Link to="/finddonor">
                            <button>
                                Find Donor
                            </button>
                        </Link> */}

                        <Link to="/become_donor">
                            <button className="outline-btn">
                                Become Donor
                            </button>
                        </Link>

                    </div>

                </div>

                <div className="hero-image">

                    <img
                        src={bloodImage}
                        alt="Blood Donation"
                    />

                </div>

            </section>

            {/* Blood Groups */}

            <section className="blood-section">

                <h2>All Blood Groups Welcome</h2>

                <p>
                    Every blood group matters. Find or donate the one needed most.
                </p>

                <div className="blood-grid">

                    {bloodGroups.map((group) => (

                        <div
                            className="blood-card"
                            key={group}
                        >
                            🩸
                            <h3>{group}</h3>
                        </div>

                    ))}

                </div>

            </section>

            {/* Emergency Banner */}

            <section className="emergency-banner">

                <span className="emergency-tag">
                    🚨 Emergency Support
                </span>

                <h2>
                    Need Blood Right Now?
                </h2>

                <p>
                    Create an emergency blood request and instantly
                    notify nearby donors, hospitals, and blood banks.
                </p>

                <Link to="/emergency">

                    <button className="request-btn">
                        Request Blood →
                    </button>

                </Link>

            </section>

            {/* Footer */}

            <footer className="footer">

                <div className="footer-container">

                    <div className="footer-logo">

                        <h2>🩸 LifeLink</h2>

                        <p>
                            Connecting donors, hospitals, and blood banks
                            to save lives during emergencies.
                        </p>

                    </div>

                    <div className="footer-links">

                        <h4>Quick Links</h4>

                        <Link to="/">Home</Link>
                        <Link to="/finddonor">Find Donor</Link>
                        <Link to="/donor">Become Donor</Link>
                        <Link to="/emergency">Emergency</Link>

                    </div>

                    <div className="footer-contact">

                        <h4>Contact</h4>

                        <p>📧 manjushaakasapu0@gmail.com</p>
                        <p>📞 +91 951569989</p>
                        <p>📍 Kakinada, Andhra Pradesh</p>

                    </div>

                </div>

                <div className="footer-bottom">
                    © 2026 LifeLink | Blood Donor Management System
                </div>

            </footer>

        </div>
    );
}

export default Home;