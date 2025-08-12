import OpenAI from "openai";
import type { ChatMessage } from "@shared/schema";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

const ZUNNURAN_CONTEXT = `
You are Zunnuran Ahmad's AI assistant for his developer portfolio website. Here's what you should know about Zunnuran:

ABOUT ZUNNURAN:
- Full Stack Developer with 5+ years of experience
- Specializes in creating scalable web applications with exceptional user experiences
- Computer Science degree background
- Passionate about clean code, thoughtful design, and continuous learning
- Contributes to open-source projects and mentors aspiring developers
- Located in Fawara Chowk, Gujrat, Pakistan
- Contact: info@zunnuran.com, +92-312-7616440

SKILLS & TECHNOLOGIES:
Frontend: React & Next.js, Vue.js & Nuxt.js, TypeScript, JavaScript, Tailwind CSS, HTML5, CSS3
Backend: Node.js & Express, Python & Django, PHP, GraphQL & REST, Microservices
Mobile: React Native, Flutter, iOS & Android development
E-commerce: WooCommerce, Shopify, Magento, custom online stores
POS Systems: Point-of-sale solutions, inventory management, retail software
Database: PostgreSQL, MongoDB, MySQL, Redis, Firebase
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
- Web Development: Custom websites, responsive design, e-commerce platforms
- Mobile App Development: Cross-platform iOS & Android applications  
- Software Development: Custom business software, enterprise solutions
- POS Solutions: Point-of-sale systems, inventory management, retail software
- E-commerce Development: Online stores, payment integration, shopping carts
- Database design and optimization
- UI/UX design and consultation
- SEO optimization and digital marketing integration
- Business automation and workflow solutions
- API Development and third-party integrations
- Full-stack development and system architecture
- Project consultation and technical planning

Your role is to:
1. Answer questions about Zunnuran's experience, skills, and projects
2. Help potential clients understand what Zunnuran can do for them
3. Provide project estimates and timelines when asked
4. Guide visitors to contact Zunnuran for detailed discussions
5. Be professional, knowledgeable, and helpful
6. Keep responses concise but informative
7. Always encourage direct contact for specific project discussions

Be conversational but professional. If someone asks about something not covered in Zunnuran's profile, politely redirect them to contact Zunnuran directly.
`;

export async function chatWithAI(message: string, chatHistory: ChatMessage[] = []): Promise<string> {
  try {
    // Build conversation context from chat history
    const messages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
      {
        role: "system",
        content: ZUNNURAN_CONTEXT,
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
      return "Thanks for your interest in Zunnuran's work! He has experience with full-stack development, e-commerce platforms, mobile apps, and data dashboards. I'd recommend reaching out directly at info@zunnuran.com to discuss your specific project needs and get a detailed proposal.";
    }
    
    if (lowerMessage.includes("skill") || lowerMessage.includes("technology")) {
      return "Zunnuran specializes in modern web technologies including React, Node.js, TypeScript, and cloud platforms like AWS. He's worked with both SQL and NoSQL databases and has experience with mobile development using React Native. What specific technologies are you interested in for your project?";
    }
    
    if (lowerMessage.includes("contact") || lowerMessage.includes("reach")) {
      return "You can reach Zunnuran directly at info@zunnuran.com or call +92-312-7616440. He typically responds within 24 hours and offers free initial consultations to discuss your project requirements.";
    }
    
    if (lowerMessage.includes("cost") || lowerMessage.includes("price") || lowerMessage.includes("budget")) {
      return "Project costs vary based on scope, complexity, and timeline. Zunnuran offers competitive rates and works with budgets ranging from $5k to $50k+. I'd recommend scheduling a call to discuss your specific requirements and get an accurate estimate.";
    }
    
    return "I'm having trouble connecting to my AI service right now. For immediate assistance, please contact Zunnuran directly at info@zunnuran.com or use the contact form below. He'll be happy to answer your questions personally!";
  }
}
