import React, { useContext, useState, useCallback } from 'react';
import {Box, Menu, MenuItem, ListItemIcon, Divider, IconButton, Tooltip} from '@mui/material';
import {RiLoginCircleLine} from 'react-icons/ri';
import {RiLogoutCircleLine} from 'react-icons/ri';
import {IconComponent} from './IconComponent';
import { FiUsers } from "react-icons/fi";
import { NavLink } from "react-router-dom";
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import { AgentSellerLink, ShowOnLogin, ShowOnLogout } from "../../../protect/HiddenLink";
import Profile from "../../global-components/profile/Profile";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import { AdminAuthorLink } from "../../../protect/HiddenLink";
import { tokens } from "../../../theme";
import { useTheme } from "@mui/material";
import { Context } from '../../../context/Context';
import { UserName } from "./UserName"
import { motion } from "framer-motion";



export const AccountMenu = ()=> {

  // App Context
  const { 
    t,
    joinState, 
    goToRegister,
    goToLogin,
    logoutUser,
    anchorEl,
    setAnchorEl,
    handleAccountClose,
   } = useContext(Context);
  // Profile Title Showing States
  const [profileShowTitle, setProfileShowTitle] = useState(true);
  // Profile Content Showing States
  const [profileShowContent, setProfileShowContent] = useState(false);

  // Boolean Method For Anchor Element
  const open = Boolean(anchorEl);
  // Memoize the handleClick function to avoid re-creating it on every render
  const handleClick = useCallback((event) => {
    setAnchorEl(event.currentTarget);
  }, [setAnchorEl]);

  // Memoize the profileHandling function to avoid re-creating it on every render
  const profileHandling = useCallback(() => {
    setProfileShowTitle(false);
    setProfileShowContent(true);
  }, [setProfileShowTitle, setProfileShowContent]);



  // Theme Colors Mode
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <React.Fragment>
      <Box 
        style={{
          color: colors.grey[900],
        }}
        sx={{ display: 'flex', alignItems: 'center', textAlign: 'center' }}>
        <Tooltip title={t("account")} placement="bottom" arrow>
          <motion.div
              whileHover={{
                scale: 1.2,
                backdropFilter: "blur(3.5px)",
                webkitBackdropFilter: "blur(3.5px)",
                transition: {
                  delay: 0.2,
                  duration: 0.4,
                },
          }}>
          <IconButton 
            size="small" 
            aria-haspopup="true"
            onClick={handleClick}
            aria-controls={open ? 'account-menu' : undefined}
            aria-expanded={open ? 'true' : undefined}
            >
          <IconComponent
              icon={<FiUsers />} />
          </IconButton>
          </motion.div>
        </Tooltip>
      </Box>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleAccountClose}
        MenuListProps={{
          'aria-labelledby': 'basic-button',
        }}
        sx={{
          '& .MuiMenu-paper': {
            backgroundColor: colors.grey[900],
          },
        }}
      >
      <Box 
        style={{
          color: colors.grey[500],
        }}
        className="flex flex-col">
        {
          joinState ?
          (<Box
            className="register-title w-full flex justify-center items-center p-3">
            <h3
            style={{
              color: colors.grey[500],
            }}
          >{t("profile.registerTitle")}</h3>
          </Box>
          )
        : null
          }
      </Box>
        <div
          className='flex flex-col justify-center items-center w-full'
          style={{
            color: colors.grey[500],
          }}
          >
          <ShowOnLogin>
            <UserName onClick={handleAccountClose} />
            <Divider />
            <MenuItem className="w-full h-full">
              {profileShowTitle && 
                <NavLink className="flex flex-row justify-center items-center w-full" onClick={profileHandling}>
                  <ListItemIcon>
                    <AccountCircleIcon />
                  </ListItemIcon>
                  {t("profile.name")}
                </NavLink>}
              {profileShowContent && <Box className="flex flex-col justify-center items-center w-full">
                <Profile setProfileShowTitle={setProfileShowTitle} setProfileShowContent={setProfileShowContent} />
              </Box>}
            </MenuItem>
            <Divider />
          </ShowOnLogin>
          <ShowOnLogout>
            <MenuItem className="w-full h-full" onClick={goToRegister}>
              <button
                  className="flex flex-row justify-center items-center w-full"
                  style={{
                    color: colors.grey[500],
                  }}>
                  <ListItemIcon>
                    <ExitToAppIcon fontSize="small" />
                  </ListItemIcon>
                  {t("registerForm.signUp")}
              </button>
            </MenuItem>
            <Divider />
          </ShowOnLogout>
          <ShowOnLogout>
            <MenuItem className="w-full h-full" onClick={goToLogin}>
              <button 
                className="flex flex-row justify-center items-center w-full"
                style={{
                    color: colors.grey[500],
                  }}
                >
                  <ListItemIcon>
                    <RiLoginCircleLine fontSize="small" />
                  </ListItemIcon>
                  {t("registerForm.Login")}
              </button>
            </MenuItem>
            <Divider />
          </ShowOnLogout>
          <>
            <AdminAuthorLink>
              <MenuItem onClick={handleAccountClose} className="w-full h-full">
                <NavLink
                    to='/properties-dashboard'
                    className="flex flex-row justify-center items-center w-full"
                  >
                    <ListItemIcon>
                      <AdminPanelSettingsIcon fontSize="small" />
                    </ListItemIcon>
                      {t("registerForm.adminPanel")}
                </NavLink>
              </MenuItem>
            </AdminAuthorLink>
            <AgentSellerLink>
              <MenuItem onClick={handleAccountClose} className="w-full h-full">
                <NavLink
                    to='/user-properties'
                    className="flex flex-row justify-center items-center w-full"
                  >
                    <ListItemIcon>
                      <AdminPanelSettingsIcon fontSize="small" />
                    </ListItemIcon>
                      {t("registerForm.userPanel")}
                </NavLink>
              </MenuItem>
            </AgentSellerLink>
          </>
          {/* <ShowOnLogin>
          <Divider />
            <MenuItem onClick={goToQuestions} className="w-full h-full">
              <NavLink className="flex flex-row justify-center items-center w-full">
                <ListItemIcon>
                  <BsQuestionSquareFill />
                </ListItemIcon>
                    {t("questions")}
              </NavLink>
            </MenuItem>
          </ShowOnLogin> */}
          <ShowOnLogin>
          <Divider />
            <MenuItem onClick={logoutUser} className="w-full h-full">
              <button 
                className="flex flex-row justify-center items-center w-full"
                style={{
                    color: colors.grey[500],
                  }}>
                <ListItemIcon>
                  <RiLogoutCircleLine />
                </ListItemIcon>
                    {t("registerForm.Logout")}
              </button>
            </MenuItem>
          </ShowOnLogin>
        </div>
      </Menu>
    </React.Fragment>
  )
}