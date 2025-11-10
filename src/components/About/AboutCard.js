import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Samuel Soita</span>{" "}
            from <span className="purple">Nairobi, Kenya</span>.
            <br />
            I’m a passionate{" "}
            <span className="purple">Software Developer</span> and recent graduate from{" "}
            <span className="purple">Moringa School</span>.
            <br />
            I specialize in building high-quality web applications in{" "}
            <span className="purple">JavaScript, React, and Node.js, Python, Flask</span>.
            <br />I hold a Bsc. in {" "}
            <span className="purple">Microprocessor and Instrumentation Technology </span> from{" "}
            <span className="purple">University Of Nairobi</span>.
            <br />
            <br />
            Outside of coding, I love engaging in activities that keep me
            creative and inspired:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games 🎮
            </li>
            <li className="about-activity">
              <ImPointRight /> Reading Tech Blogs 📚
            </li>
            <li className="about-activity">
              <ImPointRight /> Traveling and Exploring New Places 🌍
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Strive to build things that make a difference!"{" "}
          </p>
          <footer className="blockquote-footer">Samuel Soita</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
