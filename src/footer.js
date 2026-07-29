import { Container, Row, Col, Form, Button } from "react-bootstrap";
import "./footer.css";

function Footer() {
  return (
    <footer className="travel-footer">
      <Container>

        <div className="text-center mb-5">
          <h2 className="fw-bold">Contact Us</h2>
          <p className="text-light">
            We'd love to help you plan your next adventure.
          </p>
        </div>

        <Row className="g-4">

          {/* Contact Form */}
          <Col lg={7}>
            <div className="footer-card">

              <Form>

                <Row>
                  <Col md={6}>
                    <Form.Control
                      type="text"
                      placeholder="Your Name"
                      className="mb-3"
                    />
                  </Col>

                  <Col md={6}>
                    <Form.Control
                      type="email"
                      placeholder="Email Address"
                      className="mb-3"
                    />
                  </Col>
                </Row>

                <Form.Control
                  type="text"
                  placeholder="Subject"
                  className="mb-3"
                />

                <Form.Control
                  as="textarea"
                  rows={5}
                  placeholder="Write your message..."
                  className="mb-3"
                />

                <Button className="send-btn">
                  Send Message
                </Button>

              </Form>

            </div>
          </Col>

          {/* Contact Info */}
          <Col lg={5}>
            <div className="footer-card">

              <h4 className="mb-4">TravelGo</h4>

              <p>📍 Karachi, Pakistan</p>

              <p>📞 +92 300 1234567</p>

              <p>📧 travelgo@gmail.com</p>

              <p>🕒 Mon - Sat : 9AM - 8PM</p>

              <hr />

              <h5>Follow Us</h5>

              <div className="social-icons">
                <span>🌐</span>
                <span>📘</span>
                <span>📷</span>
                <span>🐦</span>
              </div>

            </div>
          </Col>

        </Row>

        <hr className="my-5 text-light" />

        <div className="text-center">
          © 2026 TravelGo | Designed with ❤️
        </div>

      </Container>
    </footer>
  );
}

export default Footer;