export default function About() {
  return (
    <section id="about" className="section-padding bg-white dark:bg-slate-800">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 gradient-text">About Me</h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Passionate about creating innovative solutions that bridge the gap between design and functionality
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Modern developer workspace" 
              className="rounded-xl shadow-lg w-full object-cover"
            />
          </div>

          <div className="space-y-6">
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              With over 5 years of experience in full-stack development, I specialize in creating scalable web applications 
              that deliver exceptional user experiences. My journey began with a Computer Science degree, but my real education 
              came from building real-world solutions for clients across various industries.
            </p>
            
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              I believe in the power of clean code, thoughtful design, and continuous learning. When I'm not coding, 
              you'll find me exploring new technologies, contributing to open-source projects, or mentoring aspiring developers.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="text-center p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
                <div className="text-2xl font-bold text-primary mb-2">50+</div>
                <div className="text-sm text-slate-600 dark:text-slate-300">Projects Completed</div>
              </div>
              <div className="text-center p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
                <div className="text-2xl font-bold text-emerald-500 mb-2">30+</div>
                <div className="text-sm text-slate-600 dark:text-slate-300">Happy Clients</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
