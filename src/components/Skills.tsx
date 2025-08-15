import React from 'react';

const allSkills = [
  "Java", "Python", "React.js", "Angular.js", "Node.js", "Express.js", 
  "HTML5", "CSS3", "AWS", "Problem Solving", "Team Work", "Version Control"
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Skills & Expertise</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A comprehensive toolkit of modern technologies and frameworks to build exceptional digital experiences.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          {allSkills.map((skill, index) => (
            <span
              key={index}
              className="bg-gradient-to-r from-blue-100 to-teal-100 text-gray-800 px-6 py-3 rounded-full text-base font-semibold shadow-sm hover:from-blue-200 hover:to-teal-200 transition-colors duration-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;