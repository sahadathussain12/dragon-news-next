"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import userpng from "../../../public/user.png";
import NavLink from "./NavLink";
import { authClient } from "@/lib/auth-client";

const Navber = () => {
  const { data: session,isPending } = authClient.useSession();

  const user = session?.user;
  console.log(user, isPending,"session");

  return (
    <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-2 mt-4">
      <div></div>
      <ul className="flex justify-center items-center gap-2">
        <li>
          <NavLink href="/">Home</NavLink>
        </li>
        <li>
          <NavLink href="/about">About</NavLink>
        </li>
        <li>
          <NavLink href="/career">Career</NavLink>
        </li>
      </ul>
      { isPending? <span className="loading loading-spinner loading-xl"></span>: user ? (
        <div className="flex justify-center items-center gap-2">
          <h2 className="text-sm font-bold">Hello {user.name}</h2>

          <Image
            src={user.image || userpng}
            alt="User"
            width={40}
            height={40}
            className="rounded-full"
          />

          <button className="btn bg-purple-400 text-white" onClick={async()=>  await authClient.signOut()}>Logout</button>
        </div>
      ) : (
        <Link href="/loging">
          <button className="btn bg-blue-500 text-white">Login</button>
        </Link>
      )}
    </div>
  );
};

export default Navber;
