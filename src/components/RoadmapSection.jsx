import React from "react";
import { motion } from "framer-motion";

const RoadmapSection = () => {

  // Stagger effect for children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.25 }, // delays each child
    },
  };

  // Each step animation
  const itemVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="relative w-full bg-[#E7EBE3] pt-32 pb-40 -mt-80 overflow-hidden">

      <h2 className="bubble-gum text-5xl sm:text-6xl text-center text-[#F4B007] mb-20 drop-shadow-md">
        ROADMAP
      </h2>

      {/* WRAPPER FOR STAGGER ANIMATION */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }} 
        className="flex flex-col items-center gap-12"
      >

        {/* STEP 1 */}
        <motion.div
          variants={itemVariants}
          className="w-[90%] sm:w-[700px] bg-[#1d1818] rounded-3xl shadow-xl px-6 sm:px-10 py-8 text-white flex gap-4 sm:gap-6"
        >
          <div className="bg-[#F4B007] w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center bubble-gum text-xl sm:text-2xl text-black shadow-md">
            1
          </div>
          <div className="text-lg sm:text-xl space-y-2 bubble-gum">
            <div className="flex gap-6 sm:gap-8">
              <p>• Website Live</p>
              <p>• Token Launch</p>
            </div>
            <p>• Marketing Campaign</p>
          </div>
        </motion.div>

        {/* STEP 2 */}
        <motion.div
          variants={itemVariants}
          className="w-[90%] sm:w-[700px] bg-[#1d1818] rounded-3xl shadow-xl px-6 sm:px-10 py-8 text-white flex gap-4 sm:gap-6"
        >
          <div className="bg-[#F4B007] w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center bubble-gum text-xl sm:text-2xl text-black shadow-md">
            2
          </div>
          <div className="text-lg sm:text-xl space-y-2 bubble-gum">
            <div className="flex gap-6 sm:gap-8">
              <p>• Social Engagement</p>
              <p>• AMA Sessions</p>
            </div>
            <p>• Influencer Partnerships</p>
          </div>
        </motion.div>

        {/* STEP 3 */}
        <motion.div
          variants={itemVariants}
          className="w-[90%] sm:w-[700px] bg-[#1d1818] rounded-3xl shadow-xl px-6 sm:px-10 py-8 text-white flex gap-4 sm:gap-6"
        >
          <div className="bg-[#F4B007] w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center bubble-gum text-xl sm:text-2xl text-black shadow-md">
            3
          </div>
          <div className="text-lg sm:text-xl space-y-2 bubble-gum">
            <div className="flex gap-6 sm:gap-8">
              <p>• Major Listings</p>
              <p>• Staking Program</p>
            </div>
            <p>• Swap Integration</p>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
};

export default RoadmapSection;
