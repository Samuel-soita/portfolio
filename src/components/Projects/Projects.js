import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import leaf from "../../Assets/Projects/leaf.png";
import emotion from "../../Assets/Projects/emotion.png";
import editor from "../../Assets/Projects/codeEditor.png";
import chatify from "../../Assets/Projects/chatify.png";
import suicide from "../../Assets/Projects/suicide.png";
import bitsOfCode from "../../Assets/Projects/blog.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="Event Management System"
              description="Developed a full-stack Event Management System using React, Flask, SQLite, REST APIs, and M-Pesa integration, designed to streamline event discovery, registration, and management. The platform enables users to browse and join events, organizers to create and monitor their own, and administrators to oversee users, tickets, and analytics through secure, data-driven dashboards. Integrated M-Pesa payment processing ensures seamless and secure ticket purchases, while the system maintains strong database integrity and cross-platform compatibility for a smooth user experience."
              ghLink="https://github.com/Samuel-soita/Event-management-system"
              demoLink="https://event-management-system-rosy-delta.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              isBlog={false}
              title="HBS Bazaar E-commerce Website"
              description="Developed HBS Bazaar, a modern and responsive e-commerce web application built with Vanilla JavaScript, CSS3, and JSON Server, featuring real-time product listings, category filters, customer reviews, and dynamic cart management. The platform integrates REST APIs for seamless data flow and includes complete e-commerce functionality such as checkout and order tracking. Designed with modular, reusable UI components and optimized through asynchronous fetch operations and efficient CSS layouts, HBS Bazaar delivers fast performance, scalability, and an engaging user experience."
              ghLink="https://github.com/Samuel-soita/HBS-Bazaar"
              demoLink="https://hbs-bazaar.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="Chess Game"
              description="This project is a Python Chess Game developed using Pygame and SQLite, showcasing the integration of Object-Oriented Programming (OOP) principles with interactive game logic and persistent data management. It demonstrates how to implement CRUD (Create, Read, Update, Delete) operations to handle player data, game history, and scores, providing a real-world example of combining Python’s backend capabilities with engaging, visually interactive gameplay."
              ghLink="https://github.com/Samuel-soita/chessgame"
              demoLink="COMING SOON"              
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={leaf}
              isBlog={false}
              title=""
              description=""
              ghLink=""
              demoLink=""
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={suicide}
              isBlog={false}
              title=""
              description=""
              ghLink=""
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={emotion}
              isBlog={false}
              title=""
              description=""
              ghLink=""
            
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
