import React, { useContext, useCallback } from "react";
import "./Profile.scss";
import useRedirectLoggedOutUser from "../../../customHook/useRedirectLoggedOutUser";
import { useSelector } from "react-redux";
import Loader from "../Loader";
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import {Link} from "react-router-dom"
import { useTheme } from "@mui/material";
import { tokens } from "../../../theme";
import { useTranslation } from "react-i18next";
import { Context } from '../../../context/Context';
import i18n from "../../../translation/i18n";
    


const Profile = ({setProfileShowTitle, setProfileShowContent}) => {

  // App Context
  const {toggleTab, profile, imagePreview, roleKeyMap} = useContext(Context);

  // Translation
  const { t } = useTranslation();
  // Use Redirect Of LoggedOut User
  useRedirectLoggedOutUser("/");
  // Theme Colors Mode
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  // Auth State Select
  const { isLoading, user } = useSelector(
    (state) => state.auth
  );

  // Memoize the profileHandling function to avoid re-creating it on every render
  const profileHandling = useCallback(() => {
    setProfileShowTitle(true);
    setProfileShowContent(false);
  }, [setProfileShowTitle, setProfileShowContent]);

  // Memoize the goToEditProfile function to avoid re-creating it on every render
  const goToEditProfile = useCallback(() => {
    toggleTab("1");
  }, [toggleTab]);

    // Normalize role to lower case and trim for robustness
    const normalizedRole = profile.role?.trim().toLowerCase();
    // Map to English key for translation
    const roleKey = roleKeyMap[normalizedRole] || roleKeyMap[profile.role];

  return (
      <div>
        {isLoading && <Loader />}
          <div className="flex flex-col justify-center items-center profile w-full"
            style={{
              direction: i18n.language === 'en' ? 'ltr' : 'rtl',
            }}
          >
            <span className="flex flex-col justify-center items-start w-full ml-5">
              <ArrowForwardIcon onClick={profileHandling} />
            </span>
            {!isLoading && user && (
              <div className="content-profile flex flex-col justify-center items-center w-full">
                <div className="profile-photo rounded-full">
                  <img
                    src={imagePreview === null ? user?.photo : imagePreview}
                    alt="ProfileImg"
                    />
                </div>
                <div className="profile-details w-full">
                  <div className="m-2 flex justify-center items-center">
                    <h3
                      style={{
                        color: colors.grey[500],
                      }}
                    >
                      {t("profile.role")}: {t(`dashboard.users.roles.${roleKey}`)}
                    </h3>
                  </div>
                    <p className="w-full mb-3 flex flex-col justify-evenly items-center">{t("profile.profileName")}: {profile.name}</p>
                    <p className="w-full mb-3 flex flex-col justify-evenly items-center">{t("profile.profileEmail")}: {profile.email}</p>
                    <p className="w-full mb-3 flex flex-col justify-evenly items-center">{t("profile.phone")}: {profile.phone}</p>
                    <p className="w-full mb-3 flex flex-col justify-evenly items-center">{t("profile.bio")}: {profile.bio}</p>
                  </div>
                <Link className="btn mb-3" onClick={goToEditProfile} to="/edit-profile">{t("profile.editProfile")}</Link>
              </div>
            )}
          </div>
      </div>
  );
};
export default Profile;