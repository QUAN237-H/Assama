"use client";
import React, { useState, useEffect, useRef } from "react";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import { GiWorld } from "react-icons/gi";
import { motion } from "framer-motion";
import Button from "./Button";

const globalReachContent = [
  {
    title: "Global Reach",
    description: "Operating across three continents with proven expertise in:",
    items: [
      "Import-Export Logistics (20ft/40ft containers)",
      "China Product Sourcing & Inspection",
      "Business Consulting & Training",
      "Study in China Programs"
    ]
  },
  {
    title: "Expert Services",
    description: "Comprehensive solutions for your international business needs:",
    items: [
      "Container Shipping & Logistics Management",
      "Product Quality Control & Inspection",
      "Strategic Business Development",
      "Educational Opportunities in China"
    ]
  },
  {
    title: "Trusted Partner",
    description: "Why businesses choose us for their global expansion:",
    items: [
      "10+ Years of International Experience",
      "Multi-Continent Operations",
      "End-to-End Service Support",
      "Proven Track Record of Success"
    ]
  }
];

function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isContentVisible, setIsContentVisible] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-rotate carousel
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setIsContentVisible(false);
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % globalReachContent.length);
        setIsContentVisible(true);
      }, 300);
    }, 5000); // Change content every 5 seconds

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const nextContent = () => {
    // Clear interval when manually navigating
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsContentVisible(false);
    setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % globalReachContent.length);
      setIsContentVisible(true);
    }, 300);
  };

  const prevContent = () => {
    // Clear interval when manually navigating
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsContentVisible(false);
    setTimeout(() => {
      setActiveIndex((prev) => (prev - 1 + globalReachContent.length) % globalReachContent.length);
      setIsContentVisible(true);
    }, 300);
  };

  const currentContent = globalReachContent[activeIndex];

  return (
    <div className="w-full relative max-w-[1700px] mx-auto">
      {/* Large Rounded Container */}
      <div className="bg-white rounded-3xl overflow-hidden relative min-h-[600px] lg:min-h-[700px]">
        {/* Video Background */}
        <div className="absolute inset-0">
          <video
            src="/video/file.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 h-full min-h-[600px] lg:min-h-[700px] flex flex-col lg:flex-row">
          {/* Left Side - Text Content */}
          <div className="flex-1 flex flex-col justify-center px-8 lg:px-16 py-12 lg:py-16">
            <motion.h1 
              className="text-4xl lg:text-[100px]  font-bold text-white leading-25 mb-6 max-w-2xl"
              initial={{ opacity: 0, x: -100, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              Your Trusted Partner for Global Business Solutions
            </motion.h1>
            <motion.p 
              className="text-lg lg:text-xl text-gray-200 mb-8 max-w-xl leading-relaxed"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              Expert import-export services, China sourcing, logistics support, and business consulting to help your company scale internationally across China, France, and Cameroon.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <Button text="Book Free Consultation" />
            </motion.div>
          </div>

          
        </div>
        
      </div>
      <motion.div 
        className="flex-shrink-0 rounded-tl-2xl   border-20 bg-white border-white  absolute  -right-8 -bottom-10 box flex items-end lg:items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
            <div className="bg-[#1e3a8a] rounded-2xl  sp-6 lg:p-8 max-w-md w-full">
                    {/* Card Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center text-white">
                          <GiWorld size={24} className="text-white" />
                        </div>
                        <span className="text-white font-semibold text-lg">{currentContent.title}</span>
                      </div>
                <div className="flex gap-2">
                  <button 
                    onClick={prevContent}
                    className="w-8 h-8 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <IoChevronBack size={16} />
                  </button>
                  <button 
                    onClick={nextContent}
                    className="w-8 h-8 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <IoChevronForward size={16} />
                  </button>
                </div>
              </div>
              
              {/* Card Body */}
              <div className={`space-y-3 transition-opacity duration-300 ${
                isContentVisible ? "opacity-100" : "opacity-0"
              }`}>
                <p className="text-white text-sm leading-relaxed font-medium">
                  {currentContent.description}
                </p>
                <ul className="text-gray-200 text-sm space-y-2">
                  {currentContent.items.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-white mt-1">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
    </div>
  );
}

export default Hero;