import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Button from "react-bootstrap/Button";
import { Link, useNavigate } from "react-router-dom";
import "./Mynav.css";

function Mynav() {
  const navigate = useNavigate();

  // Cross page active structural calculation behavior
  const handleScroll = (id) => {
    if (window.location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Navbar expand="lg" className="travel-navbar fixed-top" variant="dark">
      <Container>
        <Navbar.Brand as={Link} to="/" className="logo">
          🌍 TravelGo
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link onClick={() => handleScroll("packages")}>Packages</Nav.Link>
            <Nav.Link onClick={() => handleScroll("contact")}>Contact</Nav.Link>

            {/* Click par automatic smoothly neche packages pr slide karega */}
            <Button 
              className="book-btn ms-lg-3"
              onClick={() => handleScroll("packages")}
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
