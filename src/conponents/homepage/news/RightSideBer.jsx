'use client'

import Image from "next/image";
import React from "react";
import {
  FaFacebook,
  FaGithub,
  FaGoogle,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";
import swiming from "../../../../public/swimming.png";
import classs from "../../../../public/class.png";
import play from "../../../../public/playground.png";
import bg from "../../../../public/bg.png";
import { authClient } from "@/lib/auth-client";

const RightSideBer = () => {
  const handleClikGoogle = async() => {
     const data = await authClient.signIn.social({
    provider: "google",
  });
  console.log(data,'data');
  };
  const handleClickGithub = async()=> {
    const github = await authClient.signIn.social({
        provider: "github"
    })
    console.log(github ,'github');
  }

  return (
    <div>
      <h2 className="text-lg font-bold">Login With</h2>
      <div className="flex flex-col gap-2 mt-5 ">
        <button
          className="btn border-blue-500 text-blue-500"
          onClick={handleClikGoogle}
        >
          {" "}
          <FaGoogle />
          Login With Google
        </button>
        <button className="btn " onClick={handleClickGithub}>
          {" "}
          <FaGithub />
          Login With GitHub
        </button>
      </div>

      <div>
        <h2 className="text-lg mt-5">Find Us On</h2>
        <ul className="flex flex-col gap-2 mt-5">
          <li className="btn border-gray-200">
            <FaFacebook />
            Facebook
          </li>
          <li className="btn border-gray-200">
            <FaTwitter />
            Twitter
          </li>
          <li className="btn border-gray-200">
            <FaInstagram />
            Instagram
          </li>
        </ul>
      </div>
      <div className="bg-gray-100 p-4 mt-5">
        <h3 className="mt-5">Q-Zone</h3>
        <Image src={swiming} width={400} height={100} alt="Swimming" />
        <Image src={classs} width={400} height={100} alt="Class" />
        <Image src={play} width={400} height={100} alt="Playground" />
      </div>
      <div className="bg-gray-100 p-4 mt-5">
        <Image src={bg} width={400} height={100} alt="Background" />
      </div>
    </div>
  );
};

export default RightSideBer;
