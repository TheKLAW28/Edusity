import dark_arrow from "../assets/dark-arrow.png";

const Hero = () => {
  return (
    <div className="hero w-full min-h-screen flex justify-center items-center text-white bg-[linear-gradient(to_bottom,rgba(8,0,58,0.7),rgba(8,0,58,0.7)),url('/hero.png')] bg-cover bg-center max-[650px]:px-[30px]">
      <div className="hero-text max-w-[800px] text-center">
        <h1 className=" font-bold text-[60px] max-[850px]:text-[40px] max-[650px]:text-[35px] max-[650px]:m-auto max-[650px]:p-3.5">
          We Ensure better education for a better world
        </h1>
        <p className=" max-w-[700px] mt-[10px] mx-auto mb-[15px] max-[650px]:text-[20px] max-[650px]:mx-auto max-[850px]:mt-3.5 max-[650px]:mb-8">
          Our cutting-edge curriculumn is designed to empower students with the
          knowledge skills and experience needed to excel in the dynamic field
          of education
        </p>
        <button className=" items-center align-middle text-center cursor-pointer inline-flex text-[#212121] py-[10px] px-[25px] bg-[#fff] text-[16px] rounded-[30px] border-0 outline-0">
          Explore more{" "}
          <img
            src={dark_arrow}
            alt=""
            className=" w-[25px] h-[15px] ml-[10px]"
          />
        </button>
      </div>
    </div>
  );
};

export default Hero;
