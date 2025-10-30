import React from "react";

const Title = ({ title, sub_title }) => {
  return (
    <div className="text-center text-[#212EA0] font-bold text-2xl mt-[70px] mb-[30px]">
      <p className=" uppercase">{title}</p>
      <h2 className=" text-4xl text-[#000f38] mt-[5px]">{sub_title}</h2>
    </div>
  );
};

export default Title;
