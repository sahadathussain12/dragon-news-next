import Link from 'next/link';
import React from 'react';

const LeftSideBer = ({categories ,activeId}) => {
    return (
        <div className="  col-span-3">
        <h1 className="text-lg font-bold">All Catagoris</h1>
        <hr className="border-gray-300 mt-2"/>
        
          <ul className="flex flex-col gap-2 mt-5">
            {
              categories.news_category.map(category=>{
                return <li key={category.category_id} className={`${activeId === category.category_id && "bg-gray-500 text-white "}border text-md text-center border-gray-300 py-2 px-4  cursor-pointer`}>
                 <Link className='block ' href={`/category/${category.category_id}`}>{category.category_name}</Link>
                    </li>

              })
            }

          </ul>
        
      </div>
    );
};

export default LeftSideBer;