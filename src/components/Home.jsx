import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <Container className="py-4">
            <div className="alert alert-light border-start border-4 border-primary shadow-sm" role="alert">
                <strong>Lab Task:</strong> Click the buttons above. Notice how the URL changes without the page refreshing.
            </div>

            <div className="mt-5 p-4 bg-light rounded text-start">
                <h4 className="mb-3">Quick Concept Recap:</h4>
                <ul className="text-secondary">
                    <li className="mb-2"><strong>BrowserRouter:</strong> Keeps your UI in sync with the URL.</li>
                    <li className="mb-2"><strong>Routes & Route:</strong> Map a specific path (like /about) to a component.</li>
                    <li className="mb-2"><strong>Link:</strong> Used instead of &lt;a&gt; tags to prevent full page reloads.</li>
                </ul>
            </div>
        </Container>
    );
}

export default Home;
