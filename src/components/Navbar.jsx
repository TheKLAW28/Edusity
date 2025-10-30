import { useEffect, useState } from "react";
import logo from "../assets/logo.png";
import menu_icon from "../assets/menu-icon.png";
import back_icon from "../assets/back-icon.png";
import { Link } from "react-scroll";

const Navbar = () => {
  const [sticky, setSticky] = useState(false);

  const [showMenu, setShowMenu] = useState(false);

  const toggleMenu = () => {
    showMenu ? setShowMenu(false) : setShowMenu(true);
  };

  useEffect(() => {
    window.addEventListener("scroll", () => {
      window.scrollY > 50 ? setSticky(true) : setSticky(false);
    });
  }, []);

  return (
    <nav
      className="py-[10px] px-[10%] text-[#fff] w-full fixed transition-[0.5] top-0 left-0 flex items-center justify-between z-10 max-[840px]:py-4"
      style={{ backgroundColor: sticky ? "#212EA0" : "transparent" }}
    >
      <div className="logo">
        <img src={logo} alt="" className=" w-[180px] max-[1000px]:w-[140px]" />
      </div>
      <ul
        className={`flex justify-between items-center max-[840px]:fixed max-[840px]:top-0  ${
          showMenu ? "max-[840px]:right-0" : "max-[840px]:right-[-200px]"
        } max-[840px]:bg-[#212EA0] max-[840px]:z-[-1] max-[840px]:w-[200px] max-[840px]:transition-[0.5] max-[840px]:bottom-0 max-[840px]:pt-10  max-[840px]:block max-[840px]:my-6 max-[840px]:flex-col max-[840px]:mt-[-1px] `}
      >
        <li className=" inline-block mx-[20px] text-[16px] max-[1000px]:my-2.5 max-[1000px]:mx-3.5 max-[840px]:block max-[840px]:my-6 max-[840px]:mx-5">
          <a href="#hero">
            <Link to="hero" smooth={true} offset={0} duration={500}>
              Home
            </Link>
          </a>
        </li>
        <li className=" inline-block mx-[20px] text-[16px] max-[1000px]:my-2.5 max-[1000px]:mx-3.5  max-[840px]:block max-[840px]:my-6 max-[840px]:mx-5">
          <a href="#programs">
            <Link to="program" smooth={true} offset={-260} duration={500}>
              Programs
            </Link>
          </a>
        </li>
        <li className=" inline-block mx-[20px] text-[16px] max-[1000px]:my-2.5 max-[1000px]:mx-3.5  max-[840px]:block max-[840px]:my-6 max-[840px]:mx-5">
          <a href="#About">
            <Link to="about" smooth={true} offset={-150} duration={500}>
              About us
            </Link>
          </a>
        </li>
        <li className=" inline-block mx-[20px] text-[16px] max-[1000px]:my-2.5 max-[1000px]:mx-3.5  max-[840px]:block max-[840px]:my-6 max-[840px]:mx-5">
          <a href="#Testimonials">
            <Link to="campus" smooth={true} offset={-260} duration={500}>
              Campus
            </Link>
          </a>
        </li>
        <li className=" inline-block mx-[20px] text-[16px] max-[1000px]:my-2.5 max-[1000px]:mx-3.5  max-[840px]:block max-[840px]:my-6 max-[840px]:mx-5">
          <a href="#Testimonials">
            <Link to="testimonials" smooth={true} offset={-260} duration={500}>
              Testimonials
            </Link>
          </a>
        </li>
        <li className=" inline-block mx-[20px] text-[16px] max-[1000px]:my-2.5 max-[1000px]:mx-3.5">
          <a
            href="#contact"
            className=" inline-block text-[#212121] py-[10px] px-[25px] bg-[#fff] text-[16px] rounded-[30px] border-0 outline-0 max-[1200px]:py-3.5 max-[1200px]:px-5.5"
          >
            <Link to="contact" smooth={true} offset={-260} duration={500}>
              Contact us
            </Link>
          </a>
        </li>
      </ul>
      <img
        src={menu_icon}
        onClick={toggleMenu}
        alt=""
        className={`${
          showMenu ? "max-[840px]:hidden" : "max-[840px]:block"
        } hidden max-[840px]:absolute max-[840px]:top-5 max-[840px]:right-11 max-[840px]:w-8 cursor-pointer`}
      />
      <img
        src={back_icon}
        onClick={toggleMenu}
        alt=""
        className={`hidden ${
          !showMenu ? "max-[840px]:hidden" : "max-[840px]:block"
        } max-[840px]:block max-[840px]:absolute max-[840px]:top-5 max-[840px]:right-5 max-[840px]:w-5 cursor-pointer`}
      />
    </nav>
  );
};

export default Navbar;
