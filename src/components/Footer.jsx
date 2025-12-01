import React from "react";
import LeftDoge from "../assets/DogeSanAndreas.png";  
import RightDoge from "../assets/BuffDog.png"; 
import FooterSeparator from "../assets/FooterSeperator.png";

const DisclaimerSection = () => {
  return (
    <section className="relative w-full bg-[#1d1b19] py-28 flex items-center justify-center overflow-hidden">

      <img
    src={FooterSeparator}
    alt=""
    className="absolute -top-10 left-0 w-full z-[10] pointer-events-none"
  />

      {/* LEFT DOGE */}
      <img
        src={LeftDoge}
        alt="Left Doge"
        className="absolute -left-20 bottom-0 w-[460px] object-contain pointer-events-none z-20"
      />

      {/* RIGHT DOGE */}
      <img
        src={RightDoge}
        alt="Right Doge"
        className="absolute right-0 bottom-0 w-[460px] object-contain pointer-events-none z-20"
      />

      {/* CENTER TEXT BLOCK */}
      <div className="max-w-3xl text-center mx-auto z-20 px-6">

        <h2 className="bubble-gum text-5xl text-white mb-6">
          DISCLAIMER
        </h2>

        <p className="bubble-gum text-xl leading-relaxed text-white">
          GTA DOGE WAS CREATED FOR THE PEOPLE AND HAS NO VALUE. DO NOT RISK MONEY  
          YOU ARE AFRAID OF LOSING. THE PRICE MAY GO UP OR IT MAY GO DOWN. WE TAKE  
          NO RESPONSIBILITY FOR THE PRICE ACTION.
        </p>

        <p className="bubble-gum text-lg text-gray-300 mt-8">
          contact@GTADOGE.xyz
        </p>

        <p className="text-gray-400 mt-4 text-sm">
          © Copyright GTA DOGE. All rights reserved
        </p>

      </div>

    </section>
  );
};

export default DisclaimerSection;
