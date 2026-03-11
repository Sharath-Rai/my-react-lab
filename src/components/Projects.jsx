import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

function Projects() {
    const projects = [
        {
            id: 1,
            title: "Project One",
            description: "A description of the first project.",
            image: "https://via.placeholder.com/150"
        },
        {
            id: 2,
            title: "Project Two",
            description: "A description of the second project.",
            image: "https://via.placeholder.com/150"
        },
        {
            id: 3,
            title: "Project Three",
            description: "A description of the third project.",
            image: "https://via.placeholder.com/150"
        }
    ];

    return (
        <Container className="my-5">
            <h2 className="text-center mb-4">My Projects</h2>
            <Row>
                {projects.map(project => (
                    <Col md={4} key={project.id} className="mb-4">
                        <Card className="h-100 shadow-sm">
                            <Card.Img variant="top" src={project.image} />
                            <Card.Body>
                                <Card.Title>{project.title}</Card.Title>
                                <Card.Text>
                                    {project.description}
                                </Card.Text>
                                <Button variant="primary">View Details</Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
}

export default Projects;
