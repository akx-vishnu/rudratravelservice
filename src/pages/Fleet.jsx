import React from 'react';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import FleetPlanner from '../components/FleetPlanner';
import { VEHICLES } from '../data';

const TONES = { Sedan: '#1565d8', SUV: '#6d3fd1', 'Tempo Traveller': '#0e7c6b' };

const Fleet = () => (
    <>
        <SEO title="Our Fleet" description="Sedans, SUVs and Tempo Travellers for corporate transport." keywords="tempo traveller coimbatore, innova rental for corporate" />
        <PageHeader title="Our fleet" subtitle="Maintained vehicles from 4 to 26 seats." />
        <div className="section wrap space-y-10">
            <ul className="grid gap-5 md:grid-cols-3">
                {VEHICLES.map((v) => (
                    <li key={v.name} className="card flex flex-col items-start border-t-4 p-6" style={{ '--tone': TONES[v.name], borderTopColor: TONES[v.name] }}>
                        <p className="plate">{v.capacity}</p>
                        <h2 className="mt-4 text-3xl">{v.name}</h2>
                        <p className="font-semibold text-ink">{v.models}</p>
                        <p className="mt-3 flex-grow">{v.description}</p>
                        <ul className="mt-5 flex w-full flex-wrap gap-2 border-t border-line pt-4 text-sm">
                            {v.features.map((f) => <li key={f} className="rounded bg-paper px-2.5 py-1 text-ink">{f}</li>)}
                        </ul>
                    </li>
                ))}
            </ul>
            <FleetPlanner />
        </div>
    </>
);

export default Fleet;
