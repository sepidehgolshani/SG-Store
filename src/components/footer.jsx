import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

const Footer = () => {
  return (
    <footer className="bg-dark py-3 mt-auto">
      <Container>
        <Row>
          <Col className="text-center">
            <p className="mb-0 text-light">© 2025 SG Store. All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
