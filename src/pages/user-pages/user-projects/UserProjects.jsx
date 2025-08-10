import React, { useContext, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Box } from "@mui/material";
import Header from "../../../components/dashboard-components/Header";
import ProjectList from "../../../components/dashboard-components/project/projectList/ProjectList";
import ProjectSummary from "../../../components/dashboard-components/project/projectSummary/ProjectSummary";
import ProjectCharts from "../../../components/dashboard-components/project/project-charts/ProjectCharts";
import useRedirectLoggedOutUser from "../../../customHook/useRedirectLoggedOutUser";
import { selectIsLoggedIn } from "../../../redux/features/auth/authSlice";
// import Loader from "../../../components/global-components/Loader";
import { Context } from "../../../context/Context";
import { CALC_PROJECTTYPE, getMyProjects } from "../../../redux/features/project/projectSlice";


const UserProjects = () => {
    useRedirectLoggedOutUser("/login");
    // A hook to access the redux dispatch function
    const dispatch = useDispatch();

    // Context
    const { 
        t,
        user,
    } = useContext(Context);

    // Selecting Login Status
    const isLoggedIn = useSelector(selectIsLoggedIn);

    // Project State Selecting
    const { projects, isError, message } = useSelector(
        (state) => state.project
    );

    // Effect of getting condition
    useEffect(() => {
        if (isLoggedIn && (user?.role === "seller" || user?.role === "agent")) {
        dispatch(getMyProjects());
        }
    }, [dispatch, isLoggedIn, user]);


    // calculate projects
    useEffect(() => {
      dispatch(CALC_PROJECTTYPE(projects));
    }, [dispatch, projects]);
  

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
    />
  </Box>
  )
}

export default UserProjects;