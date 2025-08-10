import React, { useContext, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Box } from "@mui/material";
import Header from "../../../components/dashboard-components/Header";
import ProjectList from "../../../components/dashboard-components/project/projectList/ProjectList";
import ProjectSummary from "../../../components/dashboard-components/project/projectSummary/ProjectSummary";
import ProjectCharts from "../../../components/dashboard-components/project/project-charts/ProjectCharts";
import useRedirectLoggedOutUser from "../../../customHook/useRedirectLoggedOutUser";
import { selectIsLoggedIn } from "../../../redux/features/auth/authSlice";
import { CALC_PROJECTTYPE, getProjects } from "../../../redux/features/project/projectSlice";
// import Loader from "../../../components/global-components/Loader";
import { Context } from "../../../context/Context";
import "react-confirm-alert/src/react-confirm-alert.css";
import i18n from "../../../translation/i18n";



const ProjectsDashboard = () => {
  useRedirectLoggedOutUser("/");

  // Get the current language from i18n for the useEffect dependency
  const currentLanguage = i18n.language;
  // A hook to access the redux dispatch function
  const dispatch = useDispatch();
  // Context
  const { 
    t, 
    user,
  } = useContext(Context);

  // Selecting Login Status
  const isLoggedIn = useSelector(selectIsLoggedIn);
  // project State Selecting
  const { projects, isError, message } = useSelector(
    (state) => state.project
  );

    // calculate projects
    useEffect(() => {
      dispatch(CALC_PROJECTTYPE(projects));
    }, [dispatch, projects]);

  // Effect of getting condition
  useEffect(() => {
      if (isLoggedIn && (user?.role === "admin" || user?.role === "superadmin" || user?.role === "author")) {
      dispatch(getProjects());
      }
  }, [dispatch, isLoggedIn, user, currentLanguage]);


  return (
    <Box className="w-full" p="20px">
    {/* {isLoading && <Loader />} */}
    <Box display="flex" justifyContent="space-between" alignItems="center">
      <Header title={t("dashboard.dashboard.title")} subtitle={t("dashboard.dashboard.subtitle")} />
    </Box>
    <ProjectSummary projects={projects} />
    <ProjectCharts projects={projects} />
    <ProjectList 
      projects={projects} 
      isError={isError}
      message={message}
      isLoggedIn={isLoggedIn}
      currentLanguage={currentLanguage}
    />
  </Box>
  )
}

export default ProjectsDashboard;