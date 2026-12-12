import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const TEMPO = [12, 14, 17, 20, 26];

// Vehicle mix that seats everyone. Capacities exclude the driver.
function plan(people) {
    const full = Math.floor(people / 26);
    const rest = people % 26;
    const mix = full ? [`${full} × 26-seat Tempo Traveller`] : [];
    if (rest === 0) return mix;
    if (rest <= 4) mix.push('1 × Sedan');
    else if (rest <= 7) mix.push('1 × SUV');
    else mix.push(`1 × ${TEMPO.find((seats) => seats >= rest)}-seat Tempo Traveller`);
    return mix;
}

const FleetPlanner = () => {
    const [people, setPeople] = useState(18);
    const mix = plan(people);
    const query = new URLSearchParams({ people, vehicles: mix.join(', ') });

    return (
        <div className="card grid gap-6 bg-gradient-to-br from-[#eef4ff] to-[#f3edff] p-5 sm:p-8 md:grid-cols-2 md:items-center">
            <div>
                <h2 className="text-3xl">Which vehicles do you need?</h2>
                <label htmlFor="people" className="mt-4 block font-semibold text-ink">
                    People travelling together: <span className="plate tabular-nums">{people}</span>
                </label>
                <input id="people" type="range" min="1" max="100" value={people} onChange={(e) => setPeople(Number(e.target.value))} className="mt-3 h-11 w-full accent-ink" />
            </div>
            <div aria-live="polite">
                <ul className="font-display text-2xl font-bold text-ink">
                    {mix.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <p className="mt-2 text-sm">A starting point by seat count. Routes and timings can change the final mix.</p>
                <Link to={`/contact?${query}`} className="btn-plate mt-4">Get a quote for this</Link>
            </div>
        </div>
    );
};

export default FleetPlanner;
