import React, { useContext, useState } from 'react';
import { Box, Menu } from '@mui/material';
import { tokens } from "../../../theme";
import { useTheme } from '@mui/material';
import { Context } from '../../../context/Context';

const UserDetailsMenu = ({ user }) => {
    // App Context 
    const { t, roleKeyMap } = useContext(Context);
    // State for menu anchor
    const [anchorEl, setAnchorEl] = useState(null);

    // Theme Colors Mode
    const theme = useTheme();
    const colors = tokens(theme.palette.mode);

    // Handle menu open and close
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };
    // Normalize role to lower case and trim for robustness
    const normalizedRole = user.role?.trim().toLowerCase();
    // Map to English key for translation
    const roleKey = roleKeyMap[normalizedRole] || roleKeyMap[user.role] || 'unknownRole';

    return (
        <div className="social-share flex flex-col md:flex-row justify-around items-center relative">
            <button onClick={handleClick}>
                {user.name || t("noUser")}
            </button>
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                sx={{
                    backgroundColor: colors.grey[900],
                    padding: '5px',
                }}
            >
                <Box className="profile-photo flex flex-col justify-center items-center">
                    <img
                        src={user.photo || 'defaultProfileImage.png'} // Provide a default image if none exists
                        alt="ProfileImg"
                        style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                        }}
                    />
                </Box>
                <Box className='flex justify-start items-center'>
                    {t("dashboard.users.userName")}: {user.name || t("noUser")}
                </Box>
                <Box className='flex justify-start items-center'>
                    {t("profile.role")}: {t(`dashboard.users.roles.${roleKey}`) || t("noUser")}
                </Box>
                <Box className='flex justify-start items-center'>
                    {t("dashboard.users.email")}: {user.email || t("noUser")}
                </Box>
                <Box className='flex justify-start items-center'>
                    {t("dashboard.users.bio")}: {user.bio || t("noUser")}
                </Box>
            </Menu>
        </div>
    );
};

export default UserDetailsMenu;
