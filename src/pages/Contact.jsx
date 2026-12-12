import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import QuoteForm from '../components/QuoteForm';
import { PHONE, PHONE_LABEL, EMAIL, ADDRESS } from '../data';

const Contact = () => (
    <>
        <SEO title="Contact Us" description={`Get a quote for corporate transport. Call ${PHONE_LABEL}.`} keywords="contact rudra travels, transport quote" />
        <PageHeader title="Contact us" subtitle="Ask for a transport quote for your company." />
        <div className="section wrap grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
            <QuoteForm detailed />
            <div>
                <address className="space-y-4 not-italic">
                    <a href={`tel:${PHONE}`} className="flex items-center gap-3 text-2xl font-bold text-ink"><Phone aria-hidden="true" />{PHONE_LABEL}</a>
                    <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 break-all text-ink underline"><Mail className="shrink-0" aria-hidden="true" />{EMAIL}</a>
                    <p className="flex gap-3"><MapPin className="mt-1 shrink-0 text-ink" aria-hidden="true" />{ADDRESS}</p>
                </address>
                <iframe src="https://maps.google.com/maps?q=11.13725,76.97244&hl=en&z=14&output=embed" title="Map showing our office" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mt-6 h-72 w-full rounded-lg border border-line" />
            </div>
        </div>
    </>
);

export default Contact;
