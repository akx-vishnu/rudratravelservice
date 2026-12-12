import { Bus, Moon, Map, FileText, ShieldCheck, Truck } from 'lucide-react';

export const PHONE = '+919994340262';
export const PHONE_LABEL = '+91 99943 40262';
export const EMAIL = 'rudratravelservice@gmail.com';
export const ADDRESS = '146 Shree Senthur Balaji Garden, Govinthanaicken Palayam, Idikarai, Coimbatore, Tamil Nadu 641110';
export const whatsapp = (text) => `https://wa.me/${PHONE.slice(1)}?text=${encodeURIComponent(text)}`;
export const WHATSAPP_HELLO = whatsapp('Hello! I am interested in corporate transport services.');

export const NAV = [
    ['Services', '/services'],
    ['Fleet', '/fleet'],
    ['Safety', '/safety'],
    ['Clients', '/clients'],
    ['About', '/about'],
    ['Contact', '/contact'],
];

export const SERVICES = [
    { tone: '#1565d8', icon: Bus, title: 'Employee Pickup & Drop', description: 'Door-to-door or point-to-point transport for your staff, so they reach work fresh and on time and get home safely.' },
    { tone: '#6d3fd1', icon: Moon, title: 'Night Shift Transport', description: 'Vehicles for night shifts with added security measures, including GPS tracking and check-in systems.' },
    { tone: '#0e7c6b', icon: FileText, title: 'Monthly Corporate Contracts', description: 'Monthly billing tailored to your headcount and shift timings, with room to scale up or down.' },
    { tone: '#c2410c', icon: Map, title: 'Route Planning', description: 'We map where your employees live and design routes that cut travel time and fuel cost.' },
    { tone: '#b4235a', icon: Truck, title: 'Backup Vehicle Support', description: 'Standby vehicles cover breakdowns and emergencies, so a shift is not left waiting.' },
    { tone: '#10233f', icon: ShieldCheck, title: 'Ad-hoc Requests', description: 'Client visits, team outings and airport transfers, booked when you need them.' },
];

export const VEHICLES = [
    { name: 'Sedan', models: 'Swift Dzire, Toyota Etios', capacity: '4 seats + driver', features: ['AC', 'Comfortable seating', 'Music system', 'GPS'], description: 'Executive travel, client pick-ups and small teams.' },
    { name: 'SUV', models: 'Toyota Innova, Crysta', capacity: '6 or 7 seats + driver', features: ['Dual AC', 'Spacious legroom', 'Luxury interiors', 'GPS'], description: 'Senior management, long distance and airport transfers.' },
    { name: 'Tempo Traveller', models: 'Force Traveller', capacity: '12, 14, 17, 20 or 26 seats', features: ['Pushback seats', 'Luggage space', 'LCD TV', 'GPS'], description: 'Regular employee pick-up and drop.' },
];
