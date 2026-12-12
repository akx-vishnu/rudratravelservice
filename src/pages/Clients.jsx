import React from 'react';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import CallToAction from '../components/CallToAction';

const TESTIMONIALS = [
    { text: 'Rudra Travel Service has been punctual and professional. Their drivers are courteous and the vehicles are always clean. Highly recommended for corporate transport.', author: 'HR Manager', company: 'KGiSL' },
    { text: 'We appreciate their flexibility and quick response to our ad-hoc requests. The night shift transport is particularly reliable.', author: 'Admin Officer', company: 'Hirotec India' },
];

const Clients = () => (
    <>
        <SEO title="Clients & Testimonials" description="Companies in Coimbatore that use Rudra Travel Service." keywords="corporate transport clients, testimonials" />
        <PageHeader title="Clients" subtitle="Companies in Coimbatore that move their teams with us." />
        <ul className="section wrap grid gap-5 md:grid-cols-2">
            {TESTIMONIALS.map((t) => (
                <li key={t.company}>
                    <figure className="card flex h-full flex-col border-l-8 border-l-plate p-6 md:p-8">
                        <h2 className="text-3xl">{t.company}</h2>
                        <blockquote className="mt-4 flex-grow text-xl text-ink">“{t.text}”</blockquote>
                        <figcaption className="mt-5 border-t border-line pt-4 font-semibold">{t.author}, {t.company}</figcaption>
                    </figure>
                </li>
            ))}
        </ul>
        <CallToAction />
    </>
);

export default Clients;
