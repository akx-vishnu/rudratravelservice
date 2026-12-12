import React from 'react';
import { Link } from 'react-router-dom';
import { NAV, PHONE, PHONE_LABEL, EMAIL, ADDRESS } from '../data';

const Footer = () => (
    <footer className="bg-ink pb-28 pt-12 text-[#c4cfe0] md:pb-10">
        <div className="wrap grid gap-8 md:grid-cols-[1.4fr_1fr_1.4fr]">
            <div>
                <p className="font-display text-3xl font-bold text-white">Rudra Travel Service</p>
                <p className="mt-2 max-w-xs">Corporate employee transport in Coimbatore since 2014.</p>
                <p className="plate mt-4">MSME registered</p>
            </div>
            <nav aria-label="Footer" className="grid grid-cols-2 content-start gap-2">
                {NAV.map(([name, path]) => <Link key={path} to={path} className="hover:text-white">{name}</Link>)}
            </nav>
            <address className="space-y-2 not-italic">
                <p>{ADDRESS}</p>
                <p><a className="font-semibold text-white underline" href={`tel:${PHONE}`}>{PHONE_LABEL}</a></p>
                <p><a className="break-all underline hover:text-white" href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            </address>
        </div>
        <p className="wrap mt-10 text-sm">© {new Date().getFullYear()} Rudra Travel Service. All rights reserved.</p>
    </footer>
);

export default Footer;
