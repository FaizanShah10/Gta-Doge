import React from "react";
import { motion } from "framer-motion";

import LeftCloud from "../assets/Cloud2.png";
import RightCloud from "../assets/Cloud1.png";
import DogImage from "../assets/DogeSanAndreas.png";

const AboutSection = () => {
  return (
    <section className="relative w-full bg-[#26201E] py-20 md:py-28 overflow-hidden">

      {/* LEFT CLOUD – Floating Animation */}
      <motion.img
        src={LeftCloud}
        alt=""
        animate={{ y: ["0px", "-20px", "0px"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="
          absolute 
          left-0 
          top-[35vh]
          w-[100px] sm:w-[130px] md:w-[160px] 
          h-auto 
          z-20
          pointer-events-none
        "
      />

      {/* RIGHT CLOUD – Floating Animation */}
      <motion.img
        src={RightCloud}
        alt=""
        animate={{ y: ["0px", "-25px", "0px"] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="
          absolute 
          right-0 
          top-[20px] sm:top-[40px]
          w-[100px] sm:w-[130px] md:w-[160px] 
          h-auto 
          z-20
          pointer-events-none
        "
      />

      {/* MAIN CONTENT */}
      <div
        className="
          relative 
          max-w-6xl 
          mx-auto 
          flex 
          flex-col md:flex-row 
          items-center 
          justify-center 
          gap-10 md:gap-28 
          px-6 
          z-30
        "
      >

        {/* DOG IMAGE – Slide in from Left on Scroll */}
        <motion.img
          src={DogImage}
          alt="GTA Doge"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="
            w-[250px] 
            sm:w-[320px] 
            md:w-[380px] 
            lg:w-[420px] 
            h-auto
          "
        />

        {/* TEXT BLOCK – Slide in from Right on Scroll */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-xl text-white bubble-gum text-center md:text-left"
        >
          <h2 className="text-[#F4B007] text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            ABOUT THE <br /> GTA DOGE
          </h2>

          <p className="text-xl sm:text-2xl leading-snug">
            LOREM IPSUM DOLOR SIT AMET, <br />
            CONSECTETUR ADIPISCIING ELIT, <br />
            SED DO EIUSMOD TEMPOR <br />
            INCIDIDUNT UT LABORE ET DOLORE <br />
            MAGNA ALIQUA. UT ENIM AD MINIM <br />
            VENIAM,
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default AboutSection;
