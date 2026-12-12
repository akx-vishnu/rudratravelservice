import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { SERVICES, PHONE, PHONE_LABEL, whatsapp } from '../data';

const QuoteForm = ({ detailed = false }) => {
    const [params] = useSearchParams();
    const [sentUrl, setSentUrl] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const lines = [...new FormData(e.target).entries()]
            .filter(([, value]) => value.trim())
            .map(([key, value]) => `${key}: ${value.trim()}`);
        const url = whatsapp(['*New inquiry from website*', ...lines].join('\n'));
        window.open(url, '_blank', 'noopener');
        setSentUrl(url);
    };

    return (
        <form onSubmit={handleSubmit} onChange={() => setSentUrl('')} className="card grid gap-4 p-5 text-base text-ink shadow-xl sm:grid-cols-2 sm:p-6">
            <h2 className="text-3xl sm:col-span-2">Get a transport quote</h2>
            <label className="font-semibold">Your name
                <input className="field" name="Name" autoComplete="name" required />
            </label>
            <label className="font-semibold">Phone
                <input className="field" name="Phone" type="tel" autoComplete="tel" required minLength={10} />
            </label>
            <label className="font-semibold">Service
                <select className="field" name="Service">
                    {SERVICES.map((s) => <option key={s.title}>{s.title}</option>)}
                </select>
            </label>
            <label className="font-semibold">People per shift
                <input className="field" name="People per shift" type="number" min="1" inputMode="numeric" defaultValue={params.get('people') ?? ''} placeholder="Optional" />
            </label>
            {detailed && (
                <>
                    <label className="font-semibold">Email
                        <input className="field" name="Email" type="email" autoComplete="email" placeholder="Optional" />
                    </label>
                    <label className="font-semibold">Shift timings
                        <input className="field" name="Shift timings" placeholder="e.g. 10 pm to 7 am" />
                    </label>
                    <label className="font-semibold sm:col-span-2">Pickup areas and other details
                        <textarea className="field py-2" name="Details" rows="4" defaultValue={params.get('vehicles') ? `Suggested vehicles: ${params.get('vehicles')}` : ''} />
                    </label>
                </>
            )}
            <button type="submit" className="btn-ink sm:col-span-2">
                <MessageCircle size={20} aria-hidden="true" /> Continue on WhatsApp
            </button>
            <p className="text-sm text-body sm:col-span-2" role="status">
                {sentUrl ? (
                    <span className="font-semibold text-go">Press Send in WhatsApp to finish. <a className="underline" href={sentUrl} target="_blank" rel="noopener noreferrer">WhatsApp did not open?</a></span>
                ) : (
                    <>WhatsApp opens with your details filled in. Prefer to talk? <a className="font-semibold text-ink underline" href={`tel:${PHONE}`}>{PHONE_LABEL}</a></>
                )}
            </p>
        </form>
    );
};

export default QuoteForm;
