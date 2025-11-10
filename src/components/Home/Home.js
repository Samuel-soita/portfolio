import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import homeLogo from "../../Assets/home-main.svg";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";

import { AiFillGithub } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

import emailjs from "emailjs-com"; // <-- import EmailJS

function Home() {

  const handleSubmit = (e) => {
    e.preventDefault();
    emailjs.sendForm(
      "service_r25nnwr",     // Your Service ID
      "template_lxuow65",    // Your Template ID
      e.target,
      "MVPMaHMfMGu3M1jNh"     // Your Public Key
    ).then(
      (result) => {
        alert("Message sent successfully!");
        e.target.reset(); // clear form
      },
      (error) => {
        alert("Failed to send message. Please try again.");
        console.log(error.text);
      }
    );
  };

  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Particle />
        <Container className="home-content">
          <Row>
            <Col md={7} className="home-header">
              <h1 style={{ paddingBottom: 15 }} className="heading">
                Hi There!{" "}
                <span className="wave" role="img" aria-labelledby="wave">
                  👋🏻
                </span>
              </h1>

              <h1 className="heading-name">
                I'M
                <strong className="main-name"> SAMUEL SOITA </strong>
              </h1>

              <div style={{ padding: 50, textAlign: "left" }}>
                <Type />
              </div>
            </Col>

            <Col md={5} style={{ paddingBottom: 20 }}>
              <img
                src={homeLogo}
                alt="home pic"
                className="img-fluid"
                style={{ maxHeight: "450px" }}
              />
            </Col>
          </Row>
        </Container>
      </Container>
      <Home2 />

      <Container>
        <Row style={{ paddingTop: "50px", paddingBottom: "80px" }}>
          <Col md={12} className="home-about-social">
            <h1>Find Me On</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/Samuel-soita"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>

              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/samuel-soita/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
            </ul>
          </Col>
        </Row>

        {/* Contact Card */}
        <Row className="justify-content-center" style={{ paddingBottom: "80px" }}>
          <Col md={6}>
            <div
              style={{
                backgroundColor: "#1f1f1f",
                padding: "30px",
                borderRadius: "15px",
                color: "#fff",
                border: "1px solid #6c63ff",
              }}
            >
              <h2 style={{ color: "#6c63ff", marginBottom: "20px" }}>Contact Me</h2>
              <p><strong>Name:</strong> Samuel Soita</p>
              <p><strong>Phone:</strong> 0768640343</p>
              <p><strong>Email:</strong> <span className="purple">samuelsoita79@gmail.com</span></p>

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="contactName">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="from_name"
                    placeholder="Your Name"
                    style={{ backgroundColor: "#2c2c2c", color: "#fff", borderColor: "#6c63ff" }}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="contactEmail">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="from_email"
                    placeholder="Your Email"
                    style={{ backgroundColor: "#2c2c2c", color: "#fff", borderColor: "#6c63ff" }}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="contactMessage">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    name="message"
                    rows={4}
                    placeholder="Write your message here..."
                    style={{ backgroundColor: "#2c2c2c", color: "#fff", borderColor: "#6c63ff" }}
                    required
                  />
                </Form.Group>

                <Button
                  variant="outline-primary"
                  type="submit"
                  style={{ borderColor: "#6c63ff", color: "#6c63ff" }}
                >
                  Send Message
                </Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Home;
