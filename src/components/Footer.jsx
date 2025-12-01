import React from "react";
import { motion } from "framer-motion";
import LeftDoge from "../assets/DogeSanAndreas.png";
import RightDoge from "../assets/BuffDog.png";
import FooterSeparator from "../assets/FooterSeperator.png";

const DisclaimerSection = () => {
  return (
    <section className="relative w-full bg-[#1d1b19] py-20 md:py-28 flex items-center justify-center overflow-hidden">

      {/* TOP SEPARATOR */}
      <img
        src={FooterSeparator}
        alt=""
        className="
          absolute 
          -top-10 
          left-0 
          w-full 
          z-[10] 
          pointer-events-none
        "
      />

      {/* LEFT DOGE (motion) */}
      <motion.img
        src={LeftDoge}
        initial={{ opacity: 0, x: -200 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true }}
        alt="Left Doge"
        className="
          absolute 
          bottom-0 
          -left-8 sm:-left-12 md:-left-20 
          w-[180px] sm:w-[260px] md:w-[360px] lg:w-[460px] 
          object-contain 
          pointer-events-none 
          z-20
        "
      />

      {/* RIGHT DOGE (motion) */}
      <motion.img
        src={RightDoge}
        initial={{ opacity: 0, x: 200 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true }}
        alt="Right Doge"
        className="
          absolute 
          bottom-0 
          right-0 sm:right-4 md:right-0
          w-[180px] sm:w-[260px] md:w-[360px] lg:w-[460px] 
          object-contain 
          pointer-events-none 
          z-20
        "
      />

      {/* CENTER TEXT BLOCK */}
      <div className="max-w-3xl text-center mx-auto z-30 px-6">

        {/* Floating DISCLAIMER heading */}
        <motion.h2
          className="bubble-gum text-4xl sm:text-5xl md:text-6xl text-white mb-6"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          viewport={{ once: true }}
          animate={{ y: [-4, 4, -4] }} // floating effect
          transition={{
            repeat: Infinity,
            repeatType: "mirror",
            duration: 3,
            ease: "easeInOut"
          }}
        >
          DISCLAIMER
        </motion.h2>

        {/* Text fade-in */}
        <motion.p
          className="bubble-gum text-lg sm:text-xl md:text-2xl leading-relaxed text-white"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
        >
          GTA DOGE WAS CREATED FOR THE PEOPLE AND HAS NO VALUE. DO NOT RISK MONEY  
          YOU ARE AFRAID OF LOSING. THE PRICE MAY GO UP OR IT MAY GO DOWN. WE TAKE  
          NO RESPONSIBILITY FOR THE PRICE ACTION.
        </motion.p>

        <motion.p
          className="bubble-gum text-base sm:text-lg text-gray-300 mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
        >
          contact@GTADOGE.xyz
        </motion.p>

        <motion.p
          className="text-gray-400 mt-4 text-xs sm:text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          viewport={{ once: true }}
        >
          © Copyright GTA DOGE. All rights reserved
        </motion.p>

      </div>

    </section>
  );
};

export default DisclaimerSection;
