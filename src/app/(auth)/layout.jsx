import Navber from '@/conponents/shared/Navber';
import React from 'react';
import { monserrat } from '../layout';

const AuthLayoutPage = ({ children }) => {
    return (
        <div className={`${monserrat.className}`}>
            <Navber />
            {children}
            
        </div>
    );
};

export default AuthLayoutPage;