import { useState } from "react";
import { Code, Server, Database, Cloud, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Skills() {
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);

  const skillCategories = [
    {
      title: "Web Development",
      icon: Code,
      color: "text-blue-500",
      bgColor: "bg-blue-100 dark:bg-blue-900",
      skills: ["React & Next.js", "Vue.js & Nuxt.js", "TypeScript", "Responsive Design"],
      additionalSkills: ["Angular", "JavaScript ES6+", "HTML5 & CSS3", "Tailwind CSS", "Bootstrap", "Sass & Less", "Webpack & Vite", "Progressive Web Apps", "SEO Optimization"]
    },
    {
      title: "Software Development",
      icon: Server,
      color: "text-emerald-500",
      bgColor: "bg-emerald-100 dark:bg-emerald-900",
      skills: ["Node.js & Express", "PHP & Laravel", "API Development", "Custom Desktop Solutions"],
      additionalSkills: ["Nest.js", "GraphQL & REST", "Microservices", "Serverless Functions", "WebSocket", "Authentication & JWT", "Custom Applications"]
    },
    {
      title: "Mobile Apps",
      icon: Database,
      color: "text-purple-500",
      bgColor: "bg-purple-100 dark:bg-purple-900",
      skills: ["React Native", "Flutter", "iOS Development", "Android Development"],
      additionalSkills: ["Cross-platform Apps", "Native Development", "App Store Publishing", "Push Notifications", "In-app Payments", "Offline Storage", "App Performance", "UI/UX Design"]
    },
    {
      title: "Custom Solutions",
      icon: Cloud,
      color: "text-orange-500",
      bgColor: "bg-orange-100 dark:bg-orange-900",
      skills: [ "Tailored Software Development", "System Integration", "Workflow Optimization", "Cross-Platform Compatibility" ],
      additionalSkills: [ "Custom Dashboards & Reporting", "API Development & Integration", "Scalable Architecture Design", "Cloud & On-Premise Deployment", "User Access Management", "Offline Functionality Support", "Multi-language & Regionalization", "Custom UI/UX Design", "Role-Based Permissions", "Modular Feature Expansion" ]
    }
  ];

  const toggleCategory = (categoryTitle: string) => {
    setExpandedCategories(prev => 
      prev.includes(categoryTitle) 
        ? prev.filter(title => title !== categoryTitle)
        : [...prev, categoryTitle]
    );
  };

  return (
    <section id="skills" className="section-padding bg-white dark:bg-slate-800">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 gradient-text">Technical Skills & Technologies</h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Expert in web development, mobile app development, software engineering, and custom solutions using modern technologies and frameworks for businesses in Pakistan and globally
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category) => {
            const IconComponent = category.icon;
            const isExpanded = expandedCategories.includes(category.title);
            const allSkills = isExpanded ? [...category.skills, ...category.additionalSkills] : category.skills;
            
            return (
              <div key={category.title} className="text-center group">
                <div className={`w-16 h-16 ${category.bgColor} rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className={`text-2xl ${category.color}`} />
                </div>
                <h3 className="text-lg font-semibold mb-4">{category.title}</h3>
                <div className="space-y-2">
                  {allSkills.map((skill, index) => (
                    <div 
                      key={skill} 
                      className={`bg-slate-50 dark:bg-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-600 transition-all duration-200 ${
                        index >= category.skills.length ? 'animate-slide-up' : ''
                      }`}
                    >
                      {skill}
                    </div>
                  ))}
                </div>
                
                {category.additionalSkills.length > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleCategory(category.title)}
                    className="mt-4 text-xs group-hover:text-primary transition-colors"
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp className="w-3 h-3 mr-1" />
                        Show Less
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-3 h-3 mr-1" />
                        View More ({category.additionalSkills.length})
                      </>
                    )}
                  </Button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
