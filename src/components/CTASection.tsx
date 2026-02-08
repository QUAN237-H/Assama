"use client";
import React from "react";
import Button from "./Button";
import Image from "next/image";
import { motion } from "framer-motion";

function CTASection() {
  return (
    <div className="w-full bg-white py-16 lg:py-24 relative">
      <div className="w-full mx-auto max-w-[1700px] px-4 md:px-6">
        {/* CTA Card - Overlaps Footer */}
        <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl relative z-10 -mb-24 lg:-mb-32">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            {/* Left Side - Main CTA Content */}
            <div className="flex-1">
              <motion.h2 
                className="text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-3"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
              >
                Let's Work Together!
              </motion.h2>
              <motion.p 
                className="text-lg lg:text-xl text-gray-700 mb-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                Book a Free Consultation.
              </motion.p>
              <motion.p 
                className="text-base lg:text-lg text-gray-600 mb-6 max-w-2xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Partner with Assama for comprehensive global business solutions. Whether you need import-export services, China sourcing, logistics support, or business consulting, we're here to help your company scale internationally. Get started today with a free consultation and discover how we can support your business growth across China, France, and Cameroon.
              </motion.p>
              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Button text="Book a Free Consultation" circleBgColor="black" arrowColor="white" />
                <Button text="Portfolio" circleBgColor="black" arrowColor="white" />
              </motion.div>
            </div>

            {/* Right Side - Image */}
            <motion.div 
              className="flex-shrink-0 w-full lg:w-auto"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="relative w-full lg:w-96 h-64 lg:h-80">
                <Image
                  src="/image/International-Shipping--Streamline-Milano.png"
                  alt="International Shipping"
                  fill
                  className="object-contain"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CTASection;
