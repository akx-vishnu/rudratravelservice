import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { NAV, PHONE, PHONE_LABEL } from '../data';

const linkClass = ({ isActive }) =>
    `block border-b-[3px] py-3 font-semibold lg:py-1 ${isActive ? 'border-plate text-ink' : 'border-transparent text-body hover:text-ink'}`;

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const { pathname } = useLocation();

    useEffect(() => setOpen(false), [pathname]);
    useEffect(() => {
        const onKey = (e) => e.key === 'Escape' && setOpen(false);
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    return (
        <header className="sticky top-0 z-40 border-b border-line bg-white">
            <div className="wrap flex h-[72px] items-center justify-between gap-4">
                <Link to="/" className="flex items-center gap-3">
                    <img src="/favicon.svg" alt="" width="40" height="40" />
                    <span className="font-display text-2xl font-bold leading-none text-ink">Rudra<span className="block text-sm font-semibold text-body">Travel Service</span></span>
                </Link>
                <nav aria-label="Main" className="hidden gap-7 lg:flex">
                    {NAV.map(([name, path]) => <NavLink key={path} to={path} className={linkClass}>{name}</NavLink>)}
                </nav>
                <div className="flex items-center gap-2">
                    <a href={`tel:${PHONE}`} className="btn-plate hidden tabular-nums sm:inline-flex">
                        <Phone size={18} aria-hidden="true" /> {PHONE_LABEL}
                    </a>
                    <button type="button" onClick={() => setOpen(!open)} className="btn px-3 text-ink lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
                        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                    </button>
                </div>
            </div>
            {open && (
                <nav id="mobile-menu" aria-label="Main" className="wrap border-t border-line pb-3 lg:hidden">
                    {NAV.map(([name, path]) => <NavLink key={path} to={path} className={linkClass}>{name}</NavLink>)}
                </nav>
            )}
        </header>
    );
};

export default Navbar;
