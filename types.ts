
export interface TimelineItem {
    date: string;
    title: string;
    company: string;
    description: string;
}

export interface Project {
    icon: string;
    title: string;
    description: string;
    badge: string;
    url: string;
}

export interface SkillCategory {
    icon: string;
    title: string;
    skills: string[];
}

export interface Achievement {
    icon: string;
    text: string;
}

export interface SkillData {
    skill: string;
    level: number;
}