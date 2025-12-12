import React from 'react';
import { CompanyHero, StatsSection, ValuesGrid, TeamGrid, OfficeLocations } from '../components/CompanySections';

const CompanyPage = () => {
    return (
        <div className="min-h-screen">
            <CompanyHero />
            <StatsSection />
            <ValuesGrid />
            <TeamGrid />
            <OfficeLocations />
        </div>
    );
};

export default CompanyPage;
