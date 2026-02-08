"use client";
import React from "react";
import Button from "./Button";
import { motion } from "framer-motion";

function VideoSection() {
  return (
    <div className="w-full relative overflow-hidden bg-[#1e3a8a]">
      <div className="w-full mx-auto max-w-0px] x-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Video */}
          <motion.div 
            className="w-full aspect-video rounded-2xl overflow-hidden bg-gray-900 relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <iframe
              src="https://www.youtube.com/embed/EdfokxuN-_U?autoplay=1&mute=1&controls=1&loop=1&playsinline=1&playlist=EdfokxuN-_U&enablejsapi=1"
              className="w-full h-full"
              allow="autoplay; encrypted-media"
              allowFullScreen
              title="Assama Video"
            />
          </motion.div>

          {/* Right Side - Content */}
          <div className="space-y-6 lg:space-y-8 pl-4 lg:pl-8">
            <motion.h2 
              className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Expand your vision
            </motion.h2>
            
            <motion.p 
              className="text-lg lg:text-xl text-white/90 leading-relaxed max-w-3xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Discover the fascinating world of Digital Prosperity dedicated to e-commerce, strategic marketing, inspiring entrepreneurship and wise investments. Immerse yourself in cutting-edge training, receive practical advice to maximize your online presence, explore innovative business strategies and find the motivation to achieve your financial goals. Join us on a digital journey to success and prosperity in the e-commerce era.
            </motion.p>

            <motion.div 
              className="pt-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Button text="Get Started" circleBgColor="black" arrowColor="white"  variant="white"/>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VideoSection;
