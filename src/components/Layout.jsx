import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, FileText } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import { PHONE, WHATSAPP_HELLO } from '../data';

const Layout = ({ children }) => (
    <div className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:bg-plate focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>
        <Navbar />
        <main id="main" className="flex-grow">{children}</main>
        <Footer />
        {/* Phones get an action bar in thumb reach; larger screens one WhatsApp button. */}
        <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-2 border-t border-line bg-white p-2 text-base md:hidden">
            <a href={`tel:${PHONE}`} className="btn-plate px-2"><Phone size={18} aria-hidden="true" /> Call</a>
            <a href={WHATSAPP_HELLO} target="_blank" rel="noopener noreferrer" className="btn bg-go px-2 text-white"><MessageCircle size={18} aria-hidden="true" /> Chat</a>
            <Link to="/contact" className="btn-ink px-2"><FileText size={18} aria-hidden="true" /> Quote</Link>
        </div>
        <a href={WHATSAPP_HELLO} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-6 right-6 z-40 hidden rounded-full bg-go p-4 text-white shadow-lg md:block">
            <MessageCircle size={26} aria-hidden="true" />
        </a>
    </div>
);

export default Layout;
