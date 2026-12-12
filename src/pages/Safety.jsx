import React from 'react';
import { Shield, CheckCircle, Smartphone, UserCheck, AlertTriangle } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import CallToAction from '../components/CallToAction';

const ITEMS = [
    { icon: UserCheck, title: 'Verified drivers', desc: 'Every driver goes through background verification, police clearance and behaviour training before joining.' },
    { icon: Smartphone, title: 'GPS tracking', desc: 'All vehicles carry active GPS, so our control room can follow their location in real time.' },
    { icon: Shield, title: 'Female employee safety', desc: 'For late-night drops, female employees are never the last to be dropped off unless accompanied by a security guard (if required by client).' },
    { icon: CheckCircle, title: 'Vehicle compliance', desc: 'All vehicles hold valid commercial permits, fitness certificates and comprehensive insurance.' },
    { icon: AlertTriangle, title: 'Emergency response', desc: 'Drivers are trained in basic first aid and emergency response. A 24/7 support line covers on-road assistance.' },
];

const Safety = () => (
    <>
        <SEO title="Safety & Compliance" description="GPS tracking, verified drivers and night-drop protocols." keywords="safe employee transport, female employee safety" />
        <PageHeader title="Safety and compliance" subtitle="How we protect your employees, especially women and night shift staff." />
        <div className="section wrap">
            <ul className="mx-auto max-w-3xl">
                {ITEMS.map(({ icon: Icon, title, desc }) => (
                    <li key={title} className="flex gap-5 border-b border-line py-6 transition-all first:pt-0 hover:translate-x-2 reveal">
                        <Icon size={30} className="mt-1 shrink-0 text-[#0e7c6b]" aria-hidden="true" />
                        <div>
                            <h2 className="text-3xl">{title}</h2>
                            <p className="mt-2">{desc}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
        <CallToAction />
    </>
);

export default Safety;
