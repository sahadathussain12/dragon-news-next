import Link from 'next/link';
import React from 'react';

const NotFoundPage = () => {
    return (
        <div>
          <div className="min-h-screen bg-gradient-to-br from-base-100 to-base-300 flex items-center justify-center px-4"> <div className="text-center max-w-2xl"> <div className="animate-bounce text-9xl font-extrabold text-primary"> 404 </div> <h1 className="mt-4 text-4xl md:text-5xl font-bold"> Lost in Space 🚀 </h1> <p className="mt-4 text-lg text-base-content/70"> Oops! The page looking for has drifted into another galaxy.get you back home. </p> <div className="my-10 flex justify-center"> <div className="text-8xl animate-pulse"> 👨‍🚀 </div> </div> <div className="flex flex-col sm:flex-row gap-4 justify-center"> <Link href="/"> <button className="btn btn-primary btn-lg"> 🏠 Back Home </button> </Link>  </div> </div> </div>
        </div>
    );
};

export default NotFoundPage;