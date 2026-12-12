import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import SEO from '../components/SEO';
import QuoteForm from '../components/QuoteForm';
import FleetPlanner from '../components/FleetPlanner';
import CallToAction from '../components/CallToAction';
import ServiceGrid from '../components/ServiceGrid';
import Road from '../components/Road';

const FACTS = [['2014', 'Running since'], ['40+', 'Vehicles'], ['24/7', 'Support line'], ['MSME', 'Registered']];

const SAFETY = ['Police-verified, uniformed drivers', 'GPS tracking on every vehicle', 'Valid permits, fitness certificates and insurance'];

const Home = () => (
    <>
        <SEO title="Employee Transport in Coimbatore" description="Corporate employee pickup and drop in Coimbatore since 2014, including night shifts." keywords="corporate transport, employee pickup drop, cab service coimbatore" />

        <section className="hero pb-12 pt-10 md:pb-16 md:pt-16">
            <div className="wrap grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
                <div className="rise">
                    <p className="plate justify-self-start">Coimbatore</p>
                    <h1 className="mt-4 text-5xl text-white sm:text-6xl lg:text-7xl">Your team gets to work, and gets home.</h1>
                    <p className="mt-5 max-w-lg text-xl text-[#c4cfe0]">Employee pickup and drop for companies, day and night shifts, run by Rudra Travel Service since 2014.</p>
                    <dl className="mt-8 grid max-w-lg grid-cols-2 gap-5 border-t border-white/20 pt-6 sm:grid-cols-4">
                        {FACTS.map(([value, label]) => (
                            <div key={label} className="flex flex-col-reverse">
                                <dt className="text-sm text-[#c4cfe0]">{label}</dt>
                                <dd className="font-display text-4xl font-bold leading-none text-plate">{value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
                <div className="rise"><QuoteForm /></div>
            </div>
        </section>
        <Road />

        <section className="section wrap">
            <h2 className="h2">What we run for you</h2>
            <div className="mt-8"><ServiceGrid /></div>
        </section>

        <section className="section border-y border-line bg-[#e4f4f1]">
            <div className="wrap grid gap-10 md:grid-cols-2 md:items-center">
                <div>
                    <h2 className="h2">Night drops are planned around safety</h2>
                    <ul className="mt-6 space-y-3">
                        {SAFETY.map((item) => (
                            <li key={item} className="flex gap-3"><Check className="mt-1 shrink-0 text-go" size={20} aria-hidden="true" />{item}</li>
                        ))}
                    </ul>
                    <Link to="/safety" className="mt-6 inline-flex items-center gap-2 font-semibold text-ink underline">See all safety measures <ArrowRight size={18} aria-hidden="true" /></Link>
                </div>
                <div className="rounded-lg border-l-8 border-plate bg-white p-6 shadow-lg md:p-8">
                    <p className="font-display text-3xl font-semibold leading-tight text-ink">For late-night drops, female employees are never the last to be dropped off unless accompanied by a security guard.</p>
                    <p className="mt-3 text-sm">Guard provided if required by the client.</p>
                </div>
            </div>
        </section>

        <section className="section wrap reveal">
            <FleetPlanner />
            <p className="mt-10 text-center text-lg">Trusted for daily commutes by <strong className="text-ink">KGiSL</strong> and <strong className="text-ink">Hirotec India</strong>.</p>
        </section>

        <CallToAction />
    </>
);

export default Home;
