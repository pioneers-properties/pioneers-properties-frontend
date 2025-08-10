import React, { useContext, useCallback } from "react";
import Spinner from "../Spinner";
import { updateUser } from "../../../redux/features/auth/authSlice";
import { toast } from "react-toastify";
import {Box} from '@mui/material';
import { useSelector, useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { useNavigate } from 'react-router-dom'
import { tokens } from "../../../theme";
import { useTheme } from "@mui/material";
import { Context } from "../../../context/Context";
import "./EditProfile.scss";
import PageMenu from "../page-menu/PageMenu";
import ProfileImageUpload from "../profile-image-upload/ProfileImageUpload";

// const cloud_name = process.env.REACT_APP_CLOUD_NAME;
// const upload_preset = process.env.REACT_APP_UPLOAD_PRESET;

const EditProfile = () => {

   // App Context
   const { profile, setProfile, profileImage, setProfileImage, imagePreview, setImagePreview, roleKeyMap, canSeeAdminRoles } = useContext(Context);

   // Translation
   const { t } = useTranslation();
 
   // Use Navigate
   const navigate = useNavigate();
 
   // Theme Colors Mode
   const theme = useTheme();
   const colors = tokens(theme.palette.mode);
 
   // Auth State Select
   const { isLoading } = useSelector((state) => state.auth);
 
   // Use Dispatch
   const dispatch = useDispatch();
 
   // Memoize the handleImageChange function to avoid re-creating it on every render
   const handleImageChange = useCallback((e) => {
     setProfileImage(e.target.files[0]);
     setImagePreview(URL.createObjectURL(e.target.files[0]));
   }, [setProfileImage, setImagePreview]);
 
   // Memoize the handleInputChange function to avoid re-creating it on every render
   const handleInputChange = useCallback((e) => {
     const { name, value } = e.target;
     setProfile({ ...profile, [name]: value });
   }, [profile, setProfile]);
 
   // Memoize the saveProfile function to avoid re-creating it on every render
   const saveProfile = useCallback(
     async (e) => {
       e.preventDefault();
       let imageURL;
       try {
         if (
           profileImage !== null &&
           (profileImage.type === "image/jpeg" ||
             profileImage.type === "image/jpg" ||
             profileImage.type === "image/png")
         ) {
           const image = new FormData();
           image.append("file", profileImage);
           image.append("cloud_name", "dno5mltr6");
           image.append("upload_preset", "yr9jqapv");
 
           // Save image to Cloudinary
           const response = await fetch(
             "https://api.cloudinary.com/v1_1/dno5mltr6/image/upload",
             { method: "post", body: image }
           );
           const imgData = await response.json();
           console.log(imgData);
           imageURL = imgData.url.toString();
         }
 
         // Save profile to MongoDB
         const userData = {
           name: profile.name,
           phone: profile.phone,
           role: profile.role,
           bio: profile.bio,
           photo: profileImage ? imageURL : profile.photo,
         };
 
         dispatch(updateUser(userData));
       } catch (error) {
         toast.error(error.message);
       }
       navigate("/");
     },
     [profileImage, profile, dispatch, navigate]
   );
   

    // Normalize role to lower case and trim for robustness
    const normalizedRole = profile.role?.trim().toLowerCase();
    // Map to English key for translation
    const roleKey = roleKeyMap[normalizedRole] || roleKeyMap[profile.role];
  return (
      <PageMenu 
        firstLinkNav="/edit-profile" firstTitleNav={t("profile.editProfile")}
        secondLinkNav="/change-password" secondTitleNav={t("chPassword.changePassword")}>
        <Box className="profile flex flex-col justify-center items-center">
          <h2>{t("profile.editProfile")}</h2>
          <Box 
            style={{
              border: "1px solid var(--color-primary-variant)",
              borderRadius: "5px",
              boxShadow: "var(--shadow-color)",
              padding : "20px",
            }}
          >
            <form className="w-full profile-form-control" onSubmit={saveProfile}>
            <div className="mt-2 w-full flex flex-col justify-center items-center">
              <ProfileImageUpload
                  imagePreview={imagePreview}
                  handleImageChange={handleImageChange}
                  colors={colors}
                  inputId="mage-upload"
                  title={t("registerForm.uploadProfileImage")}
                />
            </div>
            <div className="mt-2 w-full flex flex-col justify-center items-start">
              <label
                style={{
                  color: colors.grey[500],
                }}
              >{t("profile.nameValue")}:</label>
              <input
                className="profile-input"
                type="text"
                name="name"
                value={profile?.name}
                onChange={handleInputChange}
                style={{ backgroundColor: colors.grey[900] }}
              />
            </div>
            <div className="mt-2 w-full flex flex-col justify-center align-content-center">
              <label
                style={{
                  color: colors.grey[500],
                }}
              >{t("profile.emailValue")}:</label>
              <input
                className="profile-input"
                type="email"
                name="email"
                value={profile?.email}
                onChange={handleInputChange}
                style={{ backgroundColor: colors.grey[900] }}
                disabled
              />
            </div>
            <div className="mt-2 w-full flex flex-col justify-center align-content-center">
              <label
                style={{
                  color: colors.grey[500],
                }}
              >{t("profile.phone")}:</label>
              <input
                className="profile-input"
                type="text"
                name="phone"
                value={profile?.phone}
                onChange={handleInputChange}
                style={{ backgroundColor: colors.grey[900] }}
              />
            </div>
             <div className="w-full flex justify-center items-center mt-2">
              <select
                name="role"
                required
                value={roleKey}
                onChange={handleInputChange}
                style={{
                  backgroundColor: colors.grey[900],
                  padding: '0.5rem',
                  borderRadius: '6px',
                }}
              >
                <option value="" disabled>{t("dashboard.users.roles.selectRole")}</option>
                <option value="agent">{t("dashboard.users.roles.agent")}</option>
                <option value="seller">{t("dashboard.users.roles.seller")}</option>
                <option value="buyer">{t("dashboard.users.roles.buyer")}</option>
                {canSeeAdminRoles(profile) && (
                  <>
                    <option value="superAdmin">{t("dashboard.users.roles.superAdmin")}</option>
                    <option value="admin">{t("dashboard.users.roles.admin")}</option>
                    <option value="author">{t("dashboard.users.roles.author")}</option>
                    <option value="subscriber">{t("dashboard.users.roles.subscriber")}</option>
                  </>
                )}
              </select>
            </div>
            <div className="mt-2 w-full flex flex-col justify-center align-content-center">
              <label
                style={{
                  color: colors.grey[500],
                }}
              >{t("profile.bio")}:</label>
              <textarea
                className="profile-input"
                name="bio"
                value={profile?.bio}
                onChange={handleInputChange}
                style={{ backgroundColor: colors.grey[900] }}
                cols="30"
                rows="10"
              ></textarea>
            </div>
            <Box className="w-1/2 flex justify-center items-center">
              <button type="submit" className="btn mt-2">
                {
                  isLoading ? <Spinner />
                  :
                  <span>{t("profile.updateProfile")}</span>
                }
              </button>
            </Box>
            </form>        
          </Box>
        </Box>
      </PageMenu>
  );
};

export default EditProfile;
