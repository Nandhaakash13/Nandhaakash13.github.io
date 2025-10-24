
import React from 'react';
import Section from './Section';
import { achievementsData } from '../constants/portfolioData';

const Achievements: React.FC = () => {
    return (
        <Section
            id="achievements"
            tag="Achievements"
            title="Certifications & Recognition"
            subtitle="Continuous learning and growth"
        >
            <div className="grid md:grid-cols-2 gap-6">
                {achievementsData.map((achievement, index) => (
                    <div key={index} className="flex items-center gap-4 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                        <span className="text-3xl">{achievement.icon}</span>
                        <p className="text-slate-700 dark:text-slate-300">{achievement.text}</p>
                    </div>
                ))}
            </div>
        </Section>
    );
};

export default Achievements;
