import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PopularCourses = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [hoveredCourse, setHoveredCourse] = useState(null);

  const courses = [
    {
      id: 1,
      name: 'Data Science and Analytics',
      category: 'technology',
      duration: '1-2 years',
      university: 'Trinity College Dublin',
      description: 'Advanced data science program focusing on analytics, machine learning, and big data.',
      icon: '📊',
      popularity: 'High',
      tuition: '€20,000/year',
      features: ['Machine Learning', 'Big Data Analytics', 'Statistical Analysis'],
      color: 'bg-blue-100'
    },
    {
      id: 2,
      name: 'Computer Science and Software Engineering',
      category: 'technology',
      duration: '2 years',
      university: 'University College Dublin',
      description: 'Comprehensive software engineering program with focus on modern development practices.',
      icon: '💻',
      popularity: 'Very High',
      tuition: '€18,000/year',
      features: ['Software Development', 'System Architecture', 'Cloud Computing'],
      color: 'bg-purple-100'
    },
    {
      id: 3,
      name: 'Business and Management',
      category: 'business',
      duration: '1-2 years',
      university: 'University College Cork',
      description: 'Advanced business program covering management, strategy, and leadership.',
      icon: '📈',
      popularity: 'High',
      tuition: '€25,000/year',
      features: ['Strategic Management', 'Leadership Skills', 'Global Business'],
      color: 'bg-green-100'
    },
    {
      id: 4,
      name: 'Biotechnology and Pharmaceutical Sciences',
      category: 'science',
      duration: '2 years',
      university: 'Dublin City University',
      description: 'Cutting-edge biotech program with focus on pharmaceutical development.',
      icon: '🧬',
      popularity: 'Very High',
      tuition: '€22,000/year',
      features: ['Drug Development', 'Bioprocessing', 'Research Methods'],
      color: 'bg-red-100'
    },
    {
      id: 5,
      name: 'Environmental Science and Renewable Energy',
      category: 'science',
      duration: '2 years',
      university: 'University of Limerick',
      description: 'Program focusing on sustainability and renewable energy solutions.',
      icon: '🌱',
      popularity: 'High',
      tuition: '€19,000/year',
      features: ['Renewable Energy', 'Sustainability', 'Environmental Impact'],
      color: 'bg-teal-100'
    },
    {
      id: 6,
      name: 'Digital Marketing and Media Communications',
      category: 'business',
      duration: '1 year',
      university: 'Technological University Dublin',
      description: 'Modern digital marketing program with focus on media communications.',
      icon: '📱',
      popularity: 'High',
      tuition: '€17,000/year',
      features: ['Digital Strategy', 'Social Media', 'Content Marketing'],
      color: 'bg-pink-100'
    },
    {
      id: 7,
      name: 'Engineering',
      category: 'engineering',
      duration: '2 years',
      university: 'National University of Ireland Galway',
      description: 'Advanced engineering program with multiple specialization options.',
      icon: '⚙️',
      popularity: 'High',
      tuition: '€21,000/year',
      features: ['Multiple Disciplines', 'Industry Projects', 'Advanced Technologies'],
      color: 'bg-yellow-100'
    },
    {
      id: 8,
      name: 'Hospitality and Tourism',
      category: 'hospitality',
      duration: '1-2 years',
      university: 'Shannon College of Hotel Management',
      description: 'Comprehensive program in hospitality management and tourism.',
      icon: '🏨',
      popularity: 'High',
      tuition: '€16,000/year',
      features: ['Hotel Management', 'Tourism Development', 'Event Planning'],
      color: 'bg-indigo-100'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Courses' },
    { id: 'technology', name: 'Technology' },
    { id: 'business', name: 'Business' },
    { id: 'science', name: 'Science' },
    { id: 'engineering', name: 'Engineering' },
    { id: 'hospitality', name: 'Hospitality' }
  ];

  const filteredCourses = activeTab === 'all' 
    ? courses 
    : courses.filter(course => course.category === activeTab);

  return (
    <section id="courses" className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              Popular Courses in Ireland
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover world-class education programs that align with your career goals and open doors to global opportunities.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                activeTab === category.id
                  ? 'bg-gradient-to-r from-blue-600 to-green-600 text-white shadow-lg shadow-blue-200'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredCourses.map((course) => (
              <motion.div
                key={course.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative"
                onMouseEnter={() => setHoveredCourse(course.id)}
                onMouseLeave={() => setHoveredCourse(null)}
              >
                <motion.div 
                  whileHover={{ y: -10 }}
                  className={`bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 transition-all duration-300 ${
                    hoveredCourse === course.id ? 'shadow-2xl' : ''
                  }`}
                >
                  {/* Course Header */}
                  <div className={`p-6 ${course.color} relative`}>
                    <div className="absolute top-4 right-4 px-3 py-1 bg-white text-gray-800 text-sm font-medium rounded-full shadow-sm">
                      {course.popularity}
                    </div>
                    <div className="text-5xl mb-4">{course.icon}</div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {course.name}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-4">
                      {course.description}
                    </p>
                    
                    <div className="flex items-center text-sm text-gray-500">
                      <span className="mr-4 flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                        </svg>
                        {course.university}
                      </span>
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                        {course.duration}
                      </span>
                    </div>
                  </div>

                  {/* Course Details */}
                  <div className="p-6">
                    <div className="mb-4">
                      <span className="text-2xl font-bold text-blue-600">
                        {course.tuition}
                      </span>
                    </div>
                    
                    <div className="space-y-3 mb-6">
                      {course.features.map((feature, index) => (
                        <div key={index} className="flex items-center text-sm text-gray-600">
                          <svg className="w-4 h-4 mr-2 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                          </svg>
                          {feature}
                        </div>
                      ))}
                    </div>
                    
                    <motion.button 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-gradient-to-r from-blue-600 to-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:shadow-md transition-all duration-200"
                    >
                      Learn More
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Call to Action */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8 shadow-lg max-w-4xl mx-auto border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Can't find your desired course?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              We have access to hundreds of programs across Ireland's top universities. Our education consultants will help you find the perfect course for your career goals.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <motion.button 
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-md transition-all duration-200"
              >
                Browse All Courses
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="bg-white text-gray-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 border border-gray-200 transition-all duration-200"
              >
                Talk to an Advisor
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PopularCourses;