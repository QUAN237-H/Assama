"use client";
import React from "react";
import Button from "./Button";
import { GiWorld } from "react-icons/gi";
import { HiSupport } from "react-icons/hi";
import { MdSecurity, MdVerified, MdLock, MdSchool } from "react-icons/md";
import { motion } from "framer-motion";

function WhyChooseUs() {
  const features = [
    {
      icon: "⚖️",
      title: "Competitive Pricing",
      description: "Experience quality without breaking the bank—we offer fair and competitive pricing."
    },
    {
      icon: "🏆",
      title: "Certified Experts",
      description: "Choose Assama for proven excellence backed by certified professionals."
    },
    {
      icon: "📋",
      title: "Easy Financing",
      description: "Don't let budget constraints stop you—explore our hassle-free **Financing** options."
    },
    {
      icon: "⭐",
      title: "100% Satisfaction",
      description: "Don't just take our word for it—**see** what our clients say about Assama."
    }
  ];

  return (
    <div className="w-full mx-auto bg-white py-16 lg:py-24 max-w-[1700px]">
      <div className="px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left Section */}
          <div className="flex-1">
            <motion.p 
              className="text-gray-500 text-sm mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
            >
              /Why Choose Us?
            </motion.p>
            <motion.div 
              className="flex items-center gap-3 mb-6"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
                Why Choose
                
                Assama
              </h2>
              <div className="flex gap-2">
                <div className="w-3 h-3 border-2 border-[#1e3a8a] rotate-45"></div>
                <div className="w-3 h-3 border-2 border-[#1e3a8a] rotate-45"></div>
              </div>
            </motion.div>
            <motion.div 
              className="text-lg text-gray-600 mb-8 max-w-xl leading-relaxed space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: 0.3 }}
              >
                For over a decade, we've been a proud service provider, earning and maintaining the trust of businesses globally across China, France, Cameroon, and surrounding areas.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: 0.4 }}
              >
                Our commitment to excellence has made us a trusted partner for companies seeking reliable import-export solutions, strategic business consulting, and seamless international operations.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: 0.5 }}
              >
                We understand the complexities of global trade and have built a reputation for delivering results that exceed expectations, helping businesses expand their reach and achieve sustainable growth in international markets.
              </motion.p>
            </motion.div>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <Button text="CALL NOW" circleBgColor="black" arrowColor="white" />
              <Button text="BOOK FREE ESTIMATE" circleBgColor="black" arrowColor="white" />
            </motion.div>
          </div>

          {/* Right Section - Features Flex */}
          <div className="flex-1 pt-8 md:pt-12">
            <div className="pl-8 lg:pl-12 relative">
              <div className="flex flex-col md:flex-row gap-0">
                {/* Left Column */}
                <div className="flex flex-col flex-1 md:border-r md:pr-8 border-r border-gray-200 md:mr-4">
                  {/* Top Left Box */}
                  <motion.div 
                    className="pb-8"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    <div className="w-16 h-16 mb-4 flex items-center justify-center">
                      <GiWorld size={48} className="text-[#1e3a8a]" />
                    </div>
                    <h3 className="text-[40px] font-bold text-gray-900 mb-3">
                      We are international.
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-8">
                      No matter where you are, we have what you need. With our global network spanning China, France, Cameroon, and beyond, we deliver world-class services wherever your business operates.
                    </p>
                    {/* Border under box - not full width */}
                    <div 
                      className="bg-gray-300 mx-8"
                      style={{
                        height: '3px'
                      }}
                    />
                  </motion.div>

                  {/* Bottom Left Box */}
                  <motion.div 
                    className="pb-8 relative"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                  >
                    <div className="w-16 h-16 mb-4 flex items-center justify-center">
                      <HiSupport size={48} className="text-[#1e3a8a]" />
                    </div>
                    <h3 className="text-[40px] font-bold text-gray-900 mb-3">
                      We value our clients.
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Constant assistance. Your success is our priority, and we're committed to providing unwavering support throughout your business journey. Share your concerns with us, 24/7. Our dedicated team is always ready to address your questions and guide you toward achieving your goals.
                    </p>
                  </motion.div>
                </div>

                {/* Right Column */}
                <div className="flex flex-col flex-1 md:pl-8 md:ml-4">
                  {/* Top Right Box */}
                  <motion.div 
                    className="pb-8" 
                    style={{ marginTop: '-6rem', marginLeft: '-33px' }}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                  >
                    <div className="w-16 h-16 mb-4 flex items-center justify-center">
                      <MdSecurity size={48} className="text-[#1e3a8a]" />
                    </div>
                    <h3 className="text-[40px] font-bold text-gray-900 mb-3">
                      We value,
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-8">
                      Quality, Guarantee, Security and Expertise. We deliver excellence with comprehensive guarantees, enterprise-grade security, and years of proven experience.
                    </p>
                    {/* Border under box - not full width */}
                    <div 
                      className="bg-gray-300 mx-8"
                      style={{
                        height: '3px'
                      }}
                    />
                  </motion.div>

                  {/* Bottom Right Box */}
                  <motion.div 
                    className="pb-8 relative" 
                    style={{ marginLeft: '-33px' }}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                  >
                    <div className="w-16 h-16 mb-4 flex items-center justify-center">
                      <MdVerified size={48} className="text-[#1e3a8a]" />
                    </div>
                    <h3 className="text-[40px] font-bold text-gray-900 mb-3">
                      Guaranteed Satisfaction
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Don't  just take our word for it—<span className="text-[#1e3a8a] font-semibold">see</span> what our clients say.
                    </p>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WhyChooseUs;
