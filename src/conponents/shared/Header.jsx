import React from "react";
import logo from "../../../public/logo.png";
import Image from "next/image";
import { format } from "date-fns";

const Header = () => {
  return (
    <div className="text-center  py-4 space-y-2">
      <Image
        className="mx-auto"
        src={logo}
        alt="Logo"
        width={400}
        height={300}
      />
      <p>Journalism Without Fear or Favour</p>
      <p>{format(new Date(), "EEEE, MMMM d, yyyy")}</p>
    </div>
  );
};

export default Header;
