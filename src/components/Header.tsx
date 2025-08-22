import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigationItems = [
    {
      name: "Product",
      href: "#features",
      hasDropdown: true,
      dropdownItems: [
        { name: "Features", href: "#features" },
        { name: "Analytics", href: "#analytics" },
        { name: "Security", href: "#security" },
        { name: "Integrations", href: "#integrations" },
      ],
    },
    {
      name: "Solutions",
      href: "#solutions",
      hasDropdown: true,
      dropdownItems: [
        { name: "Enterprise", href: "#enterprise" },
        { name: "Startups", href: "#startups" },
        { name: "Agencies", href: "#agencies" },
        { name: "Developers", href: "#developers" },
      ],
    },
    { name: "Pricing", href: "#pricing" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  const headerVariants = {
    initial: { y: -100, opacity: 0 },
    animate: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" as const }
    },
    scrolled: {
      backgroundColor: "rgba(255, 255, 255, 0.95)",
      backdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(0, 0, 0, 0.1)",
      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
    },
  };

    return (
     <header
       className={`fixed top-0 left-0 right-0 z-[9999] transition-all duration-300 w-full bg-white shadow-lg ${
         isScrolled ? "bg-white/95 backdrop-blur-xl border-b border-gray-200/50" : "bg-white/90 backdrop-blur-xl border-b border-gray-200/30"
       }`}
       style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999 }}
     >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-12 sm:h-14 lg:h-16">
          {/* Logo */}
          <motion.div
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 bg-gradient-to-br from-primary to-primary-glow rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs sm:text-sm lg:text-lg">H</span>
              </div>
                             <span className={`font-bold text-base sm:text-lg lg:text-xl ${isScrolled ? "text-gray-900" : "text-gray-900"}`}>
                 Horizon
               </span>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <div key={item.name} className="relative">
                {item.hasDropdown ? (
                  <div
                    onMouseEnter={() => setActiveDropdown(item.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                                         <button
                       className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all duration-200 hover:bg-gray-100/50 ${
                         isScrolled ? "text-gray-700 hover:text-gray-900" : "text-gray-900 hover:text-gray-700"
                       }`}
                     >
                      <span>{item.name}</span>
                      <motion.div
                        animate={{ rotate: activeDropdown === item.name ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </motion.div>
                    </button>
                    
                    <AnimatePresence>
                      {activeDropdown === item.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-200/50 backdrop-blur-xl"
                        >
                          <div className="py-2">
                            {item.dropdownItems?.map((dropdownItem) => (
                              <a
                                key={dropdownItem.name}
                                href={dropdownItem.href}
                                className="block px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-50 transition-colors duration-200"
                              >
                                {dropdownItem.name}
                              </a>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                                 ) : (
                   <a
                     href={item.href}
                     className={`px-3 py-2 rounded-lg transition-all duration-200 hover:bg-gray-100/50 ${
                       isScrolled ? "text-gray-700 hover:text-gray-900" : "text-gray-900 hover:text-gray-700"
                     }`}
                   >
                     {item.name}
                   </a>
                 )}
              </div>
            ))}
          </nav>

                     {/* CTA Buttons */}
           <div className="hidden lg:flex items-center space-x-4">
             <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
               <Button variant="ghost" className={isScrolled ? "text-gray-700" : "text-gray-900"}>
                 Sign In
               </Button>
             </motion.div>
             <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
               <Button className="bg-primary hover:bg-primary/90 text-white">
                 Get Started
               </Button>
             </motion.div>
           </div>

                     {/* Mobile Menu Button */}
           <motion.button
             className="lg:hidden p-2 rounded-lg transition-colors duration-200 hover:bg-gray-100/50"
             whileHover={{ scale: 1.05 }}
             whileTap={{ scale: 0.95 }}
             onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
           >
                           {isMobileMenuOpen ? (
                <X className={`w-5 h-5 sm:w-6 sm:h-6 ${isScrolled ? "text-gray-700" : "text-gray-900"}`} />
              ) : (
                <Menu className={`w-5 h-5 sm:w-6 sm:h-6 ${isScrolled ? "text-gray-700" : "text-gray-900"}`} />
              )}
           </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-white/95 backdrop-blur-xl rounded-xl mt-1 sm:mt-2 mb-2 sm:mb-4 border border-gray-200/50"
            >
              <div className="py-3 sm:py-4 px-3 sm:px-4 space-y-3 sm:space-y-4">
                {navigationItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    {item.hasDropdown ? (
                      <div>
                        <button
                          onClick={() => setActiveDropdown(activeDropdown === item.name ? null : item.name)}
                          className="flex items-center justify-between w-full px-3 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                        >
                          <span>{item.name}</span>
                          <motion.div
                            animate={{ rotate: activeDropdown === item.name ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <ChevronDown className="w-4 h-4" />
                          </motion.div>
                        </button>
                        <AnimatePresence>
                          {activeDropdown === item.name && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3 }}
                              className="ml-4 mt-2 space-y-2"
                            >
                              {item.dropdownItems?.map((dropdownItem) => (
                                <a
                                  key={dropdownItem.name}
                                  href={dropdownItem.href}
                                  className="block px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                                  onClick={() => setIsMobileMenuOpen(false)}
                                >
                                  {dropdownItem.name}
                                </a>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <a
                        href={item.href}
                        className="block px-3 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.name}
                      </a>
                    )}
                  </motion.div>
                ))}
                <div className="pt-3 sm:pt-4 border-t border-gray-200 space-y-2 sm:space-y-3">
                  <Button variant="ghost" className="w-full justify-start text-gray-700">
                    Sign In
                  </Button>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white">
                    Get Started
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
                 </AnimatePresence>
       </div>
     </header>
   );
};

export default Header;
