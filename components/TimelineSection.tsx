import React from 'react';
import Section from './Section';
import { TimelineItem as TimelineItemType } from '../types';

interface TimelineSectionProps {
    id: string;
    tag: string;
    title: string;
    subtitle: string;
    data: TimelineItemType[];
}

const TimelineItem: React.FC<{ item: TimelineItemType; index: number }> = ({ item, index }) => {
    const isEven = index % 2 === 0;

    return (
        <div className={`mb-8 flex justify-between w-full items-center ${!isEven ? 'md:flex-row-reverse' : ''}`}>
            {/* Desktop spacer */}
            <div className="hidden md:block w-5/12"></div>
            
            {/* Dot attached to the line */}
            <div className="z-10 absolute left-4 md:left-1/2 transform -translate-x-1/2">
                <div className="bg-indigo-500 shadow-xl w-8 h-8 rounded-full"></div>
            </div>

            {/* Content */}
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full md:w-5/12 p-6 ml-10 md:ml-0">
                <span className="inline-block mb-3 px-3 py-1 text-xs font-semibold text-indigo-500 bg-indigo-100 dark:bg-indigo-900/50 dark:text-indigo-300 rounded-full">{item.date}</span>
                <h3 className="mb-2 font-bold text-slate-800 dark:text-white text-xl">{item.title}</h3>
                <p className="text-sm font-semibold leading-snug tracking-wide text-indigo-600 dark:text-indigo-400 mb-3">{item.company}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">{item.description}</p>
            </div>
        </div>
    );
};

const TimelineSection: React.FC<TimelineSectionProps> = ({ id, tag, title, subtitle, data }) => {
    return (
        <Section id={id} tag={tag} title={title} subtitle={subtitle}>
            <div className="relative wrap overflow-hidden p-4 md:p-0">
                <div className="absolute border-2 border-slate-300 dark:border-slate-700 h-full left-4 md:left-1/2"></div>
                
                {data.map((item, index) => (
                    <TimelineItem key={index} item={item} index={index} />
                 ))}
            </div>
        </Section>
    );
};

export default TimelineSection;