import { motion } from 'framer-motion';
import { fadeIn, slideIn } from '../utils/motion';
import SectionTitle from '../components/SectionTitle';
import { Code2, Briefcase, GraduationCap, Award } from 'lucide-react';

const timelineData = [
  {
    year: "Present",
    title: "DevOps Engineer",
    description: "Experienced DevOps Engineer skilled in designing, deploying, and managing secure, scalable cloud architectures on AWS while optimizing CI/CD pipelines for faster and more reliable software delivery. Proven track record in automating deployments, improving system performance, and reducing release cycle times and production incidents.",
    icon: <Code2 className="w-6 h-6" />,
    tech: ["AWS Cloud Services", "CI/CD Pipeline Automation", "Configuration Management & Automation", "Cloud Architecture & Security", "Monitoring & Performance Optimization"]
  },
  {
    year: "2023",
    title: "DevOps Engineer ",
    description: "Managed end-to-end deployments across Dev, QA, Pre-Prod, and Prod environments, implementing SDLC processes and Agile methodologies to improve delivery accuracy and production stability. Skilled in CRQ management, runbook creation, stakeholder communication, and release tracking using Jira and GCP tools.",
    icon: <Briefcase className="w-6 h-6" />,
    tech: ["SDLC & Agile Methodology", "Deployment Management", "Change & Release Management", "Stakeholder Communication Tools", "Post-Deployment Validation & Monitoring"]
  },
  
];

const achievements = [
  {
    title: "Master of Science in  Technology Management",
    description: "Lindsey Wilson University"
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-gray-50 dark:from-dark-600 dark:to-dark-500">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="My Journey" 
          subtitle="A timeline of my professional evolution and key achievements in tech."
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Timeline Column */}
          <div className="lg:col-span-8">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500 to-secondary-500" />
              
              {/* Timeline Items */}
              {timelineData.map((item, index) => (
                <motion.div
                  key={item.year}
                  variants={fadeIn('right', index * 0.2)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.25 }}
                  className="relative pl-20 pb-12 group"
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-[29px] w-4 h-4 rounded-full bg-white dark:bg-dark-400 border-4 border-primary-500 group-hover:scale-150 transition-transform duration-300" />
                  
                  {/* Year Bubble */}
                  <div className="absolute left-0 w-16 h-8 flex items-center justify-center bg-primary-500 text-white rounded-full text-sm font-semibold">
                    {item.year}
                  </div>
                  
                  {/* Content Card */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-white dark:bg-dark-400 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-500">
                        {item.icon}
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">{item.title}</h3>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-300 mb-4">{item.description}</p>
                    
                    <div className="flex flex-wrap gap-2">
                      {item.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-sm rounded-full bg-gray-100 dark:bg-dark-300 text-gray-700 dark:text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Achievements Column */}
          <div className="lg:col-span-4 space-y-6">
            <motion.div
              variants={slideIn('left', 'spring', 0.2, 1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              className="sticky top-24"
            >
              <div className="bg-gradient-to-br from-primary-500/10 to-secondary-500/10 backdrop-blur-sm rounded-xl p-8">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6 flex items-center gap-3">
                  <Award className="text-primary-500" />
                  Education
                </h3>
                
                <div className="space-y-6">
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={achievement.title}
                      variants={fadeIn('left', index * 0.2)}
                      className="border-l-4 border-primary-500 pl-4"
                    >
                      <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                        {achievement.title}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-300">
                        {achievement.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
                
                <div className="mt-8">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center w-full px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors group"
                  >
                    Let's Connect
                    <svg
                      className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;