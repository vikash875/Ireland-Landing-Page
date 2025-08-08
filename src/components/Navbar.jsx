import { useState, useEffect, useRef } from "react";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = document.querySelectorAll("section[id]");
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        if (
          window.scrollY >= sectionTop &&
          window.scrollY < sectionTop + sectionHeight
        ) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Courses", href: "#courses" },
    { name: "Why Ireland", href: "#why-ireland" },
    { name: "Universities", href: "#universities" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "FAQ", href: "#faq" },
  ];

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      window.scrollTo({
        top: section.offsetTop - (navRef.current?.offsetHeight || 0),
        behavior: "smooth",
      });
    }
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const sectionId = href.replace("#", "");
    scrollToSection(sectionId);
    setIsMobileMenuOpen(false);
  };

  const handleApplyNowClick = () => {
    scrollToSection("home"); // Scroll to home section where the registration form is located
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg py-0 border-b border-gray-100"
          : "bg-white/90 backdrop-blur-sm shadow-sm py-1"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo with enhanced styling */}
          <div
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => scrollToSection("home")}
          >
            <div className="w-12 h-12 bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:rotate-6">
              <img
                src={logo}
                alt="Study in Ireland Logo"
                className="w-8 h-8 object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl text-gray-800 leading-tight">
                Study In Ireland
              </span>
              <span className="text-xs text-emerald-600 font-medium">
                Your Gateway to Europe
              </span>
            </div>
          </div>

          {/* Desktop Navigation with active state */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const sectionId = item.href.replace("#", "");
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative px-4 py-2 font-medium transition-all duration-200 ${
                    activeSection === sectionId
                      ? "text-emerald-600 font-semibold"
                      : "text-gray-600 hover:text-emerald-500"
                  }`}
                >
                  {item.name}
                  {activeSection === sectionId && (
                    <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-5/6 h-0.5 bg-emerald-500 rounded-full"></span>
                  )}
                </a>
              );
            })}
            <button
              onClick={handleApplyNowClick}
              className="ml-4 bg-gradient-to-r from-emerald-600 to-emerald-400 text-white px-6 py-2 rounded-lg font-medium hover:from-emerald-700 hover:to-emerald-500 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center space-x-2"
            >
              <span>Apply Now</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </button>
          </div>

          {/* Mobile menu button with animation */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors duration-200"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-emerald-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-gray-700"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation with enhanced styling */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-lg rounded-lg mt-2 shadow-xl overflow-hidden transition-all duration-300 border border-gray-100">
            <div className="px-2 pt-2 pb-4 space-y-1">
              {navItems.map((item) => {
                const sectionId = item.href.replace("#", "");
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`flex items-center px-4 py-3 rounded-md font-medium transition-colors duration-200 ${
                      activeSection === sectionId
                        ? "bg-emerald-50 text-emerald-600"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {activeSection === sectionId && (
                      <span className="w-1.5 h-5 bg-emerald-500 rounded-full mr-3"></span>
                    )}
                    <span
                      className={activeSection === sectionId ? "ml-1" : "ml-4"}
                    >
                      {item.name}
                    </span>
                  </a>
                );
              })}
              <button
                onClick={handleApplyNowClick}
                className="w-full mt-2 bg-gradient-to-r from-emerald-600 to-emerald-400 text-white px-6 py-3 rounded-lg font-medium hover:from-emerald-700 hover:to-emerald-500 transition-all duration-300 shadow-md flex items-center justify-center space-x-2"
              >
                <span>Apply Now</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
