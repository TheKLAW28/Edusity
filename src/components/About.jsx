import about_img from "../assets/about.png";
import play_icon from "../assets/play-icon.png";

const About = () => {
  return (
    <div className="about my-[100px] mx-auto flex align-middle items-center justify-between w-[90%] max-[800px]:flex-col max-[800px]:p-[9%]">
      <div className="about-left basis-[40%] relative max-[800px]:basis-full max-[800px]:order-2 max-[800px]:mt-12">
        <img src={about_img} alt="" className=" rounded-[10px] w-full" />
        <img
          src={play_icon}
          alt=""
          className="absolute w-[60px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        />
      </div>
      <div className="about-right basis-[56%] max-[800px]:basis-full ">
        <h3 className=" font-bold text-xl text-[#212EA0]">ABOUT UNIVERSITY</h3>
        <h2 className=" font-bold text-4xl text-[#000F38] my-[10px] max-w-[400px]">
          Nurturing tomorrow's leaders today
        </h2>
        <p className=" text-[#676767] mb-[10px]">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum
          doloremque
        </p>
        <p className=" text-[#676767] mb-[10px]">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum
          doloremque voluptatibus
        </p>
        <p className=" text-[#676767] mb-[10px]">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum
          doloremque voluptatibus saepe,
        </p>
      </div>
    </div>
  );
};

export default About;
