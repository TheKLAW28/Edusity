import React from "react";
import gallery_1 from "../assets/gallery-1.png";
import gallery_2 from "../assets/gallery-2.png";
import gallery_3 from "../assets/gallery-3.png";
import gallery_4 from "../assets/gallery-4.png";
import white_arrow from "../assets/white-arrow.png";

const Campus = () => {
  return (
    <div className=" campus my-[90px] mx-auto w-[90%] text-center flex flex-col max-[800px]:p-[6%]">
      <div className="gallery flex justify-between mb-[40px] max-[800px]:flex-wrap">
        <img
          className=" w-[23%] rounded-xl max-[800px]:w-[48%] max-[800px]:mb-7"
          src={gallery_1}
          alt=""
        />
        <img
          className=" w-[23%] rounded-xl max-[800px]:w-[48%] max-[800px]:mb-7"
          src={gallery_2}
          alt=""
        />
        <img
          className=" w-[23%] rounded-xl max-[800px]:w-[48%] max-[800px]:mb-7"
          src={gallery_3}
          alt=""
        />
        <img
          className=" w-[23%] rounded-xl max-[800px]:w-[48%] max-[800px]:mb-7"
          src={gallery_4}
          alt=""
        />
      </div>
      <button className=" self-center flex  items-center text-[#fff] py-[10px] px-[25px] bg-[#212ea0] text-[16px] rounded-[30px] border-0 outline-0">
        See more here <img src={white_arrow} alt="" className=" h-3.5 ml-3" />
      </button>
    </div>
  );
};

export default Campus;
