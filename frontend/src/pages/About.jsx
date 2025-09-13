import { motion } from 'framer-motion';
import { 
  Download, Calendar, MapPin, GraduationCap, Briefcase, Award, Star, TrendingUp, Code, Database, Zap, Globe, Users, Trophy,
  Palette, Github, Terminal, Package, FileText, Settings, Shield, Lock, Key, Server, Cloud,
  Monitor, Database as DatabaseIcon, Layers, Box, TestTube,
  CheckCircle, AlertCircle, XCircle, Info, HelpCircle, ExternalLink, Link, Mail, Phone, MessageSquare, MessageCircle
} from 'lucide-react';

const About = () => {
  const skills = [
    { name: 'React.js', level: 90, color: 'from-blue-500 to-cyan-500' },
    { name: 'JavaScript', level: 85, color: 'from-yellow-500 to-orange-500' },
    { name: 'Node.js', level: 80, color: 'from-green-500 to-emerald-500' },
    { name: 'Python', level: 75, color: 'from-blue-600 to-purple-600' },
    { name: 'Java', level: 70, color: 'from-red-500 to-pink-500' },
    { name: 'MongoDB/MySQL', level: 75, color: 'from-teal-500 to-blue-500' }
  ];

  const technicalSkills = [
    {
      category: "Frontend Development",
      icon: Code,
      color: "from-blue-500 to-cyan-500",
      skills: [
        { name: "React.js", icon: Box, color: "text-blue-500" },
        { name: "JavaScript", icon: FileText, color: "text-yellow-500" },
        { name: "TypeScript", icon: FileText, color: "text-blue-600" },
        { name: "HTML5", icon: FileText, color: "text-orange-500" },
        { name: "CSS3", icon: FileText, color: "text-blue-400" },
        { name: "Tailwind CSS", icon: Palette, color: "text-cyan-500" },
        { name: "Bootstrap", icon: Layers, color: "text-purple-500" },
        { name: "Redux", icon: Database, color: "text-purple-600" },
        { name: "Next.js", icon: Box, color: "text-black dark:text-white" },
        { name: "Vite", icon: Zap, color: "text-yellow-400" }
      ]
    },
    {
      category: "Backend Development",
      icon: Server,
      color: "from-purple-500 to-pink-500",
      skills: [
        { name: "Node.js", icon: Server, color: "text-green-500" },
        { name: "Express.js", icon: Server, color: "text-gray-600 dark:text-gray-300" },
        { name: "Python", icon: Code, color: "text-blue-600" },
        { name: "Java", icon: Code, color: "text-red-500" },
        { name: "REST APIs", icon: Link, color: "text-green-600" },
        { name: "GraphQL", icon: Database, color: "text-pink-500" },
        { name: "JWT", icon: Key, color: "text-purple-500" },
        { name: "OAuth", icon: Shield, color: "text-blue-500" }
      ]
    },
    {
      category: "Database & Cloud",
      icon: DatabaseIcon,
      color: "from-green-500 to-emerald-500",
      skills: [
        { name: "MongoDB", icon: DatabaseIcon, color: "text-green-500" },
        { name: "MySQL", icon: DatabaseIcon, color: "text-blue-600" },
        { name: "Firebase", icon: Cloud, color: "text-orange-500" },
        { name: "AWS", icon: Cloud, color: "text-yellow-600" },
        { name: "Docker", icon: Box, color: "text-blue-500" }
      ]
    },
    {
      category: "Development Tools",
      icon: Settings,
      color: "from-teal-500 to-blue-500",
      skills: [
        { name: "Git", icon: Code, color: "text-orange-500" },
        { name: "GitHub", icon: Github, color: "text-gray-800 dark:text-white" },
        { name: "VS Code", icon: Monitor, color: "text-blue-500" },
        { name: "Postman", icon: MessageSquare, color: "text-orange-500" },
        { name: "Terminal", icon: Terminal, color: "text-gray-600 dark:text-gray-300" },
        { name: "NPM", icon: Package, color: "text-red-500" },
        { name: "Yarn", icon: Package, color: "text-blue-500" },
        { name: "Webpack", icon: Settings, color: "text-blue-600" }
      ]
    },
    {
      category: "Testing & Quality",
      icon: TestTube,
      color: "from-orange-500 to-red-500",
      skills: [
        { name: "Jest", icon: TestTube, color: "text-red-500" },
        { name: "Cypress", icon: CheckCircle, color: "text-green-500" },
        { name: "Swagger", icon: FileText, color: "text-green-600" }
      ]
    },
    {
      category: "Design & UI/UX",
      icon: Palette,
      color: "from-pink-500 to-purple-500",
      skills: [
        { name: "Figma", icon: Palette, color: "text-purple-500" },
        { name: "Photoshop", icon: Palette, color: "text-blue-500" },
        { name: "Material UI", icon: Layers, color: "text-blue-600" },
        { name: "Ant Design", icon: Layers, color: "text-blue-500" },
        { name: "Chakra UI", icon: Layers, color: "text-teal-500" },
        { name: "Lucide Icons", icon: Star, color: "text-gray-600 dark:text-gray-300" }
      ]
    }
  ];

  const experience = [
    {
      title: 'Full Stack Developer Intern',
      company: 'Corefactors',
      period: 'May 2024 - July 2024',
      location: 'Chennai, India',
      description: 'Developed ShopSync Dashboard improving admin efficiency by 40%. Proficient in React, Node.js, HTML/CSS, optimized dev time by 30%. Designed RESTful APIs improving data processing speed by 25%.',
      achievements: ['40% efficiency improvement', '30% dev time optimization', '25% speed enhancement'],
      icon: Briefcase
    },
    {
      title: 'Web Developer Intern',
      company: 'Codsoft',
      period: 'Nov 2023 - Jan 2024',
      location: 'Chennai, India',
      description: 'Built scalable UIs with React and TailwindCSS, increasing engagement by 30%. Integrated REST APIs and third-party services. Used Agile and Git for team collaboration.',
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

  const certifications = [
    { name: 'AWS Certified Cloud Practitioner', issuer: 'AWS', year: '2024', icon: Award },
    { name: 'Complete 2023 Web Development Bootcamp', issuer: 'Udemy', year: '2023', icon: Code },
    { name: 'Introduction to Generative AI', issuer: 'Coursera', year: '2023', icon: Zap },
    { name: 'Advance Java Certification', issuer: 'FORK Java (GFG)', year: '2023', icon: Database },
    { name: 'UiPath Automation Explorer', issuer: 'UiPath', year: '2023', icon: Globe },
    { name: 'Introduction to Cybersecurity', issuer: 'Cisco', year: '2023', icon: Award }
  ];

  const achievements = [
    { title: 'Techgium Pre-finalist', organization: 'L&T Technology', icon: Trophy },
    { title: 'H@Cit Hackathon Round 2 Finalist', organization: 'HackerRank', icon: Star },
    { title: 'Smart India Hackathon', organization: 'Ministry of Coal', icon: TrendingUp },
    { title: 'Event Organizer & Coordinator', organization: 'Yuvenza & Trojans', icon: Users }
  ];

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
              About <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Me</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              A passionate Full Stack Developer with a strong foundation in modern web technologies 
              and a drive to create innovative solutions that make a difference.
            </p>
          </motion.div>

          {/* Personal Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-16 border border-gray-100 dark:border-gray-700"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <MapPin className="w-6 h-6 mr-3 text-blue-500" />
                  Personal Information
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-blue-500" />
                    <span className="text-gray-600 dark:text-gray-300">Born: 2005</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-blue-500" />
                    <span className="text-gray-600 dark:text-gray-300">Chennai, Tamil Nadu, India</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Briefcase className="w-5 h-5 text-blue-500" />
                    <span className="text-gray-600 dark:text-gray-300">Full Stack Developer</span>
                  </div>
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <Star className="w-6 h-6 mr-3 text-blue-500" />
                  Quick Stats
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">800+</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Problems Solved</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                    <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">1740</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Leetcode Rating</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">6</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Certifications</div>
                  </div>
                  <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-xl">
                    <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">3</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Projects Built</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Enhanced Skills Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-16 border border-gray-100 dark:border-gray-700"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              Technical Skills
            </h2>
            
            {/* Core Skills with Icons */}
            <div className="mb-12">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-8 text-center">
                Core Competencies
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    className="group bg-gradient-to-br from-gray-50 to-white dark:from-gray-700 dark:to-gray-800 p-6 rounded-2xl hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-600 hover:border-blue-200 dark:hover:border-blue-500"
                  >
                    <div className="flex flex-col items-center text-center space-y-3">
                      <div className={`w-16 h-16 bg-gradient-to-r ${skill.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        {skill.name === 'React.js' && <Box className="w-8 h-8 text-white" />}
                        {skill.name === 'JavaScript' && <FileText className="w-8 h-8 text-white" />}
                        {skill.name === 'Node.js' && <Server className="w-8 h-8 text-white" />}
                        {skill.name === 'Python' && <Code className="w-8 h-8 text-white" />}
                        {skill.name === 'Java' && <Code className="w-8 h-8 text-white" />}
                        {skill.name === 'MongoDB/MySQL' && <DatabaseIcon className="w-8 h-8 text-white" />}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 dark:text-white text-sm">
                          {skill.name}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          {skill.level}% Proficiency
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Technical Skills with Icons */}
            <div className="space-y-12">
              {technicalSkills.map((category, categoryIndex) => (
                <motion.div
                  key={category.category}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 + categoryIndex * 0.1 }}
                  className="space-y-6"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center`}>
                      <category.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {category.category}
                    </h3>
                  </div>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: 0.6 + categoryIndex * 0.1 + skillIndex * 0.05 }}
                        className="group bg-gray-50 dark:bg-gray-700 p-4 rounded-xl hover:bg-white dark:hover:bg-gray-600 hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-600 hover:border-blue-200 dark:hover:border-blue-500"
                      >
                        <div className="flex flex-col items-center text-center space-y-2">
                          <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
                            <skill.icon className={`w-6 h-6 ${skill.color}`} />
                          </div>
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                            {skill.name}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Experience Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-16 border border-gray-100 dark:border-gray-700"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              Professional Experience
            </h2>
            <div className="space-y-8">
              {experience.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  className="relative pl-8 border-l-4 border-blue-500"
                >
                  <div className="absolute -left-3 top-0 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <exp.icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{exp.title}</h3>
                    <p className="text-blue-600 dark:text-blue-400 font-semibold">{exp.company}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                      <span>{exp.period}</span>
                      <span>•</span>
                      <span>{exp.location}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.achievements.map((achievement, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full font-medium"
                      >
                        {achievement}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-16 border border-gray-100 dark:border-gray-700"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              Education
            </h2>
            <div className="space-y-8">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  className="relative pl-8 border-l-4 border-green-500"
                >
                  <div className="absolute -left-3 top-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <edu.icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{edu.degree}</h3>
                    <p className="text-green-600 dark:text-green-400 font-semibold">{edu.institution}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                      <span>{edu.period}</span>
                      <span>•</span>
                      <span>{edu.location}</span>
                    </div>
                  </div>
                  <div className="mb-4">
                    <span className="inline-block px-4 py-2 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-lg font-semibold">
                      CGPA: {edu.cgpa}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Relevant Coursework:</h4>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 text-sm rounded-full"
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

          {/* Certifications Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-16 border border-gray-100 dark:border-gray-700"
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
                  transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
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

          {/* Achievements Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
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
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  className="flex items-center p-4 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-xl border border-yellow-100 dark:border-yellow-800"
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
  );
};

export default About; 