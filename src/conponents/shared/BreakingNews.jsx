import React from "react";
import Marquee from "react-fast-marquee";
export const newsData = [
  {
    id: 1,
    title: "Bangladesh Wins Historic Cricket Series",
  },
  {
    id: 2,
    title: "React 20 Introduces New Performance Features",
  },
  {
    id: 3,
    title: "Global Economy Shows Signs of Recovery",
  },
  {
    id: 4,
    title: "AI Is Transforming Modern Education",
  },
  {
    id: 5,
    title: "Healthy Lifestyle Tips for Busy Professionals",
  },
  {
    id: 6,
    title: "Next.js Makes Web Development Faster",
  },
  {
    id: 7,
    title: "New Smartphone Launches with AI Features",
  },
  {
    id: 8,
    title: "Scientists Discover New Marine Species",
  },
  {
    id: 9,
    title: "Top 10 Programming Languages in 2026",
  },
  {
    id: 10,
    title: "Football Championship Ends with Dramatic Final",
  },
];
const BreakingNews = () => {
  return (
    <div className=" max-w-7xl mx-auto flex justify-between items-center bg-gray-200 py-3 p-2">
        <button className="btn bg-red-500 text-white">Latest</button>
      <Marquee pauseOnHover={true} speed={100} gradient={false}>
         {newsData.map((news) => (
          <span key={news.id} className="mx-4">
            {news.title}
          </span>
        ))}
      </Marquee>
    </div>
  );
};

export default BreakingNews;
