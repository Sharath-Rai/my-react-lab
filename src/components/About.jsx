import React, { Component } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

// Keeping it as a Class Component to respect user's original choice/learning path
class About extends Component {
    render() {
        return (
            <Container className="my-5">
                <Row className="justify-content-center">
                    <Col md={8}>
                        <Card>
                            <Card.Header as="h5">About Me</Card.Header>
                            <Card.Body>
                                <Card.Title>Web Developer</Card.Title>
                                <Card.Text>
                                    I am a passionate developer learning React and modern web technologies.
                                    This portfolio demonstrates my ability to build responsive web applications.
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        );
    }
}

export default About;
