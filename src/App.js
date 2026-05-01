import React from "react";

// Import React-Bootstrap components
import {
  Navbar,
  Container,
  Nav,
  Card,
  Row,
  Col,
  Button,
  Form,
} from "react-bootstrap";


import "./App.css";

function App() {
  return (
    <>
      <div className="App">
        
        {/*  NAVBAR */}
        <Navbar bg="dark" variant="dark">
          <Container>
            <Navbar.Brand>My App</Navbar.Brand>
            <Nav>
              <Nav.Link>Home</Nav.Link>
              <Nav.Link>Services</Nav.Link>
              <Nav.Link>Contact</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        {/*  HEADING  */}
        <Container className="mt-4">
          <h1 className="text-center">Welcome to My React App</h1>

          {/* ARDS */}
          <Row className="mt-4">

            {/* Card 1 */}
            <Col md={4}>
              <Card className="card-hover">
                <Card.Img
                  variant="top"
                  src="https://picsum.photos/300/200?random=1"
                />
                <Card.Body>
                  <Card.Title>Nature</Card.Title>
                  <Card.Text>
                    Discover beautiful landscapes and الطبيعة.
                  </Card.Text>
                  <Button variant="primary">Explore</Button>
                </Card.Body>
              </Card>
            </Col>

            {/* Card 2 */}
            <Col md={4}>
              <Card className="card-hover">
                <Card.Img
                  variant="top"
                  src="https://picsum.photos/300/200?random=2"
                />
                <Card.Body>
                  <Card.Title>Technology</Card.Title>
                  <Card.Text>
                    Explore modern technology and innovation.
                  </Card.Text>
                  <Button variant="success">Learn More</Button>
                </Card.Body>
              </Card>
            </Col>

            {/* Card 3 */}
            <Col md={4}>
              <Card className="card-hover">
                <Card.Img
                  variant="top"
                  src="https://picsum.photos/300/200?random=3"
                />
                <Card.Body>
                  <Card.Title>Travel</Card.Title>
                  <Card.Text>
                    Travel and discover amazing places.
                  </Card.Text>
                  <Button variant="warning">Book Now</Button>
                </Card.Body>
              </Card>
            </Col>

          </Row>

          {/*  FORM  */}
          <Container className="mt-5">
            <h2 className="text-center">Contact Us</h2>

            <Form>
              {/* Name */}
              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your name"
                />
              </Form.Group>

              {/* Email */}
              <Form.Group className="mb-3">
                <Form.Label>Email address</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter your email"
                />
              </Form.Group>

              {/* Message */}
              <Form.Group className="mb-3">
                <Form.Label>Message</Form.Label>
                <Form.Control as="textarea" rows={3} />
              </Form.Group>

              {/* Submit button */}
              <Button variant="primary" type="submit">
                Submit
              </Button>
            </Form>
          </Container>

        </Container>
      </div>
    </>
  );
}

export default App;