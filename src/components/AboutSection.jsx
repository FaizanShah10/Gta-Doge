import React from "react";
import Separator from "../assets/separator.png";
import LeftCloud from "../assets/Cloud2.png";
import RightCloud from "../assets/Cloud1.png";
import DogImage from "../assets/DogeSanAndreas.png";

const AboutSection = () => {
  return (
    <section className="relative w-full bg-[#26201E] py-28 overflow-hidden">


      {/* LEFT CLOUD */}
      <img
        src={LeftCloud}
        alt=""
        className="absolute top-[30vh] left-0 w-[160px] h-auto z-20"
      />

      {/* RIGHT CLOUD */}
      <img
        src={RightCloud}
        alt=""
        className="absolute top-[40px] right-0 w-[160px] h-auto z-20"
      />

      <div className="relative max-w-6xl mx-auto flex items-center justify-center top-30 gap-30 px-10 z-30">


        {/* DOG IMAGE */}
        <img
          src={DogImage}
          alt="GTA Doge"
          className="w-[420px] h-auto"
        />

        {/* TEXT BLOCK */}
        <div className="max-w-xl text-white bubble-gum">
          <h2 className="text-[#F4B007] text-6xl font-bold mb-6 text-center">
            ABOUT THE <br /> GTA DOGE
          </h2>

          <p className="text-2xl leading-snug text-center">
            LOREM IPSUM DOLOR SIT AMET, <br />
            CONSECTETUR ADIPISCIING ELIT, <br />
            SED DO EIUSMOD TEMPOR <br />
            INCIDIDUNT UT LABORE ET DOLORE <br />
            MAGNA ALIQUA. UT ENIM AD MINIM <br />
            VENIAM,
          </p>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
