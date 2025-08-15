import React from 'react';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "Intern – Cyber Security (Web Technologies)",
      company: "Khrify Software Solutions",
      location: "On Site - Kakinada",
      duration: "1 Month Internship",
      description: [
        "Trained in Cyber Security with a focus on web technologies",
        "Gained practical knowledge of securing web applications",
        "Identified common vulnerabilities and implemented basic security measures",
        "Learned secure coding practices and security integration with full stack development"
      ],
      technologies: ["Cyber Security", "Web Security", "Secure Coding", "Vulnerability Assessment", "Web Technologies"]
    },
    {
      title: "FitIntel - Health Recommendation System",
      company: "Academic Project",
      location: "Circularam",
      duration: "3 Months",
      description: [
        "Contributed to development of a web-based personalized health recommendation system",
        "Built modules for user authentication, food recommendation, and exercise planning",
        "Implemented machine learning models (Random Forest, XGBoost, K-Nearest Neighbors)",
        "Focused on assisting individuals with chronic health conditions through tailored meal and fitness plans"
      ],
      technologies: ["Flask", "PostgreSQL", "HTML", "CSS", "JavaScript", "Machine Learning", "Python"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Work Experience</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A journey through various roles and responsibilities that have shaped my 
            expertise in web development and software engineering.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-teal-600 hidden md:block"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="relative md:pl-20">
                {/* Timeline dot */}
                <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full hidden md:block"></div>
                
                <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                        <Briefcase size={20} className="text-blue-600" />
                        {exp.title}
                      </h3>
                      <p className="text-lg font-semibold text-blue-600 mb-2">{exp.company}</p>
                    </div>
                    <div className="flex flex-col lg:items-end text-sm text-gray-500">
                      <div className="flex items-center gap-1 mb-1">
                        <Calendar size={16} />
                        {exp.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={16} />
                        {exp.location}
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {exp.description.map((item, itemIndex) => (
                      <li key={itemIndex} className="text-gray-600 flex items-start gap-2">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium hover:bg-blue-100 hover:text-blue-800 transition-colors duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;