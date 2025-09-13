import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Filter, Code, Globe, Smartphone, Database, Brain, Users, Camera, Star, TrendingUp, Zap, Award } from 'lucide-react';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', name: 'All Projects', icon: Code },
    { id: 'web', name: 'Web Apps', icon: Globe },
    { id: 'ai', name: 'AI/ML', icon: Brain },
    { id: 'fullstack', name: 'Full Stack', icon: Database },
    { id: 'competitive', name: 'Competitive', icon: TrendingUp }
  ];

  const projects = [
    {
      id: 1,
      title: 'StudyNowAi',
      description: 'A personalized AI study companion that uses spaced repetition algorithms and smart email reminders to improve learning consistency by 50%. Features include AI-based study planning, progress tracking, and intelligent scheduling.',
      image: '/api/placeholder/400/250',
      category: 'ai',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Redux Toolkit', 'AI Algorithms'],
      liveUrl: 'http://studynowai-frontend.s3-website-us-east-1.amazonaws.com/login',
      githubUrl: 'https://github.com/Vasanthan-2005/StudyNowAi',
      features: ['AI-based Study Planning', 'Spaced Repetition', 'Smart Email Reminders', 'Progress Tracking'],
      icon: Brain,
      stats: '60% Improvement',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 2,
      title: 'CodeClash',
      description: 'A real-time competitive coding platform with multiplayer features, live code editor, and instant leaderboard updates. Supports 20+ concurrent users with 99.9% uptime and sub-500ms response times.',
      image: '/api/placeholder/400/250',
      category: 'competitive',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'WebSockets', 'Judge0 API'],
      liveUrl: 'https://codeclash-demo.com',
      githubUrl: 'https://github.com/Vasanthan-2005/CodeClash',
      features: ['Real-time Multiplayer', 'Live Code Editor', 'Instant Leaderboard', 'Judge0 Integration'],
      icon: Users,
      stats: '99.9% Uptime',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 3,
      title: 'FaceTrack',
      description: 'Smart facial attendance system with 98% precision using OpenCV and facial recognition. Includes location validation and WhatsApp alerts to prevent proxy attendance, making it ideal for educational institutions.',
      image: '/api/placeholder/400/250',
      category: 'ai',
      technologies: ['React.js', 'Python', 'OpenCV', 'MySQL', 'WhatsApp Web.js'],
      liveUrl: 'https://facetrack-demo.com',
      githubUrl: 'https://github.com/Vasanthan-2005/FaceTrack',
      features: ['98% Precision Recognition', 'Location Validation', 'WhatsApp Alerts', 'Proxy Prevention'],
      icon: Camera,
      stats: '98% Precision',
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 4,
      title: 'ShopSync Dashboard',
      description: 'Admin dashboard developed during Corefactors internship that improved admin efficiency by 40%. Features include real-time analytics, user management, and comprehensive reporting tools.',
      image: '/api/placeholder/400/250',
      category: 'web',
      technologies: ['React.js', 'Node.js', 'HTML/CSS', 'REST APIs', 'Analytics'],
      liveUrl: 'https://shopsync-demo.com',
      githubUrl: 'https://github.com/Vasanthan-2005/ShopSync',
      features: ['Real-time Analytics', 'User Management', 'Admin Controls', 'Performance Optimization'],
      icon: Database,
      stats: '40% Efficiency',
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 5,
      title: 'Portfolio Website',
      description: 'Modern portfolio website with dark mode, smooth animations, and responsive design. Built with modern web technologies and optimized for performance and SEO.',
      image: '/api/placeholder/400/250',
      category: 'web',
      technologies: ['React', 'Tailwind CSS', 'Framer Motion', 'Vite'],
      liveUrl: 'https://vasanthan-portfolio.com',
      githubUrl: 'https://github.com/Vasanthan-2005/portfolio',
      features: ['Dark Mode', 'Smooth Animations', 'Responsive Design', 'Contact Form'],
      icon: Globe,
      stats: 'Modern Design',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      id: 6,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration, user management, and admin dashboard. Features include product catalog, shopping cart, and order management.',
      image: '/api/placeholder/400/250',
      category: 'fullstack',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Stripe', 'Redux'],
      liveUrl: 'https://ecommerce-demo.com',
      githubUrl: 'https://github.com/Vasanthan-2005/ecommerce',
      features: ['Payment Integration', 'User Authentication', 'Admin Dashboard', 'Product Management'],
      icon: Globe,
      stats: 'Full Stack',
      color: 'from-teal-500 to-blue-500'
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              My <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Projects</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Here are some of the projects I've worked on. Each project represents a unique challenge 
              and showcases different aspects of my development skills, from AI applications to competitive programming platforms.
            </p>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`group flex items-center px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  activeFilter === filter.id
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg transform scale-105'
                    : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 border border-gray-200 dark:border-gray-600'
                }`}
              >
                <filter.icon className={`w-4 h-4 mr-2 transition-colors ${
                  activeFilter === filter.id ? 'text-white' : 'text-gray-500 dark:text-gray-400 group-hover:text-blue-500'
                }`} />
                {filter.name}
              </button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-500"
              >
                {/* Project Image */}
                <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-300`}>
                  <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                  <div className="relative z-10 text-center">
                    <project.icon className="w-16 h-16 text-white opacity-90 mb-4 mx-auto" />
                    <div className="text-white text-lg font-bold mb-2">{project.title}</div>
                    <div className="text-blue-100 text-sm font-medium">{project.stats}</div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 bg-gradient-to-r ${project.color} text-white text-xs font-semibold rounded-full`}>
                      {project.category.toUpperCase()}
                    </span>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                        {project.stats}
                      </span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 text-sm rounded-full font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full font-medium">
                        +{project.technologies.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center">
                      <Zap className="w-4 h-4 mr-2 text-blue-500" />
                      Key Features:
                    </h4>
                    <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                      {project.features.slice(0, 3).map((feature) => (
                        <li key={feature} className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3 flex-shrink-0"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Project Links */}
                  <div className="flex space-x-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 group-hover:transform group-hover:scale-105"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center px-4 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-xl hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                      >
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mt-20"
          >
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-12 rounded-2xl text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-black bg-opacity-10"></div>
              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-4">Have a Project in Mind?</h3>
                <p className="text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
                  I'm always interested in hearing about new opportunities and exciting projects. 
                  Let's work together to bring your ideas to life!
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1 shadow-lg"
                >
                  Get In Touch
                  <ExternalLink className="ml-2 w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Projects; 