import { Code, Server, Database, Cloud } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      icon: Code,
      color: "text-blue-500",
      bgColor: "bg-blue-100 dark:bg-blue-900",
      skills: ["React & Next.js", "Vue.js & Nuxt.js", "TypeScript", "Tailwind CSS"]
    },
    {
      title: "Backend",
      icon: Server,
      color: "text-emerald-500",
      bgColor: "bg-emerald-100 dark:bg-emerald-900",
      skills: ["Node.js & Express", "Python & Django", "GraphQL & REST", "Microservices"]
    },
    {
      title: "Database",
      icon: Database,
      color: "text-purple-500",
      bgColor: "bg-purple-100 dark:bg-purple-900",
      skills: ["PostgreSQL", "MongoDB", "Redis", "Firebase"]
    },
    {
      title: "DevOps",
      icon: Cloud,
      color: "text-orange-500",
      bgColor: "bg-orange-100 dark:bg-orange-900",
      skills: ["AWS & Azure", "Docker & K8s", "CI/CD Pipelines", "Monitoring"]
    }
  ];

  return (
    <section id="skills" className="section-padding bg-white dark:bg-slate-800">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 gradient-text">Skills & Technologies</h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Proficient in modern web technologies and frameworks
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category) => {
            const IconComponent = category.icon;
            return (
              <div key={category.title} className="text-center group">
                <div className={`w-16 h-16 ${category.bgColor} rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className={`text-2xl ${category.color}`} />
                </div>
                <h3 className="text-lg font-semibold mb-4">{category.title}</h3>
                <div className="space-y-2">
                  {category.skills.map((skill) => (
                    <div 
                      key={skill} 
                      className="bg-slate-50 dark:bg-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors duration-200"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
