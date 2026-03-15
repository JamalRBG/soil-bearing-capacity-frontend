import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav>
            <link to="/">Home</link>
            <link to="/calculate">Calculate</link>
            <link to="/history">History</link>
            <link to="/login">Login</link>
            <link to="/register">Register</link>
        </nav>
    );
}

export default Navbar;