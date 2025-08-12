import { type User, type InsertUser, type Project, type InsertProject, type Testimonial, type InsertTestimonial, type Contact, type InsertContact, type ChatMessage, type InsertChatMessage } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getProjects(): Promise<Project[]>;
  getFeaturedProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  
  getTestimonials(): Promise<Testimonial[]>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  
  createContact(contact: InsertContact): Promise<Contact>;
  getContacts(): Promise<Contact[]>;
  
  createChatMessage(chatMessage: InsertChatMessage): Promise<ChatMessage>;
  getChatHistory(sessionId: string): Promise<ChatMessage[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private projects: Map<string, Project>;
  private testimonials: Map<string, Testimonial>;
  private contacts: Map<string, Contact>;
  private chatMessages: Map<string, ChatMessage>;

  constructor() {
    this.users = new Map();
    this.projects = new Map();
    this.testimonials = new Map();
    this.contacts = new Map();
    this.chatMessages = new Map();
    
    // Initialize with sample data
    this.initializeData();
  }

  private initializeData() {
    // Sample projects
    const sampleProjects: Project[] = [
      {
        id: "1",
        title: "ShopSmart E-commerce Platform",
        description: "Complete e-commerce solution with payment processing, inventory management, and business analytics. Custom-built for retail businesses in Pakistan.",
        image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        technologies: ["React", "Node.js", "MongoDB"],
        liveUrl: "https://shopsmart-demo.com",
        githubUrl: "https://github.com/alexjohnson/shopsmart",
        featured: 1,
        createdAt: new Date(),
      },
      {
        id: "2",
        title: "Business Analytics Dashboard",
        description: "Real-time data visualization platform with interactive charts, customizable reports, and business intelligence for data-driven decisions.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        technologies: ["Vue.js", "D3.js", "Firebase"],
        liveUrl: "https://analytics-dashboard-demo.com",
        githubUrl: "https://github.com/alexjohnson/analytics-dashboard",
        featured: 1,
        createdAt: new Date(),
      },
      {
        id: "3",
        title: "FitTracker Mobile App",
        description: "Cross-platform fitness tracking mobile application with social features, AI-powered recommendations, and health monitoring for iOS and Android.",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        technologies: ["React Native", "Express", "PostgreSQL"],
        liveUrl: "https://fittracker-app.com",
        githubUrl: "https://github.com/alexjohnson/fittracker",
        featured: 1,
        createdAt: new Date(),
      },
      {
        id: "4",
        title: "POS Management System",
        description: "Complete point-of-sale software solution with inventory management, sales reporting, and customer management for retail businesses.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        technologies: ["React", "Node.js", "PostgreSQL", "Payment Gateway"],
        liveUrl: "https://pos-system-demo.com",
        githubUrl: "https://github.com/zunnuran/pos-system",
        featured: 1,
        createdAt: new Date(),
      },
    ];

    sampleProjects.forEach(project => {
      this.projects.set(project.id, project);
    });

    // Sample testimonials
    const sampleTestimonials: Testimonial[] = [
      {
        id: "1",
        name: "Sarah Chen",
        position: "CEO",
        company: "TechStartup Inc.",
        content: "Alex delivered an exceptional e-commerce platform that exceeded our expectations. The attention to detail and technical expertise were outstanding.",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
        rating: 5,
        createdAt: new Date(),
      },
      {
        id: "2",
        name: "Michelle Rodriguez",
        position: "CTO",
        company: "DataFlow Solutions",
        content: "Working with Alex was a game-changer for our business. The analytics dashboard he built has transformed how we make data-driven decisions.",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b332752f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
        rating: 5,
        createdAt: new Date(),
      },
      {
        id: "3",
        name: "David Kim",
        position: "Founder",
        company: "HealthTech Pro",
        content: "Alex's expertise in mobile development helped us launch our app ahead of schedule. His communication and project management skills are top-notch.",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
        rating: 5,
        createdAt: new Date(),
      },
    ];

    sampleTestimonials.forEach(testimonial => {
      this.testimonials.set(testimonial.id, testimonial);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getProjects(): Promise<Project[]> {
    return Array.from(this.projects.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getFeaturedProjects(): Promise<Project[]> {
    return Array.from(this.projects.values())
      .filter(project => project.featured === 1)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = randomUUID();
    const project: Project = { 
      ...insertProject, 
      id, 
      liveUrl: insertProject.liveUrl || null,
      githubUrl: insertProject.githubUrl || null,
      featured: insertProject.featured || 0,
      createdAt: new Date() 
    };
    this.projects.set(id, project);
    return project;
  }

  async getTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async createTestimonial(insertTestimonial: InsertTestimonial): Promise<Testimonial> {
    const id = randomUUID();
    const testimonial: Testimonial = { 
      ...insertTestimonial, 
      id, 
      rating: insertTestimonial.rating || 5,
      createdAt: new Date() 
    };
    this.testimonials.set(id, testimonial);
    return testimonial;
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = { 
      ...insertContact, 
      id, 
      status: "new", 
      createdAt: new Date() 
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async getContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async createChatMessage(insertChatMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const chatMessage: ChatMessage = { 
      ...insertChatMessage, 
      id, 
      createdAt: new Date() 
    };
    this.chatMessages.set(id, chatMessage);
    return chatMessage;
  }

  async getChatHistory(sessionId: string): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values())
      .filter(message => message.sessionId === sessionId)
      .sort((a, b) => new Date(a.createdAt!).getTime() - new Date(b.createdAt!).getTime());
  }
}

export const storage = new MemStorage();
