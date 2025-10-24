
import { TimelineItem, Project, SkillCategory, Achievement, SkillData } from '../types';

export const SECTIONS = [
    { id: 'hero', name: 'Home' },
    { id: 'about', name: 'About' },
    { id: 'education', name: 'Education' },
    { id: 'experience', name: 'Experience' },
    { id: 'projects', name: 'Projects' },
    { id: 'skills', name: 'Skills' },
    { id: 'achievements', name: 'Achievements' },
];

export const personalInfo = {
    name: "Nandhaakash M",
    title: "AI & Data Science Enthusiast",
    email: "nandhaakash13@gmail.com",
    phone: "+91 9514176311",
    linkedin: "https://www.linkedin.com/in/nandha13/",
    github: "https://github.com/Nandhaakash13",
    typingSubtitles: [
        'Machine Learning Developer 🤖',
        'Data Science Enthusiast 📊',
        'AI Solutions Builder 💡',
        'Python Developer 🐍'
    ],
    about: [
        "Driven by curiosity and a passion for innovation, I strive to transform raw data into intelligent and actionable insights. My motivation lies in building scalable, AI-powered solutions that create measurable impact across industries.",
        "With a strong foundation in Artificial Intelligence, Machine Learning, and Data Analytics, I continuously explore new technologies that enhance automation, efficiency, and decision-making. I believe that learning never stops — every project is an opportunity to challenge limits and apply creativity through data-driven problem-solving.",
        "My focus is on delivering solutions that merge technical precision with business value, leveraging tools such as Python, SQL, TensorFlow, Power BI, and Hadoop. I aim to contribute to a collaborative environment where innovation, integrity, and continuous improvement drive progress."
    ]
};

export const educationData: TimelineItem[] = [
    {
        date: '2022 - 2026',
        title: 'B.Tech in Artificial Intelligence and Data Science',
        company: 'Er. Perumal Manimekalai College of Engineering, Hosur',
        description: 'Coursework: Data Structures, Machine Learning, Cloud Computing, and Big Data. Gained practical experience through academic projects and internships.'
    },
    {
        date: '2020 - 2022',
        title: 'Higher Secondary Certificate (HSC)',
        company: 'Government Higher Secondary School, Zuzuvadi, Hosur',
        description: 'Studied core subjects including Mathematics and Biology under the Tamil Nadu State Board curriculum. Built a strong foundation in analytical thinking and scientific reasoning.'
    }
];

export const experienceData: TimelineItem[] = [
    {
        date: 'Jun 2025 - Jun 2025',
        title: 'Machine Learning Intern',
        company: 'TAKE IT SMART (OPC) Pvt. Ltd, Bangalore',
        description: 'Built and deployed machine learning models using Scikit-learn with advanced data preprocessing techniques, solving real-world problems with improved prediction accuracy.'
    },
    {
        date: 'Jul 2025 - Jul 2025',
        title: 'Data Science & Analytics Intern',
        company: 'Zidio Development, Bangalore',
        description: 'Gained hands-on experience in real-world AI-driven projects and data analytics.'
    },
    {
        date: 'Internship',
        title: 'IT and Functional Department Intern',
        company: 'Dynaspede Integrated Systems Pvt. Ltd., Hosur',
        description: 'Completed two short-term internships in the IT and Functional departments, gaining hands-on experience in technical operations and enterprise systems.'
    }
];

