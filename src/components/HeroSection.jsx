import React from "react";
import { motion } from "framer-motion";

import heroImg from "../assets/GtaDogeHero.jpg";
import NavbarSvg from "./NavbarSvg";
import CrossIcon from "./Icons/CrossIcon";
import Eagle from "../assets/Eagle.png";
import Alien from "../assets/Alien.png";
import XIcon from "../assets/X.png";
import TelegramIcon from "../assets/telegram.png";
import Separator from "../assets/separator.png";
import Logo from "../assets/GtaDogeLogo.png";
import DogeSun from "../assets/DogeSun.png";

const HeroSection = () => {
  return (
    <div className="relative w-screen md:h-[135vh] h-[70vh] overflow-hidden z-10">

      {/* BACKGROUND IMAGE */}
      <img
        className="w-full h-full object-cover object-top absolute inset-0"
        src={heroImg}
        alt=""
      />

      {/* SUN + LOGO */}
      <div className="absolute left-4 md:left-10 -top-[150px] z-50">
        <div className="relative w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] md:w-[500px] md:h-[500px] lg:w-[650px] lg:h-[700px]">

          {/* SUN (static) */}
          <img
            src={DogeSun}
            alt="Doge Sun"
            className="absolute inset-0 w-full h-full object-contain opacity-90"
          />

          {/* LOGO (Floating Motion Animation) */}
          <motion.img
            src={Logo}
            alt="Logo"
            className="absolute w-[70%] sm:w-[75%] md:w-[100%] lg:w-[85%] top-6 left-12 md:top-[150px] md:left-10 object-contain"
            animate={{
              y: ["0px", "-20px", "0px"],  // floating effect
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </div>

      {/* TOP-RIGHT ICONS */}
      <div className="absolute right-6 flex gap-2 sm:gap-3 md:gap-4 z-50">
        <NavbarSvg><CrossIcon /></NavbarSvg>
        <NavbarSvg><img src={Alien} alt="" /></NavbarSvg>
        <NavbarSvg><img src={Eagle} alt="" /></NavbarSvg>
      </div>

      {/* BUY NOW + SOCIAL ICONS */}
      <div className="absolute md:bottom-40 bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-4 sm:gap-6 z-50">

        {/* BUY NOW BUTTON (hover rotation) */}
        <motion.button
          whileHover={{ rotate: -2, scale: 1.05 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="
            bubble-gum
            bg-[#F4B007]
            text-black
            font-bold
            border-[3px] border-black
            shadow-lg
            rotate-[-5deg]
            flex items-center justify-center
            text-2xl sm:text-3xl md:text-4xl
            w-[180px] h-[55px] sm:w-[220px] sm:h-[60px] md:w-[266px] md:h-[72px]
          "
        >
          BUY NOW
        </motion.button>

        {/* SOCIAL ICONS */}
        <div className="flex gap-3 sm:gap-4">

          {/* X Icon */}
          <motion.div
            whileHover={{ rotate: -12, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="
              bg-black w-[40px] h-[40px] sm:w-[48px] sm:h-[48px] md:w-[52px] md:h-[52px]
              flex items-center justify-center
              border-[3px] border-black
              rotate-[-8deg]
              shadow-xl
            "
          >
            <img src={XIcon} className="w-4 sm:w-5 md:w-6 invert" />
          </motion.div>

          {/* Telegram Icon */}
          <motion.div
            whileHover={{ rotate: 12, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="
              bg-black w-[40px] h-[40px] sm:w-[48px] sm:h-[48px] md:w-[52px] md:h-[52px]
              flex items-center justify-center
              border-[3px] border-black
              rotate-[7deg]
              shadow-xl
            "
          >
            <img src={TelegramIcon} className="w-5 sm:w-6 md:w-7 invert" />
          </motion.div>

        </div>
      </div>

      {/* BOTTOM SEPARATOR */}
      <img
        src={Separator}
        alt=""
        className="absolute bottom-[-60px] sm:bottom-[-80px] left-0 w-full z-50 pointer-events-none"
      />
    </div>
  );
};

export default HeroSection;
