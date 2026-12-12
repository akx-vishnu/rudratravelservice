import React from 'react';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import CallToAction from '../components/CallToAction';
import ServiceGrid from '../components/ServiceGrid';

const Services = () => (
    <>
        <SEO title="Services" description="Employee transport including daily pickup and drop and night shift security." keywords="employee transport services, night shift cabs" />
        <PageHeader title="Services" subtitle="Daily commutes, night shifts and one-off trips for companies." />
        <div className="section wrap"><ServiceGrid heading="h2" /></div>
        <CallToAction />
    </>
);

export default Services;