export const projectsData: Project[] = [
    { icon: '📊', title: 'Airbnb Booking Analysis', description: 'Performed data cleaning, EDA, and predictive modeling on 49K listings to uncover pricing, host activity, and regional trends.', badge: 'Data Analytics', url: 'https://github.com/Nandhaakash13/ML-project/tree/3fb61194b0c4ac985c3f8e3210dbcafcf16e9057/AIRBNB%20BOOKING%20ANALYSIS' },
    { icon: '💳', title: 'Credit Card Fraud Detection', description: 'Developed machine learning models to identify fraudulent credit card transactions using advanced classification algorithms and anomaly detection techniques.', badge: 'Data Science', url: 'https://github.com/Nandhaakash13/ML-project/tree/3fb61194b0c4ac985c3f8e3210dbcafcf16e9057/Credit_Card_Fraud' },
    { icon: '👥', title: 'Customer Segmentation', description: 'Applied clustering algorithms to segment customers based on purchasing behavior, enabling targeted marketing strategies and personalized recommendations.', badge: 'Analytics', url: 'https://github.com/Nandhaakash13/ML-project/tree/3fb61194b0c4ac985c3f8e3210dbcafcf16e9057/Customer_Segmentation' },
    { icon: '🎬', title: 'Netflix Movies & TV Shows Clustering', description: 'Comprehensive analysis and clustering of Netflix content to understand viewing patterns, genre trends, and content distribution across regions.', badge: 'EDA', url: 'https://github.com/Nandhaakash13/ML-project/tree/3fb61194b0c4ac985c3f8e3210dbcafcf16e9057/NETFLIX%20MOVIES%20AND%20TV%20SHOWS%20CLUSTERING' },
    { icon: '🏪', title: 'Rossman Sales Prediction', description: 'Built predictive models to forecast daily sales for Rossman stores using time series analysis and regression techniques for better inventory management.', badge: 'Forecasting', url: 'https://github.com/Nandhaakash13/ML-project/tree/3fb61194b0c4ac985c3f8e3210dbcafcf16e9057/ROSSMAN%20SALES%20PREDICTION' },
    { icon: '📈', title: 'Time Series Stock Market Forecasting', description: 'Implemented ARIMA, SARIMA, Prophet, and LSTM models on historical stock data to analyze trends, seasonality, and predict future prices.', badge: 'Machine Learning', url: 'https://github.com/Nandhaakash13/LSTM_Stock-_market_prediction/tree/b2e967741fa972fd27211ab6d3032693eae6633d/LSTM-STOCK-PREDICTOR-main' },
    { icon: '😷', title: 'Face Mask Detection', description: 'Built and trained a CNN model using TensorFlow/Keras to classify face mask compliance from images, improving safety through real-time detection.', badge: 'Deep Learning', url: 'https://github.com/Nandhaakash13/LSTM_Stock-_market_prediction/blob/b2e967741fa972fd27211ab6d3032693eae6633d/face_Mask_Detection_using_CNN.ipynb' },
    { icon: '🚗', title: 'UHG Insurance Cross-Sell Prediction', description: 'Developed classification models to predict customer interest in vehicle insurance cross-selling, optimizing marketing campaigns and resource allocation.', badge: 'Predictive Analytics', url: 'https://github.com/Nandhaakash13/ML-project/tree/3fb61194b0c4ac985c3f8e3210dbcafcf16e9057/UHG%20INSURANCE%20CROSS%20SELL%20PREDICTION' },
    { icon: '📱', title: 'Facebook Live Sellers K-Means Clustering', description: 'Applied K-Means clustering on Facebook Live seller data to identify patterns in engagement, reach, and sales performance metrics.', badge: 'Clustering', url: 'https://github.com/Nandhaakash13/ML-project/tree/3fb61194b0c4ac985c3f8e3210dbcafcf16e9057/Facebook_Live_Sellers_KMeans' },
    { icon: '🛒', title: 'E-Commerce Data Analysis', description: 'Analyzed e-commerce transaction data to extract insights on customer behavior, product performance, and revenue optimization opportunities.', badge: 'Business Analytics', url: 'https://github.com/Nandhaakash13/ML-project' }
];

export const skillsData: SkillCategory[] = [
    { icon: '💻', title: 'Programming', skills: ['Python', 'SQL'] },
    { icon: '🛠️', title: 'Tools & Platforms', skills: ['Power BI', 'Excel', 'Weka', 'Scikit-learn', 'TensorFlow'] },
    { icon: '🧠', title: 'Core Concepts', skills: ['Data Science', 'Machine Learning', 'Data Analytics'] },
    { icon: '🤝', title: 'Soft Skills', skills: ['Communication', 'Leadership', 'Time Management', 'Teamwork'] }
];

export const skillChartData: SkillData[] = [
    { skill: 'Python', level: 95 },
    { skill: 'Machine Learning', level: 90 },
    { skill: 'Data Analytics', level: 85 },
    { skill: 'SQL', level: 80 },
    { skill: 'Deep Learning', level: 75 },
    { skill: 'Power BI', level: 88 },
];

export const achievementsData: Achievement[] = [
    { icon: '🏆', text: 'NPTEL Certification – Data Analytics with Python' },
    { icon: '🏆', text: 'Udemy Certification – Python Developer' },
    { icon: '🏆', text: 'Android App Development – Certified by National Small Industries Corporation (NSIC)' },
    { icon: '🏆', text: 'Generative AI Certification – Issued by Amazon Web Services (AWS)' },
    { icon: '🏆', text: 'Participated in Microsoft Global AI Tour – Season of Agents workshop' },
    { icon: '🏆', text: 'Competed in Make Vision AI – Software and Development Hackathon' }
];