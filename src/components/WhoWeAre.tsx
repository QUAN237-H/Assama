"use client";
import React from "react";
import Image from "next/image";
import { IoArrowForward } from "react-icons/io5";
import { motion } from "framer-motion";

function WhoWeAre() {
  return (
    <div className="w-full  mx-auto bg-white py-16 lg:py-24 max-w-[1700px]">
      <div className=" md:px-6  ">
        {/* About Us Label */}
        <motion.div 
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <button className="border border-[#1e3a8a] text-[#1e3a8a] px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#1e3a8a] hover:text-white transition-colors">
            About Us
          </button>
        </motion.div>

        {/* Text Content Section - Top */}
        <div className="mb-12 lg:mb-16">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Left Side - Title */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {/* Title with decorative icons */}
              <div className="flex items-center gap-3 mb-6">
                <h2 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900">
                  Who We Are
                </h2>
                <div className="flex gap-2">
                  <div className="w-3 h-3 border-2 border-[#1e3a8a] rotate-45"></div>
                  <div className="w-3 h-3 border-2 border-[#1e3a8a] rotate-45"></div>
                </div>
              </div>
            </motion.div>

            {/* Right Side - Description and Button */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Description */}
              <motion.p 
                className="text-lg lg:text-xl text-gray-700 leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                Assama is an international business services company providing global solutions in import–export, China sourcing, logistics support, business consulting, marketing training, and educational assistance. We operate across China, France, and Cameroon, serving entrepreneurs, SMEs, and individuals looking to scale internationally.
              </motion.p>

              {/* Learn More Button */}
              <motion.button 
                className="border border-[#1e3a8a] text-[#1e3a8a] px-6 py-3 rounded-lg font-medium hover:bg-[#1e3a8a] hover:text-white transition-colors flex items-center gap-2 w-fit"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                Learn More
                <IoArrowForward size={18} />
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Image and Stats Section - Below */}
        <div className="grid lg:grid-cols-[65%_20%_15%] gap-3 h-[400px] lg:h-[500px]">
          {/* Team Image */}
          <motion.div 
            className="w-full h-full rounded-2xl overflow-hidden relative"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Image
              src="https://img.freepik.com/free-photo/medium-shot-people-travel-agency-office_23-2150801457.jpg?t=st=1770579310~exp=1770582910~hmac=885dd5c77c4b2fc7dcffa859a77d9d993d4e89e140b48ca7e4b7d9239681aa60&w=1480"
              alt="Assama Team"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 65vw"
            />
          </motion.div>

          {/* Statistics Cards */}
          <div className="grid grid-rows-2 gap-1 h-full">
            {/* Projects Completed */}
            <motion.div 
              className="bg-[#1e3a8a] rounded-2xl p-6 lg:p-8 text-white flex flex-col justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <div className="text-5xl lg:text-6xl font-bold mb-2">120+</div>
              <div className="text-lg lg:text-xl font-medium">Projects Completed</div>
            </motion.div>

            {/* Years of Experience */}
            <motion.div 
              className="bg-[#1e3a8a] rounded-2xl p-6 lg:p-8 text-white flex flex-col justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <div className="text-5xl lg:text-6xl font-bold mb-2">5+</div>
              <div className="text-lg lg:text-xl font-medium">Years of Experience</div>
            </motion.div>
          </div>
          <div className="grid grid-rows-1 gap-4 h-full">
            {/* Global Reach */}
            <motion.div 
              className="bg-[#1e3a8a] rounded-2xl p-6 lg:p-8 text-white flex flex-col justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <div className="text-5xl lg:text-6xl font-bold mb-2">3</div>
              <div className="text-lg lg:text-xl font-medium">Continents Served</div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WhoWeAre;
