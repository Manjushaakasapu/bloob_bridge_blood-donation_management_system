import React, { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {

    const [showMenu, setShowMenu] = useState(false);
    const userName = localStorage.getItem("userName");

    return (
        <nav className="navbar">
            <div className="nav-container">

                <Link className="navbar-brand" to="/">
                    🩸 Blood Bridge
                </Link>

                <div className="nav-links">

                    <Link className="nav-link" to="/">
                        Home
                    </Link>

                    {
    userName && localStorage.getItem("userRole") !== "donor" && (
        <Link className="nav-link" to="/finddonor">
            Find Donor
        </Link>
    )
}

                    <Link className="nav-link" to="/emergency">
                        Emergency
                    </Link>

                    {!userName && (
    <div className="dropdown">
        <button
            className="dropbtn"
            onClick={() => setShowMenu(!showMenu)}
        >
            Register
        </button>

        {showMenu && (
            <div className="dropdown-content">
                <Link to="/donor">🩸 Donor</Link>
                <Link to="/hospital">🏥 Hospital</Link>
                <Link to="/bloodbank">🩸 Blood Bank</Link>
            </div>
        )}
    </div>
)}

                   {
    userName ? (
        <>
            <span className="nav-link">
                {userName}
            </span>

            <button
                className="nav-link"
                onClick={() => {
                    localStorage.clear();
                    window.location.href = "/";
                }}
            >
                Logout
            </button>
        </>
    ) : (
        <Link className="nav-link" to="/login">
            Login
        </Link>
    )
}

                </div>

            </div>
        </nav>
    );
}

export default Navbar;