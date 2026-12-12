import React from 'react';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import CallToAction from '../components/CallToAction';

const VALUES = [
    ['Safety first', 'From vehicle maintenance to driver verification, every step is monitored.'],
    ['Punctuality', 'A late cab means a late shift, so we plan and run to the clock.'],
    ['Long-term clients', 'We build lasting relationships with flexible transport fitted to each company.'],
];

const About = () => (
    <>
        <SEO title="About Us" description="Corporate mobility partner in Coimbatore since 2014." keywords="about rudra travels, transport company history" />
        <PageHeader title="About us" subtitle="Corporate transport in Coimbatore since 2014." />
        <div className="section wrap grid gap-12 md:grid-cols-2">
            <div className="space-y-4 text-lg">
                <h2 className="h2">Our journey</h2>
                <p>Rudra Travel Service started in 2014 with one aim: reliable, safe transport for Coimbatore’s growing IT sector.</p>
                <p>We have grown from a small fleet to more than 40 vehicles serving multinational companies. As a registered MSME, we hold ourselves to professional management and strict safety compliance.</p>
            </div>
            <ul className="space-y-4">
                {VALUES.map(([title, desc]) => (
                    <li key={title} className="border-l-4 border-plate rounded-r-lg bg-white py-3 pl-5 transition-all hover:translate-x-2 hover:bg-[#fff6d6]">
                        <h3 className="text-2xl">{title}</h3>
                        <p>{desc}</p>
                    </li>
                ))}
            </ul>
        </div>
        <CallToAction />
    </>
);

export default About;
