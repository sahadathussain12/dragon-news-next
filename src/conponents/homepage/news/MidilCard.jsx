import Image from "next/image";
import Link from "next/link";
import React from "react";
import { BiBookmark } from "react-icons/bi";
import { CiShare2, CiStar } from "react-icons/ci";
import { FaEye } from "react-icons/fa";

const MidilCard = ({ news }) => {
  console.log(news.image_url, "kkkk");
  return (
    <div>
      <div className="card bg-base-100  shadow-sm">
        <div className="card-body">
          <div className="flex justify-between items-center bg-slate-200 p-2">
            <div className="flex items-center gap-3">
              <Image
                src={news.author?.img}
                alt={news.title}
                width={40}
                height={40}
                className="rounded-full"
              />
              <div>
                <h2 className="font-semibold">{news.author.name}</h2>
                <p className="text-sm text-muted-foreground">
                  {news.author.published_date}
                </p>
              </div>
            </div>
            <div className="flex gap-3 text-xl">
              <CiShare2 className="text-xl" />
              <BiBookmark className="text-xl" />
            </div>
          </div>
          <h2 className="card-title font-semibold">{news.title}</h2>
        </div>
        <figure className="p-6">
          <Image
            src={news.image_url}
            alt={news.title}
            width={400}
            height={400}
            className=" w-full object-cover"
          />
        </figure>
        <p className="p-3 text-sm text-muted-foreground ">{news.details}</p>

        <div className="flex justify-between p-3">
          <div className="flex items-center gap-2">
            <p className="flex justify-center items-center gap-2">
              <CiStar className="text-lg text-yellow-700" />
              {news.rating.number}
            </p>
            <p className="flex justify-center items-center gap-2">
              <FaEye />
              {news.total_view}
            </p>
          </div>
          <Link href={`/news/${news._id}`}>
            <button className="btn">See Details</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MidilCard;
