import React from "react";
import background from "../assets/tokenomic-background.png";
import tokenSeperator from "../assets/tokenomic-seperator.png";

const Tokenomic = () => {
  return (
    <div className="w-screen relative -top-6">
      
      {/* BACKGROUND IMAGE */}
      <img
  className="w-full object-cover object-top"
  src={background}
  alt=""
/>

      {/* CENTERED TOKENOMICS CONTENT */}
      <div className="absolute inset-0 flex flex-col items-center top-90  gap-10 px-6">

        {/* HEADING */}
        <h1 className="bubble-gum text-white text-6xl font-bold tracking-wide drop-shadow-lg">
          TOKENOMICS
        </h1>

        {/* ADDRESS + COPY BOX */}
        <div className="flex items-center bg-white rounded-2xl shadow-xl px-6 py-4 w-[80%] max-w-3xl relative">

          {/* ADDRESS TEXT */}
          <p className="text-xl text-gray-800 font-semibold whitespace-nowrap overflow-hidden text-ellipsis">
            0xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
          </p>

          {/* COPY BUTTON */}
          <button
            className="
              absolute right-2
              bg-[#2e3650]
              text-white
              font-bold
              bubble-gum
              px-6 py-3
              rounded-xl
              shadow-lg
            "
          >
            COPY
          </button>
        </div>

        <img
  className="w-full object-cover absolute w-full bottom-48"
  src={tokenSeperator}
  alt=""
/>

      </div>
    </div>
  );
};

export default Tokenomic;
