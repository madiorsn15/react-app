import React from 'react';
// Importation des composants Bootstrap
import { Navbar, Container, Nav, Card, Row, Col } from 'react-bootstrap';
// Importation du CSS de Bootstrap (indispensable !)
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <React.Fragment>
      <div className="App">
        
        {/* 1. Barre de Navigation */}
        <Navbar bg="primary" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#home">GOMYCODE Project</Navbar.Brand>
            <Nav className="me-auto">
              <Nav.Link href="#home">Accueil</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        <Container className="mt-5">
          {/* 2. En-tête (Header) */}
          <header className="text-center mb-5">
            <h1>Ma Première App React-Bootstrap</h1>
            <p>Bienvenue dans mon exercice de certification.</p>
          </header>

          {/* 3. Les 3 Cartes */}
          <Row>
            <Col md={4}>
              <Card>
                <Card.Body>
                  <Card.Title>Cours React</Card.Title>
                  <Card.Text>Apprendre les bases des composants.</Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card>
                <Card.Body>
                  <Card.Title>Bootstrap</Card.Title>
                  <Card.Text>Maîtriser le design responsive.</Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card>
                <Card.Body>
                  <Card.Title>Certification</Card.Title>
                  <Card.Text>Bientôt développeur certifié !</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>

      </div>
    </React.Fragment>
  );
}

export default App;
