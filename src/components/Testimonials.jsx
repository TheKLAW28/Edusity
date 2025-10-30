import { useRef, useState, useEffect } from "react";
import next_icon from "../assets/next-icon.png";
import back_icon from "../assets/back-icon.png";
import user_1 from "../assets/user-1.png";
import user_2 from "../assets/user-2.png";
import user_3 from "../assets/user-3.png";
import user_4 from "../assets/user-4.png";

const Testimonials = () => {
  const slider = useRef();
  const [current, setCurrent] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(2);

  const slides = [user_1, user_2, user_3, user_4];

  //  Responsiveness logic
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 600) setSlidesPerView(1);
      else if (window.innerWidth <= 900) setSlidesPerView(2);
      else setSlidesPerView(2);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  //  Navigation functions
  const slideForward = () => {
    setCurrent((prev) => (prev < slides.length - slidesPerView ? prev + 1 : 0));
  };

  const slideBackward = () => {
    setCurrent((prev) => (prev > 0 ? prev - 1 : slides.length - slidesPerView));
  };

  //  Transform slide position
  useEffect(() => {
    const slideWidth = 100 / slidesPerView;
    const translateX = -(current * slideWidth);
    slider.current.style.transform = `translateX(${translateX}%)`;
  }, [current, slidesPerView]);

  return (
    <div className="relative my-20 px-[10%] overflow-hidden max-[900px]:px-[6%] max-[600px]:px-[4%]">
      {/* Next Button */}
      <img
        src={next_icon}
        onClick={slideForward}
        alt="Next"
        className="bg-[#212EA0] cursor-pointer absolute top-1/2 right-2 -translate-y-1/2 
                   p-4 w-12 rounded-full z-10
                   max-[900px]:p-3 max-[900px]:w-10 
                   max-[600px]:p-2 max-[600px]:w-8"
      />

      {/* Back Button */}
      <img
        src={back_icon}
        onClick={slideBackward}
        alt="Back"
        className="bg-[#212EA0] cursor-pointer absolute top-1/2 left-2 -translate-y-1/2 
                   p-4 w-12 rounded-full z-10
                   max-[900px]:p-3 max-[900px]:w-10 
                   max-[600px]:p-2 max-[600px]:w-8"
      />

      {/* Slider Container */}
      <div className="overflow-hidden w-full flex justify-center">
        <ul
          ref={slider}
          className="flex transition-transform duration-700 ease-in-out"
          style={{
            width: `${(slides.length * 100) / slidesPerView}%`,
          }}
        >
          {slides.map((user, i) => (
            <li
              key={i}
              className="flex justify-center items-center flex-shrink-0 p-5 max-[600px]:p-2"
              style={{ width: `${100 / slidesPerView}%` }}
            >
              <div
                className="slide leading-[1.5] text-[#676767] p-10 rounded-xl 
                           shadow-[0_0_20px_rgba(0,0,0,0.05)] border border-[#212EA0]/20 
                           bg-white max-[900px]:p-6 max-[600px]:p-5 
                           w-[90%] mx-auto"
              >
                <div className="user-info flex items-center mb-5 text-[15px] max-[900px]:text-sm max-[600px]:text-xs">
                  <img
                    src={user}
                    alt=""
                    className="rounded-full w-[65px] mr-3 border-4 border-solid border-[#212EA0] 
                               max-[900px]:w-[55px] max-[600px]:w-[45px]"
                  />
                  <div>
                    <h3 className="text-[#212EA0] font-semibold text-[16px] max-[600px]:text-[14px]">
                      User {i + 1}
                    </h3>
                    <span className="text-[13px] max-[600px]:text-[11px]">
                      Edusity, USA
                    </span>
                  </div>
                </div>
                <p className="text-[15px] max-[900px]:text-[14px] max-[600px]:text-[12px]">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Veritatis aliquid fuga rerum alias possimus facilis delectus
                  quis aut. Iste, recusandae.
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Testimonials;
