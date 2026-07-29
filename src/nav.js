import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Button from "react-bootstrap/Button";
import { Link, useNavigate } from "react-router-dom"; // Links handle karne ke liye
import "./Mynav.css";

function Mynav() {
  const navigate = useNavigate();

  // Smooth scroll function jo usi page ke sections par le jayega
  const handleScroll = (id) => {
    // Agar user pehle se home par nahi hai (jaise booking page par hai), to pehle home par le jaye
    if (window.location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      // Agar home par hi hai to smooth scroll kare
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Navbar expand="lg" className="travel-navbar fixed-top" variant="dark">
      <Container>
        {/* Logo click par home page par scroll ya redirect karega */}
        <Navbar.Brand as={Link} to="/" className="logo">
          🌍 TravelGo
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            {/* HTML href="#" ki jagah React Router ka 'as={Link} to="/"' use kiya */}
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            
            {/* Yeh links automatic smoothly scroll karenge aapke sections par */}
            <Nav.Link onClick={() => handleScroll("packages")}>Packages</Nav.Link>
            <Nav.Link onClick={() => handleScroll("contact")}>Contact</Nav.Link>

            {/* Book Now button seedha booking form page par le jayega */}
            <Button 
              className="book-btn ms-lg-3"
              onClick={() => navigate("/booking")}
            >
              Book Now
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Mynav;
