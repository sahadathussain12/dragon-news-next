import Navber from '@/conponents/shared/Navber';
import React from 'react';

const AuthLayoutPage = ({ children }) => {
    return (
        <div>
            <Navber />
            {children}
        </div>
    );
};

export default AuthLayoutPage;