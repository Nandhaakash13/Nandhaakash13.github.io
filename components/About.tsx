
import React from 'react';
import Section from './Section';
import { personalInfo } from '../constants/portfolioData';

const About: React.FC = () => {
    return (
        <Section
            id="about"
            tag="About Me"
            title="Who I Am"
            subtitle="Passionate about turning data into insights"
        >
            <div className="max-w-3xl mx-auto">
                <div className="bg-white dark:bg-slate-800 p-8 sm:p-12 rounded-3xl shadow-lg shadow-slate-200/50 dark:shadow-slate-900/50 border border-slate-200 dark:border-slate-700">
                    <div className="space-y-6">
                        {personalInfo.about.map((paragraph, index) => (
                            <p key={index} className="text-xl text-center text-slate-600 dark:text-slate-300 leading-relaxed">
                                {paragraph}
                            </p>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default About;
