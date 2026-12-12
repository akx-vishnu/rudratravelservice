import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const NotFound = () => (
    <div className="wrap section text-center">
        <SEO title="Page not found" description="This page does not exist." />
        <h1 className="text-5xl">This page does not exist</h1>
        <Link to="/" className="btn-plate mt-6">Go to the home page</Link>
    </div>
);

export default NotFound;
