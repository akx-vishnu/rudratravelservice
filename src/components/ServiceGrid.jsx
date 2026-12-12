import React from 'react';
import { SERVICES } from '../data';

const ServiceGrid = ({ heading: Heading = 'h3' }) => (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map(({ icon: Icon, title, description, tone }) => (
            <li key={title} className="reveal">
                <div className="card group h-full border-t-4 p-6" style={{ '--tone': tone, borderTopColor: tone }}>
                    <span className="tile"><Icon aria-hidden="true" /></span>
                    <Heading className="mt-4 text-2xl">{title}</Heading>
                    <p className="mt-2">{description}</p>
                </div>
            </li>
        ))}
    </ul>
);

export default ServiceGrid;
