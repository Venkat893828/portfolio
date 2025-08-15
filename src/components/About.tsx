import React from 'react';
import { Code, Lightbulb, Users, Zap } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Lightbulb className="w-8 h-8 text-green-600" />,
      title: "Problem Solver",
      description: "Turning complex challenges into elegant solutions with creative thinking."
    },
    {
      icon: <Users className="w-8 h-8 text-purple-600" />,
      title: "Team Collaborator",
      description: "Effective communication and collaboration to achieve common goals."
    },
    {
      icon: <Zap className="w-8 h-8 text-yellow-600" />,
      title: "Fast Learner",
      description: "Quickly adapting to new technologies and industry best practices."
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              About Me
            </h3>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                I am a third-year Information Technology student specializing in Full Stack Web Development, 
                with practical experience in designing and developing web applications. I have a strong 
                foundation in Java, HTML, CSS, and JavaScript, and I am currently learning advanced 
                technologies such as React for frontend development and Node.js with Express.js for 
                backend development.
              </p>
              <p>
                In addition to web technologies, I have completed an AWS Cloud Computing course, 
                which has helped me understand the fundamentals of cloud infrastructure and deployment. 
                I am actively seeking an internship opportunity where I can apply my technical skills 
                to real-world projects, collaborate with development teams, and continue to improve 
                through hands-on experience.
              </p>
              <p>
                My goal is to enhance my profile by building scalable and efficient web solutions 
                while staying updated with the latest advancements in web and cloud computing.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold">
                2+ Years Experience
              </div>
              <div className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold">
                1+ Project Completed
              </div>
              <div className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-semibold">
                Full Stack Developer
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              >
                <div className="mb-4">
                  {item.icon}
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {item.title}
                </h4>
                <p className="text-gray-600 text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;