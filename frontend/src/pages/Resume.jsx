import { motion } from 'framer-motion';
import { Download, Calendar, MapPin, GraduationCap, Briefcase, Award, Mail, Phone, Globe, Github, Linkedin, Star, TrendingUp, Code, Database, Zap, Users, Trophy } from 'lucide-react';

const Resume = () => {
  const personalInfo = {
    name: 'Vasanthan T',
    title: 'Full Stack Developer',
    email: 'vasanthan4u2005@gmail.com',
    phone: '+91 94863 18343',
    location: 'Chennai, Tamil Nadu, India',
    website: 'https://vasanthan-portfolio.com',
    github: 'https://github.com/Vasanthan-2005',
    linkedin: 'https://linkedin.com/in/vasanthant'
  };

  const experience = [
    {
      title: 'Full Stack Developer Intern',
      company: 'Corefactors',
      period: 'May 2024 - July 2024',
      location: 'Chennai, India',
      description: [
        'Developed ShopSync Dashboard improving admin efficiency by 40%',
        'Proficient in React, Node.js, HTML/CSS, optimized dev time by 30%',
        'Designed RESTful APIs improving data processing speed by 25%',
        'Collaborated with cross-functional teams to deliver high-quality software solutions',
        'Participated in code reviews and contributed to architectural decisions'
      ],
      achievements: ['40% efficiency improvement', '30% dev time optimization', '25% speed enhancement'],
      icon: Briefcase
    },
    {
      title: 'Web Developer Intern',
      company: 'Codsoft',
      period: 'Nov 2023 - Jan 2024',
      location: 'Chennai, India',
      description: [
        'Built scalable UIs with React and TailwindCSS, increasing engagement by 30%',
        'Integrated REST APIs and third-party services',
        'Used Agile and Git for team collaboration and workflow optimization',
        'Implemented responsive designs and ensured cross-browser compatibility',
        'Collaborated with designers and product managers to deliver user-friendly solutions'
      ],
      achievements: ['30% engagement increase', 'REST API integration', 'Agile methodology'],
      icon: Code
    }
  ];

  const education = [
    {
      degree: 'B.Tech in Information Technology',
      institution: 'Chennai Institute of Technology',
      period: 'Sep 2022 - May 2026',
      location: 'Chennai, India',
      cgpa: '8.62/10',
      coursework: ['Software Development', 'Computer Networks', 'Operating System'],
      icon: GraduationCap
    }
  ];

  const skills = {
    'Languages': ['Java', 'Python', 'JavaScript'],
    'Frontend': ['HTML', 'CSS', 'Tailwind CSS', 'React.js', 'Redux'],
    'Backend': ['Node.js', 'Express.js'],
    'Databases & DevOps': ['MySQL', 'MongoDB', 'Firebase', 'Docker', 'AWS'],
    'Tools & Others': ['Git', 'GitHub', 'VS Code', 'Figma', 'OpenCV']
  };

  const certifications = [
    { name: 'AWS Certified Cloud Practitioner', issuer: 'AWS', year: '2024', icon: Award },
    { name: 'Complete 2023 Web Development Bootcamp', issuer: 'Udemy', year: '2023', icon: Code },
    { name: 'Introduction to Generative AI', issuer: 'Coursera', year: '2023', icon: Zap },
    { name: 'Advance Java Certification', issuer: 'FORK Java (GFG)', year: '2023', icon: Database },
    { name: 'UiPath Automation Explorer', issuer: 'UiPath', year: '2023', icon: Globe },
    { name: 'Introduction to Cybersecurity', issuer: 'Cisco', year: '2023', icon: Award }
  ];

  const projects = [
    {
      title: 'StudyNowAi',
      description: 'Personalized AI Study Companion with spaced repetition and smart email reminders improving learning consistency by 50%',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Redux Toolkit'],
      stats: '50% Improvement'
    },
    {
      title: 'CodeClash',
      description: 'Real-Time Competitive Coding Platform with live editor and <500ms leaderboard supporting 20+ concurrent users',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'WebSockets', 'Judge0 API'],
      stats: '99.9% Uptime'
    },
    {
      title: 'FaceTrack',
      description: 'Smart Facial Attendance System with 98% precision using facial recognition and location validation',
      technologies: ['React.js', 'Python', 'OpenCV', 'MySQL', 'WhatsApp Web.js'],
      stats: '98% Precision'
    }
  ];

  const competitiveProgramming = [
    {
      platform: 'Leetcode',
      rating: '1740',
      details: 'Max rating 1740, 800+ problems solved, Top 12% globally',
      icon: TrendingUp,
      color: 'from-orange-500 to-red-500'
    },
    {
      platform: 'Codechef',
      rating: '1466',
      details: 'Max rating 1466 (Div 3), 40+ contests',
      icon: Code,
      color: 'from-green-500 to-emerald-500'
    },
    {
      platform: 'Codeforces',
      rating: '831',
      details: 'Max rating 831',
      icon: Database,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      platform: 'Skillrack',
      rating: '300+',
      details: '300+ problems solved',
      icon: Users,
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const achievements = [
    { title: 'Techgium Pre-finalist', organization: 'L&T Technology', icon: Trophy },
    { title: 'H@Cit Hackathon Round 2 Finalist', organization: 'HackerRank', icon: Star },
    { title: 'Smart India Hackathon', organization: 'Ministry of Coal', icon: TrendingUp },
    { title: 'Event Organizer & Coordinator', organization: 'Yuvenza & Trojans', icon: Users },
    { title: 'Blood Donation Camp & Green Campus', organization: 'Volunteer for social causes', icon: Award }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Professional <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Resume</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              A comprehensive overview of my professional experience, skills, and achievements
            </p>
          </motion.div>

          {/* Download Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-16"
          >
            <a
              href="/CIT_VASANTHAN_T_IT.pdf"
              download
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <Download className="w-5 h-5 mr-2" />
              Download PDF Resume
            </a>
          </motion.div>

          <div className="space-y-16">
            {/* Personal Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-700"
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                Personal Information
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex items-center space-x-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                    <Mail className="w-6 h-6 text-blue-500" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                      <p className="text-gray-900 dark:text-white font-medium">{personalInfo.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                    <Phone className="w-6 h-6 text-green-500" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Phone</p>
                      <p className="text-gray-900 dark:text-white font-medium">{personalInfo.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                    <MapPin className="w-6 h-6 text-purple-500" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Location</p>
                      <p className="text-gray-900 dark:text-white font-medium">{personalInfo.location}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="flex items-center space-x-4 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-xl">
                    <Globe className="w-6 h-6 text-orange-500" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Website</p>
                      <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
                        {personalInfo.website}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                    <Github className="w-6 h-6 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">GitHub</p>
                      <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
                        {personalInfo.github}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                    <Linkedin className="w-6 h-6 text-blue-500" />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">LinkedIn</p>
                      <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
                        {personalInfo.linkedin}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Professional Experience */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-700"
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                Professional Experience
              </h2>
              <div className="space-y-8">
                {experience.map((exp, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                    className="relative pl-8 border-l-4 border-blue-500"
                  >
                    <div className="absolute -left-3 top-0 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <exp.icon className="w-4 h-4 text-white" />
                    </div>
                    <div className="mb-6">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{exp.title}</h3>
                      <p className="text-blue-600 dark:text-blue-400 font-semibold text-lg">{exp.company}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mt-2">
                        <span>{exp.period}</span>
                        <span>•</span>
                        <span>{exp.location}</span>
                      </div>
                    </div>
                    <div className="mb-4">
                      <ul className="space-y-3">
                        {exp.description.map((item, itemIndex) => (
                          <li key={itemIndex} className="text-gray-600 dark:text-gray-300 flex items-start leading-relaxed">
                            <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {exp.achievements.map((achievement, idx) => (
                        <span
                          key={idx}
                          className="px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full font-medium"
                        >
                          {achievement}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Education */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-700"
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                Education
              </h2>
              <div className="space-y-8">
                {education.map((edu, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                    className="relative pl-8 border-l-4 border-green-500"
                  >
                    <div className="absolute -left-3 top-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <edu.icon className="w-4 h-4 text-white" />
                    </div>
                    <div className="mb-6">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{edu.degree}</h3>
                      <p className="text-green-600 dark:text-green-400 font-semibold text-lg">{edu.institution}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mt-2">
                        <span>{edu.period}</span>
                        <span>•</span>
                        <span>{edu.location}</span>
                      </div>
                    </div>
                    <div className="mb-4">
                      <span className="inline-block px-6 py-3 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-xl font-bold text-lg">
                        CGPA: {edu.cgpa}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-3 text-lg">Relevant Coursework:</h4>
                      <div className="flex flex-wrap gap-3">
                        {edu.coursework.map((course, idx) => (
                          <span
                            key={idx}
                            className="px-4 py-2 bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-full font-medium"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-700"
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                Technical Skills
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {Object.entries(skills).map(([category, skillList]) => (
                  <motion.div
                    key={category}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                    className="p-6 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 rounded-xl border border-gray-200 dark:border-gray-600"
                  >
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                      <Database className="w-5 h-5 mr-2 text-blue-500" />
                      {category}
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {skillList.map((skill) => (
                        <span
                          key={skill}
                          className="px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full font-medium shadow-sm border border-gray-200 dark:border-gray-600"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Competitive Programming */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-700"
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                Competitive Programming
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {competitiveProgramming.map((cp, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                    className={`p-6 bg-gradient-to-br ${cp.color} rounded-xl text-white relative overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-black bg-opacity-10"></div>
                    <div className="relative z-10">
                      <div className="flex items-center mb-4">
                        <cp.icon className="w-8 h-8 mr-3" />
                        <h3 className="text-xl font-bold">{cp.platform}</h3>
                      </div>
                      <p className="text-3xl font-bold mb-2">{cp.rating}</p>
                      <p className="text-sm opacity-90">{cp.details}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-700"
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                Certifications
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.9 + index * 0.1 }}
                    className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl border border-blue-100 dark:border-blue-800 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-4">
                        <cert.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 dark:text-white text-sm leading-tight">
                          {cert.name}
                        </h3>
                        <p className="text-blue-600 dark:text-blue-400 text-xs">{cert.issuer}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm text-gray-500 dark:text-gray-400">{cert.year}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Notable Projects */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-700"
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                Notable Projects
              </h2>
              <div className="space-y-8">
                {projects.map((project, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 1.0 + index * 0.1 }}
                    className="relative pl-8 border-l-4 border-purple-500"
                  >
                    <div className="absolute -left-3 top-0 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                      <Code className="w-4 h-4 text-white" />
                    </div>
                    <div className="mb-4">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">{project.title}</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-3 leading-relaxed">{project.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-sm rounded-full font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                          {project.stats}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Achievements & Volunteering */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-700"
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                Achievements & Recognition
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 1.1 + index * 0.1 }}
                    className="flex items-center p-6 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-xl border border-yellow-100 dark:border-yellow-800"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center mr-4">
                      <achievement.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white">{achievement.title}</h3>
                      <p className="text-orange-600 dark:text-orange-400 text-sm">{achievement.organization}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resume; 