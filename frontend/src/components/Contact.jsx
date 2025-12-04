import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';


const API_BASE_URL = 'http://localhost:8094/api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Validation functions
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    } else if (formData.name.trim().length > 100) {
      newErrors.name = 'Name must be less than 100 characters';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    } else if (formData.subject.trim().length < 3) {
      newErrors.subject = 'Subject must be at least 3 characters';
    } else if (formData.subject.trim().length > 200) {
      newErrors.subject = 'Subject must be less than 200 characters';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    } else if (formData.message.trim().length > 1000) {
      newErrors.message = 'Message must be less than 1000 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    // Clear status message when user makes changes
    if (status.message) {
      setStatus({ type: '', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      setStatus({ type: 'error', message: 'Please fix the errors above' });
      return;
    }
    
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });
    
    try {
      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      await response.text();
      
      setStatus({ 
        type: 'success', 
        message: 'Thank you for reaching out! Your message has been sent successfully. I\'ll get back to you soon.' 
      });
      
      // Reset form
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
      
      // Clear success message after 5 seconds
      setTimeout(() => {
        setStatus({ type: '', message: '' });
      }, 5000);
      
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus({ 
        type: 'error', 
        message: 'Failed to send message. Please try again or contact me directly via email.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      value: "ankitupadhyay1051@gmail.com",
      link: "mailto:ankitupadhyay1051@gmail.com",
      color: "blue"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      value: "+91 8901144564",
      link: "tel:+918901144564",
      color: "purple"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Location",
      value: "Yamunanagar, Haryana",
      link: null,
      color: "pink"
    }
  ];

  const socialLinks = [
    {
      icon: <Github className="w-6 h-6" />,
      name: "GitHub",
      link: "https://github.com/technical-programmer",
      color: isDarkMode ? "hover:bg-gray-700" : "hover:bg-gray-800 hover:text-white"
    },
    {
      icon: <Linkedin className="w-6 h-6" />,
      name: "LinkedIn",
      link: "https://www.linkedin.com/in/ankit-upadhyay-dev/",
      color: "hover:bg-blue-600 hover:text-white"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      name: "Email",
      link: "mailto:ankitupadhyay1051@gmail.com",
      color: "hover:bg-purple-600 hover:text-white"
    }
  ];

  return (
    <section 
      id="contact" 
      className={`min-h-screen py-20 px-4 relative overflow-hidden transition-colors duration-500 ${
        isDarkMode ? 'bg-gray-900' : 'bg-white'
      }`}
    >
      <div className={`absolute inset-0 transition-colors duration-500 ${
        isDarkMode 
          ? 'bg-gradient-to-b from-black via-gray-900 to-black' 
          : 'bg-gradient-to-b from-gray-50 via-white to-gray-50'
      }`}></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 transition-colors ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Get In <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto rounded-full"></div>
          <p className={`mt-4 max-w-2xl mx-auto transition-colors ${
            isDarkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column - Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className={`text-2xl font-bold mb-6 transition-colors ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>Let's Connect</h3>
              <p className={`mb-8 leading-relaxed transition-colors ${
                isDarkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                I'm always interested in hearing about new projects and opportunities. 
                Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>

              {/* Contact Cards */}
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    className={`p-6 rounded-xl backdrop-blur-sm transition-all duration-300 group border ${
                      isDarkMode 
                        ? 'bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-gray-700/50 hover:border-blue-500/50' 
                        : 'bg-white border-gray-200 hover:border-blue-400 shadow-md hover:shadow-lg'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-lg transition-colors ${
                        isDarkMode 
                          ? `bg-${info.color}-500/10 group-hover:bg-${info.color}-500/20` 
                          : `bg-${info.color}-100 group-hover:bg-${info.color}-200`
                      }`}>
                        <div className={`text-${info.color}-400`}>
                          {info.icon}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h4 className={`text-sm font-semibold mb-1 transition-colors ${
                          isDarkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}>{info.title}</h4>
                        {info.link ? (
                          <a
                            href={info.link}
                            className={`hover:text-blue-400 transition-colors ${
                              isDarkMode ? 'text-white' : 'text-gray-900'
                            }`}
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className={isDarkMode ? 'text-white' : 'text-gray-900'}>{info.value}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className={`text-lg font-semibold mb-4 transition-colors ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>Connect on Social Media</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-4 rounded-xl ${social.color} transition-all duration-300 transform hover:scale-110 hover:shadow-lg border ${
                      isDarkMode 
                        ? 'bg-gray-800/50 border-gray-700/50 hover:border-gray-600' 
                        : 'bg-gray-100 border-gray-300'
                    }`}
                    title={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className={`p-8 rounded-2xl backdrop-blur-sm border transition-colors duration-500 ${
            isDarkMode 
              ? 'bg-gradient-to-br from-gray-800/50 to-gray-900/50 border-gray-700/50' 
              : 'bg-white border-gray-200 shadow-xl'
          }`}>
            <h3 className={`text-2xl font-bold mb-6 transition-colors ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>Send Me a Message</h3>
            
            {status.type === 'success' ? (
              <div className="flex flex-col items-center justify-center py-12">
                <CheckCircle className="w-16 h-16 text-green-400 mb-4" />
                <h4 className={`text-xl font-semibold mb-2 transition-colors ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>Message Sent!</h4>
                <p className={`text-center transition-colors ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>{status.message}</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className={`block text-sm font-medium mb-2 transition-colors ${
                    isDarkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={`w-full px-4 py-3 rounded-lg focus:outline-none transition-colors border ${
                      errors.name 
                        ? 'border-red-500 focus:border-red-500' 
                        : 'focus:border-blue-500'
                    } ${
                      isDarkMode 
                        ? 'bg-gray-900/50 border-gray-700 text-white disabled:bg-gray-900/30' 
                        : 'bg-gray-50 border-gray-300 text-gray-900 disabled:bg-gray-100'
                    } disabled:cursor-not-allowed`}
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-500 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className={`block text-sm font-medium mb-2 transition-colors ${
                    isDarkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={`w-full px-4 py-3 rounded-lg focus:outline-none transition-colors border ${
                      errors.email 
                        ? 'border-red-500 focus:border-red-500' 
                        : 'focus:border-blue-500'
                    } ${
                      isDarkMode 
                        ? 'bg-gray-900/50 border-gray-700 text-white disabled:bg-gray-900/30' 
                        : 'bg-gray-50 border-gray-300 text-gray-900 disabled:bg-gray-100'
                    } disabled:cursor-not-allowed`}
                    placeholder="your.email@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-500 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="subject" className={`block text-sm font-medium mb-2 transition-colors ${
                    isDarkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={`w-full px-4 py-3 rounded-lg focus:outline-none transition-colors border ${
                      errors.subject 
                        ? 'border-red-500 focus:border-red-500' 
                        : 'focus:border-blue-500'
                    } ${
                      isDarkMode 
                        ? 'bg-gray-900/50 border-gray-700 text-white disabled:bg-gray-900/30' 
                        : 'bg-gray-50 border-gray-300 text-gray-900 disabled:bg-gray-100'
                    } disabled:cursor-not-allowed`}
                    placeholder="What's this about?"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-sm text-red-500 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className={`block text-sm font-medium mb-2 transition-colors ${
                    isDarkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    rows="5"
                    className={`w-full px-4 py-3 rounded-lg focus:outline-none transition-colors resize-none border ${
                      errors.message 
                        ? 'border-red-500 focus:border-red-500' 
                        : 'focus:border-blue-500'
                    } ${
                      isDarkMode 
                        ? 'bg-gray-900/50 border-gray-700 text-white disabled:bg-gray-900/30' 
                        : 'bg-gray-50 border-gray-300 text-gray-900 disabled:bg-gray-100'
                    } disabled:cursor-not-allowed`}
                    placeholder="Your message here..."
                  ></textarea>
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-500 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.message}
                    </p>
                  )}
                  <p className={`mt-1 text-sm ${
                    isDarkMode ? 'text-gray-500' : 'text-gray-600'
                  }`}>
                    {formData.message.length}/1000 characters
                  </p>
                </div>

                {/* Error Status */}
                {status.type === 'error' && (
                  <div className="p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 flex items-start">
                    <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 mr-3 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-red-700 dark:text-red-300">{status.message}</p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-white disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;