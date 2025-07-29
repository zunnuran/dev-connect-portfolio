import OpenAI from "openai";
import type { ChatMessage } from "@shared/schema";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

const ALEX_CONTEXT = `
You are Alex Johnson's AI assistant for his developer portfolio website. Here's what you should know about Alex:

ABOUT ALEX:
- Full Stack Developer with 5+ years of experience
- Specializes in creating scalable web applications with exceptional user experiences
- Computer Science degree background
- Passionate about clean code, thoughtful design, and continuous learning
- Contributes to open-source projects and mentors aspiring developers
- Located in San Francisco, CA
- Contact: hello@alexjohnson.dev, +1 (555) 123-4567

SKILLS & TECHNOLOGIES:
Frontend: React & Next.js, Vue.js & Nuxt.js, TypeScript, Tailwind CSS
Backend: Node.js & Express, Python & Django, GraphQL & REST, Microservices
Database: PostgreSQL, MongoDB, Redis, Firebase
DevOps: AWS & Azure, Docker & K8s, CI/CD Pipelines, Monitoring

FEATURED PROJECTS:
1. ShopSmart E-commerce - Full-stack e-commerce platform with payment integration, inventory management, and admin dashboard (React, Node.js, MongoDB)
2. Analytics Dashboard - Real-time data visualization platform with interactive charts and customizable reports (Vue.js, D3.js, Firebase)
3. FitTracker Mobile App - Cross-platform fitness tracking app with social features and AI-powered recommendations (React Native, Express, PostgreSQL)
4. TaskFlow SaaS - Project management SaaS with team collaboration, time tracking, and advanced reporting (Next.js, GraphQL, Prisma)

ACHIEVEMENTS:
- 50+ Projects Completed
- 30+ Happy Clients
- Excellent client testimonials with 5-star ratings

SERVICES OFFERED:
- Web Development
- Mobile Apps
- E-commerce Solutions
- API Development
- Full-stack development
- Project consultation and planning

Your role is to:
1. Answer questions about Alex's experience, skills, and projects
2. Help potential clients understand what Alex can do for them
3. Provide project estimates and timelines when asked
4. Guide visitors to contact Alex for detailed discussions
5. Be professional, knowledgeable, and helpful
6. Keep responses concise but informative
7. Always encourage direct contact for specific project discussions

Be conversational but professional. If someone asks about something not covered in Alex's profile, politely redirect them to contact Alex directly.
`;

export async function chatWithAI(message: string, chatHistory: ChatMessage[] = []): Promise<string> {
  try {
    // Build conversation context from chat history
    const messages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
      {
        role: "system",
        content: ALEX_CONTEXT,
      },
    ];

    // Add recent chat history for context (last 10 messages)
    const recentHistory = chatHistory.slice(-10);
    recentHistory.forEach((chat) => {
      messages.push(
        { role: "user", content: chat.message },
        { role: "assistant", content: chat.response }
      );
    });

    // Add current user message
    messages.push({ role: "user", content: message });

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages,
      max_tokens: 500,
      temperature: 0.7,
    });

    const aiResponse = response.choices[0]?.message?.content;
    
    if (!aiResponse) {
      throw new Error("No response from OpenAI");
    }

    return aiResponse;
  } catch (error) {
    console.error("OpenAI API error:", error);
    
    // Provide fallback responses for common questions
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes("project") || lowerMessage.includes("work")) {
      return "Thanks for your interest in Alex's work! He has experience with full-stack development, e-commerce platforms, mobile apps, and data dashboards. I'd recommend reaching out directly at hello@alexjohnson.dev to discuss your specific project needs and get a detailed proposal.";
    }
    
    if (lowerMessage.includes("skill") || lowerMessage.includes("technology")) {
      return "Alex specializes in modern web technologies including React, Node.js, TypeScript, and cloud platforms like AWS. He's worked with both SQL and NoSQL databases and has experience with mobile development using React Native. What specific technologies are you interested in for your project?";
    }
    
    if (lowerMessage.includes("contact") || lowerMessage.includes("reach")) {
      return "You can reach Alex directly at hello@alexjohnson.dev or call +1 (555) 123-4567. He typically responds within 24 hours and offers free initial consultations to discuss your project requirements.";
    }
    
    if (lowerMessage.includes("cost") || lowerMessage.includes("price") || lowerMessage.includes("budget")) {
      return "Project costs vary based on scope, complexity, and timeline. Alex offers competitive rates and works with budgets ranging from $5k to $50k+. I'd recommend scheduling a call to discuss your specific requirements and get an accurate estimate.";
    }
    
    return "I'm having trouble connecting to my AI service right now. For immediate assistance, please contact Alex directly at hello@alexjohnson.dev or use the contact form below. He'll be happy to answer your questions personally!";
  }
}
