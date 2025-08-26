import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ExternalLink, Github, ArrowRight, Calendar, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { Project } from "@shared/schema";

export default function Portfolio() {
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  const { data: projects, isLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects/featured"],
  });

  if (isLoading) {
    return (
      <section id="portfolio" className="section-padding bg-slate-50 dark:bg-slate-900">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 gradient-text">Featured Projects</h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              A showcase of my recent work, from e-commerce platforms to data visualization tools
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="h-48 w-full" />
                <CardContent className="p-6">
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-full mb-4" />
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-6 w-20" />
                    <Skeleton className="h-6 w-18" />
                  </div>
                  <div className="flex space-x-4">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-16" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const displayedProjects = showAll ? projects : projects?.slice(0, 6);

  return (
    <section id="portfolio" className="section-padding bg-slate-50 dark:bg-slate-900">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 gradient-text">Portfolio - Web Development & Software Projects</h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Showcase of web development projects, mobile applications, e-commerce platforms, and custom solutions built for clients in Pakistan and globally
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedProjects?.map((project) => (
            <Card 
              key={project.id} 
              className="group overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white dark:bg-slate-800 cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ExternalLink className="w-4 h-4 text-primary" />
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{project.technologies.length - 3} more
                    </Badge>
                  )}
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-4">
                    {project.liveUrl && (
                      <a
                          aria-disabled
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-primary hover:text-primary/80 transition-colors text-sm font-medium flex items-center disabled"
                      >
                        <ExternalLink className="mr-1 h-4 w-4" />
                        Live Demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                          aria-disabled
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-slate-500 hover:text-slate-600 dark:text-slate-400 dark:hover:text-slate-300 transition-colors text-sm font-medium flex items-center disabled"
                      >
                        <Github className="mr-1 h-4 w-4" />
                        Code
                      </a>
                    )}
                  </div>
                  <Button variant="ghost" size="sm" className="text-xs">
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {projects && projects.length > 6 && (
          <div className="text-center mt-12">
            <Button
              onClick={() => setShowAll(!showAll)}
              size="lg"
              className="group"
            >
              <span>{showAll ? "Show Less" : "View All Projects"}</span>
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold gradient-text">
                  {selectedProject.title}
                </DialogTitle>
              </DialogHeader>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title}
                    className="w-full h-64 object-cover rounded-lg shadow-lg"
                  />
                  
                  <div className="mt-6 space-y-4">
                    <div>
                      <h4 className="font-semibold mb-3 flex items-center">
                        <Star className="w-4 h-4 mr-2 text-yellow-500" />
                        Key Features
                      </h4>
                      <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                        {selectedProject.title.includes("E-commerce") && (
                          <>
                            <li>• Secure payment processing with Stripe integration</li>
                            <li>• Real-time inventory management system</li>
                            <li>• Advanced admin dashboard with analytics</li>
                            <li>• Mobile-responsive design with PWA features</li>
                            <li>• SEO optimization and performance monitoring</li>
                          </>
                        )}
                        {selectedProject.title.includes("Analytics") && (
                          <>
                            <li>• Interactive charts and data visualizations</li>
                            <li>• Real-time data streaming and updates</li>
                            <li>• Customizable dashboard layouts</li>
                            <li>• Export functionality for reports</li>
                            <li>• Role-based access control</li>
                          </>
                        )}
                        {selectedProject.title.includes("FitTracker") && (
                          <>
                            <li>• Cross-platform mobile application</li>
                            <li>• AI-powered workout recommendations</li>
                            <li>• Social features and community challenges</li>
                            <li>• Wearable device integration</li>
                            <li>• Progress tracking and goal setting</li>
                          </>
                        )}
                        {selectedProject.title.includes("TaskFlow") && (
                          <>
                            <li>• Team collaboration and communication tools</li>
                            <li>• Advanced project planning and scheduling</li>
                            <li>• Time tracking and productivity analytics</li>
                            <li>• Integration with popular development tools</li>
                            <li>• Custom workflow automation</li>
                          </>
                        )}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">Project Overview</h4>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3 flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      Project Timeline
                    </h4>
                    <div className="text-sm text-slate-600 dark:text-slate-300 space-y-2">
                      <div className="flex justify-between">
                        <span>Planning & Design:</span>
                        <span>2 weeks</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Development:</span>
                        <span>8-12 weeks</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Testing & Deployment:</span>
                        <span>2 weeks</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                    <div className="flex space-x-4">
                      {selectedProject.liveUrl && (
                        <Button asChild className="flex-1">
                          <a 
                            href={selectedProject.liveUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="mr-2 h-4 w-4" />
                            View Live Site
                          </a>
                        </Button>
                      )}
                      {selectedProject.githubUrl && (
                        <Button variant="outline" asChild className="flex-1">
                          <a 
                            href={selectedProject.githubUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                          >
                            <Github className="mr-2 h-4 w-4" />
                            View Code
                          </a>
                        </Button>
                      )}
                    </div>
                    
                    <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        <strong>Interested in a similar project?</strong> Let's discuss your requirements and 
                        create something amazing together.
                      </p>
                      <Button 
                        variant="link" 
                        className="p-0 mt-2 h-auto"
                        onClick={() => {
                          setSelectedProject(null);
                          const element = document.querySelector('#contact');
                          if (element) {
                            element.scrollIntoView({ behavior: 'smooth' });
                          }
                        }}
                      >
                        Get in touch →
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
