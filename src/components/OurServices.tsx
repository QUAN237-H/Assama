"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import { motion } from "framer-motion";

const services = [
    {
      title: "IMPORT-EXPORT JOURNEY",
      subtitle: "Import-Export Journey",
      description: "Accompaniement (make one or more containers of 20 feet or 40 feet). Carry out the inspection goods in China. Gather small packages. Purchases and sales.",
      image: "https://img.freepik.com/free-photo/logistics-transportation-container-cargo-ship-cargo-plane-with-working-crane-bridge-shipyard-sunrise-logistic-import-export-transport-industry-background-ai-generative_123827-24177.jpg?t=st=1770579560~exp=1770583160~hmac=cec16c10626528442828f8249b1964065ff8d4befa1556e5432a8945f96c4317&w=1480"
    },
    {
      title: "ÉTUDES & INVITATIONS",
      subtitle: "Study & Invitations",
      description: "Études en Chine (avec une bourse du gouvernement chinois). Invitation en Chine (visite en Chine à des fins professionnelles ou particulières).",
      image: "https://img.freepik.com/free-photo/warehouse-inspector-checks-inventory_482257-75338.jpg?t=st=1770579639~exp=1770583239~hmac=54c140c42eaee647ff5ec13967c64a660d1d030f3e0a8e6d10097705c9cb4d24&w=1480"
    },
    {
      title: "FORMATION ET ACCOMPAGNEMENT",
      subtitle: "Training & Support",
      description: "Accompagnement (développement de votre entreprise, réalisation de vos projets). Formation (stratégies marketing).",
      image: "https://img.freepik.com/free-photo/african-american-people-looking-supplies-list-pc-working-with-computer-check-inventory-logistics-employees-organizing-merchandise-shelves-warehouse-space-handheld-shot_482257-63029.jpg?t=st=1770579698~exp=1770583298~hmac=8ed20e2b054a3866ab82cfcc116b5e028f8bd9665e20f98c3ba7baa6c6cf4af7&w=1480"
    }
  ];

