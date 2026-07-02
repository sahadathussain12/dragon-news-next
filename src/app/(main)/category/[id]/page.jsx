import LeftSideBer from "@/conponents/homepage/news/LeftSideBer";
import MidilCard from "@/conponents/homepage/news/MidilCard";
import RightSideBer from "@/conponents/homepage/news/RightSideBer";
import { getCategories, getNewsByCategoriesId } from "@/lib/data";
import React from "react";

const NewsCategoryPage = async ({ params }) => {
  const { id } = await params;

  const categories = await getCategories();
  const news = await getNewsByCategoriesId({ categoriesId: id });

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Sidebar */}
        <div className="lg:col-span-3 order-1">
          <LeftSideBer categories={categories} activeId={id} />
        </div>

        {/* Middle Content */}
        <div className="lg:col-span-6 order-2">
          <h2 className="text-xl font-bold mb-5">News By Category</h2>

          <div className="space-y-4">
            {news.length === 0 ? (
              <p className="text-center text-gray-500">
                No news found for this category.
              </p>
            ) : (
              news.map((newsItem) => (
                <MidilCard key={newsItem._id} news={newsItem} />
              ))
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-3 order-3">
          <RightSideBer />
        </div>
      </div>
    </div>
  );
};

export default NewsCategoryPage;
// import LeftSideBer from "@/conponents/homepage/news/LeftSideBer";
// import MidilCard from "@/conponents/homepage/news/MidilCard";
// import RightSideBer from "@/conponents/homepage/news/RightSideBer";
// import { getCategories, getNewsByCategoriesId } from "@/lib/data";

// const NewsCategoryPage = async ({ params }) => {
//   const { id } = await params;

//   const categories = await getCategories();
//   const news = await getNewsByCategoriesId({ categoriesId: id });

//   return (
//     <div className="max-w-7xl mx-auto grid grid-cols-12 gap-5">
//       {/* Left Sidebar */}
//       <div className="col-span-3">
//         <LeftSideBer categories={categories} activeId={id} />
//       </div>

//       {/* Middle Content */}
//       <div className="col-span-6">
//         <h2 className="text-xl font-bold mb-5">News By Category</h2>

//         {news.length === 0 ? (
//           <p className="text-center">No news found for this category.</p>
//         ) : (
//           <div className="space-y-6">
//             {news.map((newsItem) => (
//               <MidilCard key={newsItem._id} news={newsItem} />
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Right Sidebar */}
//       <div className="col-span-3">
//         <RightSideBer />
//       </div>
//     </div>
//   );
// };

// export default NewsCategoryPage;