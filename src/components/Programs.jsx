import program_1 from "../assets/program-1.png";
import program_2 from "../assets/program-2.png";
import program_3 from "../assets/program-3.png";
import program_icon1 from "../assets/program-icon-1.png";
import program_icon2 from "../assets/program-icon-2.png";
import program_icon3 from "../assets/program-icon-3.png";

const Programs = () => {
  return (
    <div className="programs px-[10%] my-[80px] mx-auto w-[90%] flex justify-between align-middle max-[650px]:flex-col">
      <div className="program basis-[31%] relative max-[650px]:mb-8 max-[650px]:basis-full">
        <img className="w-[100%] rounded-[10px] block" src={program_1} alt="" />
        <div className="caption pt-[70%] opacity-0 hover:opacity-100 hover:pt-0 transition-[0.5] flex flex-col justify-center items-center text-white absolute rounded-[10px] top-0 left-0 bottom-0 right-0 bg-[rgba(0,15,152,0.3)]">
          <img src={program_icon1} alt="" className=" w-[60px] mb-[10px]" />
          <p>Graduation Degree</p>
        </div>
      </div>
      <div className="program basis-[31%] relative max-[650px]:mb-8 max-[650px]:basis-full">
        <img className="w-[100%] rounded-[10px] block" src={program_2} alt="" />
        <div className="caption pt-[70%] opacity-0 hover:opacity-100 hover:pt-0 transition-[0.5] flex flex-col justify-center items-center text-white  absolute rounded-[10px] top-0 left-0 bottom-0 right-0  bg-[rgba(0,15,152,0.3)]">
          <img src={program_icon2} alt="" className=" w-[60px] mb-[10px]" />
          <p>Masters Degree</p>
        </div>
      </div>
      <div className="program basis-[31%] relative max-[650px]:mb-8 max-[650px]:basis-full">
        <img className="w-[100%] rounded-[10px] block" src={program_3} alt="" />
        <div className="caption pt-[70%] opacity-0 hover:opacity-100 hover:pt-0 flex transition-[0.5] flex-col justify-center items-center text-white absolute rounded-[10px] top-0 left-0 bottom-0 right-0  bg-[rgba(0,15,152,0.3)]">
          <img src={program_icon3} alt="" className=" w-[60px] mb-[10px]" />
          <p>Post Graduation</p>
        </div>
      </div>
    </div>
  );
};

export default Programs;
