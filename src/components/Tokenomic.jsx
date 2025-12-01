import React from "react";
import { motion } from "framer-motion";

import background from "../assets/tokenomic-background.png";
import tokenSeperator from "../assets/tokenomic-seperator.png";

const Tokenomic = () => {
  return (
    <div className="relative w-screen overflow-hidden pb-[140px] -top-6">

      {/* BACKGROUND IMAGE */}
      <img
        className="w-full h-auto object-cover object-top"
        src={background}
        alt=""
      />

      {/* TOKENOMICS CONTENT */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 sm:gap-8 md:gap-10 px-6 lg:-top-140 md:-top-120 -top-80">

        {/* HEADING — comes from bottom */}
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
          className="bubble-gum text-white text-2xl sm:text-4xl md:text-6xl font-bold drop-shadow-lg"
        >
          TOKENOMICS
        </motion.h1>

        {/* ADDRESS BOX — comes from bottom slightly later */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.15 }}
          viewport={{ once: true }}
          className="flex items-center bg-white rounded-2xl shadow-xl px-4 sm:px-6 py-3 sm:py-4 w-[90%] sm:w-[80%] max-w-3xl relative"
        >
          <p className="text-base sm:text-lg md:text-xl text-gray-800 font-semibold truncate">
            0xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
          </p>

          <button
            className="
              absolute 
              right-2 sm:right-3 md:right-4 
              bg-[#2e3650] 
              text-white 
              bubble-gum 
              px-4 sm:px-5 md:px-6 
              py-2 sm:py-2.5 md:py-3 
              rounded-xl 
              shadow-lg
            "
          >
            COPY
          </button>
        </motion.div>
      </div>

      {/* SEPARATOR – stays where it is */}
      <img
        src={tokenSeperator}
        className="absolute lg:bottom-70 md:bottom-50 bottom-50 left-0 w-full h-auto pointer-events-none z-20"
        alt=""
      />
    </div>
  );
};

export default Tokenomic;
