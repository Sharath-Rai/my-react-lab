import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Navigation() {
    return (
        <div className="bg-light pb-4">
            <Container className="text-center pt-5">
                <h1 className="fw-bold">Lab 02: React Navigation</h1>
                <p className="text-muted mb-4">Switch between components using React Router</p>

                <div className="d-flex justify-content-center gap-3">
                    <Button as={Link} to="/" variant="primary" className="px-4">Home</Button>
                    <Button as={Link} to="/about" variant="success" className="px-4">About</Button>
                    <Button as={Link} to="/contact" className="px-4 btn-purple">Contact</Button>
                </div>
            </Container>
        </div>
    );
}

export default Navigation;
