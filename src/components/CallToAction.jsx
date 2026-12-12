import React from 'react';
import { Link } from 'react-router-dom';
import { PHONE, PHONE_LABEL } from '../data';

const CallToAction = () => (
    <section className="bg-plate py-12">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
            <h2 className="max-w-xl text-4xl">Tell us your shifts and pickup areas. We will quote for them.</h2>
            <div className="flex flex-wrap gap-3">
                <Link to="/contact" className="btn-ink">Request a quote</Link>
                <a href={`tel:${PHONE}`} className="btn border-2 border-ink text-ink hover:bg-white">Call {PHONE_LABEL}</a>
            </div>
        </div>
    </section>
);

export default CallToAction;