function OurServices() {
  const [activeIndex, setActiveIndex] = useState(0); // Start with first card active
  const [isTextVisible, setIsTextVisible] = useState(false);
  const [isRightSectionVisible, setIsRightSectionVisible] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-rotate carousel
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setIsTextVisible(false);
      setIsRightSectionVisible(false);
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % services.length);
        setIsTextVisible(true);
        setIsRightSectionVisible(true);
      }, 300);
    }, 5000); // Change card every 5 seconds

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  // Fade in text and right section when card becomes active
  useEffect(() => {
    setIsTextVisible(false);
    setIsRightSectionVisible(false);
    const timer = setTimeout(() => {
      setIsTextVisible(true);
      setIsRightSectionVisible(true);
    }, 300);
    return () => clearTimeout(timer);
  }, [activeIndex]);

  const servicesList = services;

  const testimonials = [
    {
      title: "Seamless Import-Export Journey!",
      text: "Assama's import-export service made our international trade effortless. Their expertise in handling containers, inspections, and logistics saved us time and money."
    },
    {
      title: "Successful Study & Business Visits!",
      text: "The study in China program and business invitation services opened incredible opportunities. Their guidance through scholarships and visa processes was invaluable."
    },
    {
      title: "Strategic Growth & Training!",
      text: "Their business development support and marketing training provided the insights we needed. We've seen significant growth thanks to their strategic guidance."
    }
  ];


  const nextTestimonial = () => {
    // Clear interval when manually navigating
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsTextVisible(false);
    setIsRightSectionVisible(false);
    setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % services.length);
      setIsTextVisible(true);
      setIsRightSectionVisible(true);
    }, 300);
  };

  const prevTestimonial = () => {
    // Clear interval when manually navigating
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsTextVisible(false);
    setIsRightSectionVisible(false);
    setTimeout(() => {
      setActiveIndex((prev) => (prev - 1 + services.length) % services.length);
      setIsTextVisible(true);
      setIsRightSectionVisible(true);
    }, 300);
  };

  const handleCardClick = (index: number) => {
    if (index !== activeIndex) {
      // Clear interval when clicking a card
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      setIsTextVisible(false);
      setIsRightSectionVisible(false);
      setTimeout(() => {
        setActiveIndex(index);
        setIsTextVisible(true);
        setIsRightSectionVisible(true);
      }, 300);
    }
  };

  return (
    <div className="w-full py-16 lg:py-24 relative overflow-hidden">
      <div className="w-full mx-auto max-w-[1700px] px-4 md:px-6 relative" style={{ zIndex: 10 }}>
        {/* Section Heading */}
        <div className="mb-12 lg:mb-16">
          <motion.div 
            className="flex items-center gap-3 mb-4"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900">
              Our Services
            </h2>
            <div className="flex gap-2">
              <div className="w-3 h-3 border-2 border-[#1e3a8a] rotate-45"></div>
              <div className="w-3 h-3 border-2 border-[#1e3a8a] rotate-45"></div>
            </div>
          </motion.div>
          <motion.p 
            className="text-lg lg:text-xl text-gray-600 max-w-4xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Comprehensive global business solutions to help you succeed internationally. From import-export logistics to business consulting and educational opportunities.
          </motion.p>
        </div>

        {/* Main Layout - Flex */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
          {/* Left Section - Expanding Cards */}
          <motion.div 
            className="w-full lg:w-[65%] lg:flex-[65]"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="exp-wrapper flex justify-center items-center h-[600px]">
              <div className="ue_options flex items-center justify-center min-w-[200px] w-full h-full gap-2">
                {servicesList.map((service, index) => {
                  const isActive = activeIndex === index;
                  return (
                    <div
                      key={index}
                      className={`ue_option relative overflow-hidden cursor-pointer transition-all duration-500 rounded-2xl ${
                        isActive ? "active flex-grow-[10000]" : ""
                      }`}
                      style={{
                        minWidth: isActive ? "400px" : "100px",
                        height: "100%"
                      }}
                      onClick={() => handleCardClick(index)}
                    >
                      {/* Background Image */}
                      <div className="absolute inset-0">
                        <Image
                          src={service.image || "/image/service-placeholder.jpg"}
                          alt={service.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      </div>
                      
                      {/* Shadow Overlay - stronger at bottom */}
                      <div className="ue_shadow absolute bottom-0 left-0 right-0 h-[60%] bg-gradient-to-t from-black/80 via-black/50 to-transparent transition-all duration-500"></div>
                      
                      {/* Label Content */}
                      <div className={`ue_label absolute inset-0 z-10 p-6 ${
                        isActive ? "flex items-end justify-start" : "flex items-center justify-center"
                      }`}>
                        {/* Main Title - Vertical when collapsed */}
                        {!isActive && (
                          <div
                            className="ue_main text-white font-bold text-sm tracking-wider whitespace-nowrap"
                            style={{
                              writingMode: "vertical-rl",
                              textOrientation: "mixed"
                            }}
                          >
                            {service.title.toUpperCase()}
                          </div>
                        )}
                        
                        {/* Expanded Content - Bottom */}
                        {isActive && (
                          <div className={`ue_sub w-full p-6 lg:p-8 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-4 transition-opacity duration-500 ${
                            isTextVisible ? "opacity-100" : "opacity-0"
                          }`}>
                            {/* Text Content - Bottom Left */}
                            <div className="flex-1 text-white">
                              <h3 className="text-2xl lg:text-[40px] font-bold mb-2 animate-fade-in">
                                {service.subtitle}
                              </h3>
                              <h4 className="text-xs lg:text-[30px] text-white/80 uppercase italic mb-3 animate-fade-in text-left" style={{ animationDelay: "0.1s" }}>
                                {service.title}
                              </h4>
                              <div className="w-12 h-px bg-white mb-4 animate-fade-in" style={{ animationDelay: "0.2s" }}></div>
                              <p className="text-white/90 text-sm lg:text-base leading-relaxed max-w-md animate-fade-in text-left" style={{ animationDelay: "0.3s" }}>
                                {service.description}
                              </p>
                            </div>
                            
                            {/* Button - Bottom Right */}
                            <div className="flex-shrink-0 animate-fade-in" style={{ animationDelay: "0.4s" }}>
                              <button className="border-2 border-white text-white px-6 py-3 rounded-full font-medium hover:bg-white hover:text-black transition-colors whitespace-nowrap">
                                Learn More
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Section - Counter, Heading, Testimonial, Navigation */}
          <motion.div 
            className={`flex flex-col w-full lg:w-[35%] lg:flex-[35] transition-opacity duration-500 ${
              isRightSectionVisible ? "opacity-100" : "opacity-0"
            }`}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {/* Counter */}
            <motion.div 
              className="flex items-center gap-2 text-3xl lg:text-4xl font-bold text-gray-900 mb-6"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: 0.4 }}
            >
              <span>{String(activeIndex + 1).padStart(2, "0")}</span>
              <span>/</span>
              <span>{String(servicesList.length).padStart(2, "0")}</span>
            </motion.div>

            {/* Heading */}
            <motion.h2 
              className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              Experience <br />the best services
            </motion.h2>

            {/* Testimonial Box */}
            <motion.div 
              className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm flex-1 relative mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <div className="text-6xl text-black/20 absolute top-4 left-4 font-serif">"</div>
              <div className="relative z-10">
                <h3 className="text-xl font-bold italic text-gray-900 mb-4">
                  {testimonials[activeIndex].title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {testimonials[activeIndex].text}
                </p>
              </div>
            </motion.div>

            {/* Navigation Arrows */}
            <motion.div 
              className="flex gap-4"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: 0.7 }}
            >
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full border-2 border-gray-400 flex items-center justify-center hover:bg-gray-400 hover:text-white transition-colors text-gray-600"
              >
                <IoChevronBack size={20} />
              </button>
              <button
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full border-2 border-gray-400 flex items-center justify-center hover:bg-gray-400 hover:text-white transition-colors text-gray-600"
              >
                <IoChevronForward size={20} />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default OurServices;
