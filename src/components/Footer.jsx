import React from "react";

const Footer = () => {
  return (
    <div className="footer my-2.5 mx-20 flex align-middle justify-between border-t-1 border-solid border-[#797979] py-4 px-0 max-[800px]:text-sm">
      <p>© 2025 Klaw. All rights reserved</p>
      <ul className="max-[800px]:flex max-[800px]:justify-between">
        <li className=" inline-block ml-5 max-[800px]:text-sm">
          Terms of service
        </li>
        <li className=" inline-block ml-5 max-[800px]:text-sm">
          Privacy policy
        </li>
      </ul>
    </div>
  );
};

export default Footer;
