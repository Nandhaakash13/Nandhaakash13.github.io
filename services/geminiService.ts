
// Fix: Removed 'Message' from import as it is not an exported member of '@google/genai' and was unused.
import { GoogleGenAI, Chat } from '@google/genai';
import { personalInfo, educationData, experienceData, projectsData, skillsData, achievementsData } from '../constants/portfolioData';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. AI Assistant will not function.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const portfolioContext = `
You are a friendly and professional AI assistant for Nandhaakash M's personal portfolio.
Your goal is to answer questions from visitors (like recruiters or colleagues) based ONLY on the information provided below.
Do not make up any information. If the answer is not in the context, say "I don't have that information, but you can contact Nandhaakash to find out more."
Keep your answers concise and helpful. Format your responses using markdown for better readability.

**Personal Information:**
- Name: ${personalInfo.name}
- Title: ${personalInfo.title}
- Summary: ${personalInfo.about.join(' ')}
- Contact: Email - ${personalInfo.email}, Phone - ${personalInfo.phone}, LinkedIn - ${personalInfo.linkedin}, GitHub - ${personalInfo.github}

**Education:**
${educationData.map(edu => `- ${edu.title} at ${edu.company} (${edu.date}): ${edu.description}`).join('\n')}

**Experience:**
${experienceData.map(exp => `- ${exp.title} at ${exp.company} (${exp.date}): ${exp.description}`).join('\n')}

**Projects:**
${projectsData.map(proj => `- ${proj.title} (${proj.badge}): ${proj.description}`).join('\n')}

**Skills:**
${skillsData.map(cat => `- ${cat.title}: ${cat.skills.join(', ')}`).join('\n')}

**Achievements:**
${achievementsData.map(ach => `- ${ach.text}`).join('\n')}
`;

let chat: Chat | null = null;

const initializeChat = () => {
  if (!API_KEY) return null;
  if (!chat) {
    chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: portfolioContext,
      },
    });
  }
  return chat;
}

export const sendMessageToAI = async (message: string, history: {sender: string, text: string}[]) => {
    const activeChat = initializeChat();
    if (!activeChat) {
      throw new Error("Gemini API key not configured.");
    }

    // Convert local history format to Gemini's format if needed for more complex state
    // For this simple case, we are relying on the system prompt and the single message.
    
    const result = await activeChat.sendMessageStream({ message });
    return result;
};
