import React, { useContext } from 'react';
import { Box } from '@mui/material';
import Register from '../../../pages/auth-pages/Register';
import Login from '../../../pages/auth-pages/Login';
import { Context } from '../../../context/Context';

const RegisterationContainer = () => {  
    // App Context
    const { orderState } = useContext(Context);
    return (
        <Box className="tab-content-container flex items-center justify-center">
            {orderState === "signUp" && <Register />}
            {orderState === "login" && <Login />}
        </Box>
    );
};

export default RegisterationContainer;