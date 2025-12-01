import React from "react";
import heroImg from "../assets/GtaDogeHero.jpg";
import NavbarSvg from "./NavbarSvg";
import CrossIcon from "./Icons/CrossIcon";
import Eagle from "../assets/Eagle.png";
import Alien from "../assets/Alien.png";
import XIcon from "../assets/X.png"; // Add your icon
import TelegramIcon from "../assets/telegram.png"; // Add your icon
import Separator from "../assets/separator.png";
import Logo from "../assets/GtaDogeLogo.png";
import DogeSun from "../assets/DogeSun.png";

const HeroSection = () => {
  return (
    <div className="relative w-screen h-[135vh] z-10">
      {/* Background Image */}
      <img
        className="w-full h-full object-cover object-top"
        src={heroImg}
        alt=""
      />

      <div className="absolute -top-35 left-6 z-50">
        {/* Wrapper for overlapping images */}
        <div className="relative w-[700px] h-[700px] flex">
          {/* SUN BEHIND */}
          <img
            src={DogeSun}
            alt="Doge Sun"
            className="absolute inset-0 w-full h-full object-contain z-10 opacity-90"
          />

          {/* LOGO IN FRONT */}
          <img
            src={Logo}
            alt="Logo"
            className="relative w-[700px] object-contain z-20 top-10 left-6"
          />
        </div>
      </div>

      {/* TOP RIGHT ICONS */}
      <div className="absolute top-0 right-6 flex gap-4">
        <NavbarSvg>
          <CrossIcon />
        </NavbarSvg>

        <NavbarSvg>
          <img className="" src={Alien} alt="" />
        </NavbarSvg>

        <NavbarSvg>
          <img src={Eagle} alt="" />
        </NavbarSvg>
      </div>

      <div className="absolute bottom-30 left-1/2 transform -translate-x-1/2 flex items-center gap-6">
        {/* BUY NOW BUTTON */}
        <button
          className="
    bubble-gum
    w-[266px] h-[72px]
    bg-[#F4B007]
    text-black
    font-bold
    border-[3px] border-black
    shadow-lg
    text-4xl
    rotate-[-5deg]
    flex items-center justify-center
  "
        >
          BUY NOW
        </button>

        {/* SOCIAL ICONS */}
        <div className="flex gap-4">
          {/* X Icon */}
          <div
            className="
        w-[52px] h-[52px]
        bg-black
        flex items-center justify-center
        border-[3px] border-black
        rotate-[-8deg]
        shadow-xl
      "
          >
            <img src={XIcon} className="w-6 invert" />
          </div>

          {/* Telegram Icon */}
          <div
            className="
        w-[52px] h-[52px]
        bg-black
        flex items-center justify-center
        border-[3px] border-black
        rotate-[7deg]
        shadow-xl
      "
          >
            <img src={TelegramIcon} className="w-7 invert" />
          </div>
        </div>
      </div>
      <img
        src={Separator}
        alt=""
        className="absolute bottom-[-80px] left-0 w-full z-50 pointer-events-none"
      />
    </div>
  );
};

export default HeroSection;
