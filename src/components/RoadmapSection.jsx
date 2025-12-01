import React from "react";
import Separator from "../assets/separator.png";


const RoadmapSection = () => {
  return (
    <section className="relative w-full bg-[#E7EBE3] pb-52  -mt-60 overflow-hidden">

      {/* TOP WAVY SEPARATOR (overlapping from Tokenomics) */}
     

      {/* HEADING */}
      <h2 className="bubble-gum text-6xl text-center text-[#F4B007] mb-20 drop-shadow-md">
        ROADMAP
      </h2>

      {/* ROADMAP STEPS */}
      <div className="flex flex-col items-center gap-12">

        {/* STEP 1 */}
        <div className="w-[700px] bg-[#1d1818] rounded-3xl shadow-xl px-10 py-8 text-white flex gap-6">
          <div className="bg-[#F4B007] w-12 h-12 rounded-xl flex items-center justify-center bubble-gum text-2xl text-black shadow-md">
            1
          </div>
          <div className="text-xl space-y-2 bubble-gum">
            <div className="flex gap-8">
              <p>• Website Live</p>
              <p>• Token Launch</p>
            </div>
            <p>• Marketing Campaign</p>
          </div>
        </div>

        {/* STEP 2 */}
        <div className="w-[700px] bg-[#1d1818] rounded-3xl shadow-xl px-10 py-8 text-white flex gap-6">
          <div className="bg-[#F4B007] w-12 h-12 rounded-xl flex items-center justify-center bubble-gum text-2xl text-black shadow-md">
            2
          </div>
          <div className="text-xl space-y-2 bubble-gum">
            <div className="flex gap-8">
              <p>• Social Engagement</p>
              <p>• AMA Sessions</p>
            </div>
            <p>• Influencer Partnerships</p>
          </div>
        </div>

        {/* STEP 3 */}
        <div className="w-[700px] bg-[#1d1818] rounded-3xl shadow-xl px-10 py-8 text-white flex gap-6">
          <div className="bg-[#F4B007] w-12 h-12 rounded-xl flex items-center justify-center bubble-gum text-2xl text-black shadow-md">
            3
          </div>
          <div className="text-xl space-y-2 bubble-gum">
            <div className="flex gap-8">
              <p>• Major Listings</p>
              <p>• Staking Program</p>
            </div>
            <p>• Swap Integration</p>
          </div>
        </div>

      </div>
      
      

    </section>
  );
};

export default RoadmapSection;
