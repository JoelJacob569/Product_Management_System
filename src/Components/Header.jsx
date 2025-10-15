import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link } from "react-router-dom";

function Header() {
  return (
    <Navbar bg="light" data-bs-theme="light" fixed="top">
      <Container>
        <Navbar.Brand>Products List</Navbar.Brand>
        <Nav className="me-auto">
          <Nav.Link as={Link} to="/prolist">
            Home
          </Nav.Link>
          <Nav.Link as={Link} to="/add">
            Add Products
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default Header;
