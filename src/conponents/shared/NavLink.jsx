'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const NavLink = ({ href, children }) => {
   const pathname = usePathname();
    console.log(pathname,'pathName is here');
    const isActive = pathname === href;  
    return (
        <Link href={href} className={isActive ? 'text-blue-500 border-b font-bold' : 'text-gray-700 hover:text-gray-900'}>
            {children}
        </Link>
    );
};

export default NavLink;