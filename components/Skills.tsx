import React from 'react';
import Section from './Section';
import { skillsData, skillChartData } from '../constants/portfolioData';

const Skills: React.FC = () => {
    return (
        <Section
            id="skills"
            tag="Skills"
            title="Technical Expertise"
            subtitle="A blend of programming languages, tools, and core concepts"
        >
            <div className="grid lg:grid-cols-2 gap-12 items-start">
                <div className="grid sm:grid-cols-2 gap-6">
                    {skillsData.map((category, index) => (
                        <div key={index} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md border border-slate-200 dark:border-slate-700 h-full">
                            <div className="text-3xl mb-4">{category.icon}</div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">{category.title}</h3>
                            <ul className="space-y-2">
                                {category.skills.map((skill, i) => (
                                    <li key={i} className="text-slate-600 dark:text-slate-400">{skill}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Key Proficiencies</h3>
                    <div className="space-y-5">
                        {skillChartData.map((skill, index) => (
                            <div key={index}>
                                <div className="flex justify-between mb-1">
                                    <span className="text-base font-medium text-slate-700 dark:text-slate-300">{skill.skill}</span>
                                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{skill.level}%</span>
                                </div>
                                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
                                    <div 
                                        className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2.5 rounded-full transition-all duration-1000 ease-out" 
                                        style={{ width: `${skill.level}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default Skills;
