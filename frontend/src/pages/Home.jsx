import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Code, Palette, Database, Smartphone, Globe, Zap, ChevronDown, Star, 
  TrendingUp, Users, Award, CheckCircle, Quote, ExternalLink, Play, Calendar,
  MapPin, Mail, Phone, Github, Linkedin, Twitter, Download, Eye, Heart
} from 'lucide-react';

const Home = () => {
  const skills = [
    { 
      name: 'Frontend Development', 
      icon: Code, 
      description: 'Building responsive, accessible, and performant user interfaces with modern frameworks and best practices.',
      color: 'from-blue-500 to-cyan-500',
      stats: '5+ Projects',
      features: ['React.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion']
    },
    { 
      name: 'Backend Development', 
      icon: Database, 
      description: 'Designing scalable server-side architectures with robust APIs and efficient data management.',
      color: 'from-purple-500 to-pink-500',
      stats: '3+ APIs Built',
      features: ['Node.js', 'Express.js', 'Python', 'Java']
    },
    { 
      name: 'Database & Cloud', 
      icon: Database, 
      description: 'Implementing cloud-native solutions with scalable databases and DevOps practices.',
      color: 'from-green-500 to-emerald-500',
      stats: 'Cloud Deployed',
      features: ['MongoDB', 'MySQL', 'AWS', 'Docker']
    },
    { 
      name: 'AI & Machine Learning', 
      icon: Zap, 
      description: 'Developing intelligent applications with computer vision and machine learning algorithms.',
      color: 'from-orange-500 to-red-500',
      stats: '98% Accuracy',
      features: ['OpenCV', 'TensorFlow', 'Facial Recognition', 'NLP']
    },
    { 
      name: 'Competitive Programming', 
      icon: TrendingUp, 
      description: 'Solving complex algorithmic challenges with optimized solutions and efficient problem-solving.',
      color: 'from-indigo-500 to-purple-500',
      stats: 'Top 12% Global',
      features: ['Leetcode 1740', 'Codechef 1466', '800+ Problems']
    },
    { 
      name: 'DevOps & Tools', 
      icon: Globe, 
      description: 'Streamlining development workflows with modern tools and automation practices.',
      color: 'from-teal-500 to-blue-500',
      stats: 'Modern Stack',
      features: ['Git', 'CI/CD', 'Docker', 'REST APIs']
    }
  ];

  const featuredProjects = [
    {
      title: 'StudyNowAi',
      description: 'Revolutionary AI-powered study companion that personalizes learning experiences with intelligent spaced repetition algorithms and smart email reminders.',
      tech: ['React.js', 'Node.js', 'MongoDB', 'Redux Toolkit', 'AI/ML'],
      image: '/api/placeholder/400/250',
      link: '/projects',
      stats: '50% Improvement',
      category: 'AI/ML',
      github: '#',
      live: '#',
      featured: true
    },
    {
      title: 'CodeClash',
      description: 'Next-generation competitive coding platform featuring real-time multiplayer battles, live code execution, and advanced problem-solving analytics.',
      tech: ['React.js', 'Node.js', 'MongoDB', 'WebSockets', 'Judge0 API'],
      image: '/api/placeholder/400/250',
      link: '/projects',
      stats: '99.9% Uptime',
      category: 'Full Stack',
      github: '#',
      live: '#',
      featured: true
    },
    {
      title: 'FaceTrack',
      description: 'Intelligent facial recognition attendance system with 98% precision, location validation, and seamless WhatsApp integration for notifications.',
      tech: ['React.js', 'Python', 'OpenCV', 'MySQL', 'WhatsApp API'],
      image: '/api/placeholder/400/250',
      link: '/projects',
      stats: '98% Precision',
      category: 'AI/ML',
      github: '#',
      live: '#',
      featured: true
    }
  ];

  const stats = [
    { number: '800+', label: 'Problems Solved', icon: Code, description: 'Across multiple platforms' },
    { number: '1740', label: 'Leetcode Rating', icon: TrendingUp, description: 'Top 12% globally' },
    { number: '6', label: 'Certifications', icon: Award, description: 'Industry recognized' },
    { number: '3', label: 'Projects Built', icon: Users, description: 'Production ready' }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Senior Frontend Developer",
      company: "TechCorp",
      content: "Vasanthan's attention to detail and clean code practices are exceptional. He consistently delivers high-quality solutions that exceed expectations.",
      avatar: "/api/placeholder/60/60",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Product Manager",
      company: "InnovateLab",
      content: "Working with Vasanthan was a game-changer for our project. His technical expertise and problem-solving skills are truly remarkable.",
      avatar: "/api/placeholder/60/60",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "CTO",
      company: "StartupXYZ",
      content: "Vasanthan brings innovative solutions to complex problems. His AI/ML implementations have significantly improved our product's performance.",
      avatar: "/api/placeholder/60/60",
      rating: 5
    }
  ];

  const services = [
    {
      title: "Web Development",
      description: "Full-stack web applications with modern technologies and best practices",
      icon: Globe,
      features: ["Responsive Design", "Performance Optimization", "SEO Friendly", "Accessibility"]
    },
    {
      title: "AI/ML Solutions",
      description: "Intelligent applications powered by machine learning and computer vision",
      icon: Zap,
      features: ["Computer Vision", "Natural Language Processing", "Predictive Analytics", "Automation"]
    },
    {
      title: "API Development",
      description: "Robust and scalable RESTful APIs with comprehensive documentation",
      icon: Database,
      features: ["RESTful Design", "Authentication", "Rate Limiting", "Documentation"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 text-blue-800 dark:text-blue-200 rounded-full text-sm font-semibold mb-8 shadow-lg">
                <Star className="w-4 h-4 mr-2 fill-current" />
                Available for New Opportunities
                <div className="ml-2 w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              </div>
              
              <h1 className="text-6xl sm:text-8xl font-bold text-gray-900 dark:text-white mb-8 leading-tight">
                Hi, I'm{' '}
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Vasanthan T
                </span>
              </h1>
              
              <p className="text-2xl sm:text-3xl text-gray-600 dark:text-gray-300 mb-12 max-w-5xl mx-auto leading-relaxed font-light">
                A passionate <span className="font-semibold text-blue-600 dark:text-blue-400">Full Stack Developer</span> and{' '}
                <span className="font-semibold text-purple-600 dark:text-purple-400">Competitive Programmer</span> crafting 
                exceptional digital experiences that solve real-world problems.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
                <Link
                  to="/projects"
                  className="group inline-flex items-center px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-2xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 text-lg"
                >
                  <Eye className="mr-3 w-5 h-5" />
                  View My Work
                  <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/contact"
                  className="group inline-flex items-center px-10 py-5 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold rounded-2xl hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-lg"
                >
                  <Mail className="mr-3 w-5 h-5" />
                  Get In Touch
                </Link>
              </div>

              {/* Social Links */}
              <div className="flex justify-center space-x-6 mb-8">
                <a href="#" className="p-3 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <Github className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                </a>
                <a href="#" className="p-3 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <Linkedin className="w-6 h-6 text-blue-600" />
                </a>
                <a href="#" className="p-3 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <Twitter className="w-6 h-6 text-blue-400" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-gray-400 dark:text-gray-500"
          >
            <ChevronDown className="w-8 h-8" />
          </motion.div>
        </motion.div>
      </section>

      {/* Enhanced Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              By The Numbers
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Quantifying my journey in software development and competitive programming
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-10 h-10 text-white" />
                </div>
                <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 dark:text-gray-300 font-semibold mb-1">
                  {stat.label}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {stat.description}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50/30 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              What I Offer
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Comprehensive solutions tailored to your business needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white dark:bg-gray-700 p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-600 hover:border-blue-200 dark:hover:border-blue-500"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Technical Expertise
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              A comprehensive skill set built through years of hands-on experience and continuous learning.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-gradient-to-br from-gray-50 to-white dark:from-gray-700 dark:to-gray-800 p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-600 hover:border-blue-200 dark:hover:border-blue-500"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${skill.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <skill.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {skill.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {skill.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {skill.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 text-xs font-semibold rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                <div className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                  {skill.stats}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50/30 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Showcasing my best work that demonstrates technical expertise and creative problem-solving.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white dark:bg-gray-700 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-600 hover:border-blue-200 dark:hover:border-blue-500"
              >
                <div className="h-56 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-300">
                  <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                  <div className="relative z-10 text-center p-6">
                    <div className="text-white text-2xl font-bold mb-2">{project.title}</div>
                    <div className="text-blue-100 text-sm font-medium">{project.category}</div>
                    {project.featured && (
                      <div className="mt-3 inline-flex items-center px-3 py-1 bg-yellow-400/20 text-yellow-200 rounded-full text-xs font-semibold">
                        <Star className="w-3 h-3 mr-1 fill-current" />
                        Featured
                      </div>
                    )}
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs font-semibold rounded-full">
                      {project.category}
                    </span>
                    <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                      {project.stats}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 text-sm rounded-full font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <Link
                      to={project.link}
                      className="group inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold transition-colors"
                    >
                      View Details
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <div className="flex space-x-2">
                      <a href={project.github} className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                        <Github className="w-5 h-5" />
                      </a>
                      <a href={project.live} className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <Link
              to="/projects"
              className="group inline-flex items-center px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-2xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 text-lg"
            >
              <Eye className="mr-3 w-5 h-5" />
              View All Projects
              <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              What People Say
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Testimonials from colleagues and clients about my work and collaboration
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-700 dark:to-gray-800 p-8 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-600"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-blue-500 mb-4" />
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Ready to Build Something Amazing?
            </h2>
            <p className="text-xl text-blue-100 mb-12 max-w-3xl mx-auto">
              Let's collaborate to bring your ideas to life with cutting-edge technology and innovative solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                to="/contact"
                className="group inline-flex items-center px-10 py-5 bg-white text-blue-600 font-semibold rounded-2xl hover:bg-gray-50 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 text-lg"
              >
                <Mail className="mr-3 w-5 h-5" />
                Start a Project
                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/resume"
                className="group inline-flex items-center px-10 py-5 border-2 border-white text-white font-semibold rounded-2xl hover:bg-white hover:text-blue-600 transition-all duration-300 text-lg"
              >
                <Download className="mr-3 w-5 h-5" />
                Download Resume
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home; 