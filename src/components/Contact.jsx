import React from "react";
import message_icon from "../assets/msg-icon.png";
import phone_icon from "../assets/phone-icon.png";
import location_icon from "../assets/location-icon.png";
import mail_icon from "../assets/mail-icon.png";

const Contact = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "3099cc64-2e19-4d66-9c44-796e4b6ef2fb");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <div className="contact my-20 mx-auto max-w-[90%] flex justify-between px-6 max-[650px]:flex-col">
      <div className="contact-col flex flex-col basis-[48%] text-[#676767]">
        <h3 className=" text-[#000F38] font-medium text-2xl flex align-middle mb-5">
          Send us a message
          <img className=" w-[30px] ml-2.5" src={message_icon} alt="" />
        </h3>
        <p className=" max-w-[450px]">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Odit,
          dignissimos ratione. Hic nam, sint sed laborum perspiciatis deserunt
          debitis expedita ipsum sapiente voluptate veritatis rem corrupti magni
          illum deleniti non.
        </p>
        <ul>
          <li className=" flex align-middle my-5 mx-0">
            <img src={mail_icon} alt="" className=" h-6 mr-2.5" />
            dummy@gmail.com
          </li>
          <li className=" flex align-middle my-5 mx-0">
            <img src={phone_icon} alt="" className=" h-6 mr-2.5" />
            +123 765 898
          </li>
          <li className=" flex align-middle my-5 mx-0">
            <img src={location_icon} alt="" className=" h-6.5 mr-2.5" />
            dummy@gmail.com debitis expedita <br /> ipsum sapiente voluptate
            veritatis rem corrupti.
          </li>
        </ul>
      </div>
      <div className="contact-col max-[650px]:my-8 flex flex-col basis-[48%] text-[#676767]">
        <form action="" onSubmit={onSubmit}>
          <label htmlFor="">Your Name</label>
          <input
            type="text"
            className=" block w-full bg-[#EBECFE] p-4 border-0 outline-0 mb-4 mt-1.5 resize-none"
            placeholder="Enter your name"
            name="name"
            required
          />
          <label htmlFor="">Phone Number</label>
          <input
            type="tel"
            className=" block w-full bg-[#EBECFE] p-4 border-0 outline-0 mb-4 mt-1.5 resize-none"
            name="phone"
            placeholder="Enter your phone number"
          />
          <label htmlFor="">Write yor message here</label>
          <textarea
            name="message"
            className=" block w-full bg-[#EBECFE] p-4 border-0 outline-0 mb-4 mt-1.5 resize-none"
            id=""
            cols={30}
            rows={6}
            placeholder="Type in your message"
          ></textarea>
          <button
            type="submit"
            className=" inline-block text-[#fff] py-[10px] px-[25px] bg-[#212EA0] text-[16px] rounded-[30px] border-0 outline-0"
          >
            Submit now
          </button>
        </form>
        <span className=" block my-5 mx-0">{result}</span>
      </div>
    </div>
  );
};

export default Contact;
