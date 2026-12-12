import React from 'react';

const PageHeader = ({ title, subtitle }) => (
    <div className="hero border-b-4 border-plate py-12 md:py-16">
        <div className="wrap rise">
            <h1 className="text-5xl text-white md:text-6xl">{title}</h1>
            {subtitle && <p className="mt-3 max-w-2xl text-xl text-[#c4cfe0]">{subtitle}</p>}
        </div>
    </div>
);

export default PageHeader;
