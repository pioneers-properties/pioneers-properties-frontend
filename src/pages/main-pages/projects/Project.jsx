import React, { useContext, useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { 
  getProject, 
  selectProject, 
  selectIsLoading, 
  getRelatedProjects,
  commentItem,
  replyItem,
  editComment,
  deleteComment,
 } from "../../../redux/features/project/projectSlice";
import ProjectItem from "./ProjectItem";
import ItemSpinner from "../../../components/global-components/ItemSpinner";
import { Context } from '../../../context/Context';


const Project = () => {
    const { id } = useParams();
    const { i18n, developers } = useContext(Context);
    const dispatch = useDispatch();
    // Get the current language from i18n for the useEffect dependency
    const currentLanguage = i18n.language;
    const [project, setProject] = useState();
    const relatedProjects = useSelector((state) => state.project.relatedProjects);
    const [developerId, setDeveloperId] = useState("");
    const projectItem = useSelector(selectProject);
    const isLoading = useSelector(selectIsLoading);
    
    // getProject
    useEffect(() => {
        dispatch(getProject(id));
    }, [dispatch, id, currentLanguage]);

      useEffect(() => {
        if (projectItem) {
          setProject(projectItem);
            if (projectItem.itemType && id) { // Ensure itemType and id exist before fetching related blogs
                dispatch(getRelatedProjects({ itemType: projectItem.itemType, projectId: id }));            }
        }
    }, [projectItem, dispatch, id, currentLanguage]);

    // Match related developer
    useEffect(() => {
      if (project && developers) {
        const matchedDeveloper = developers.find(
          (developer) => developer.developerName === project.developerName
        );
        setDeveloperId(matchedDeveloper?.id || matchedDeveloper?._id || "");
      }
    }, [project, developers]);

    // Show loader while fetching data
    if (isLoading || !project) {
        return (
            <Box className="flex justify-center items-center w-full">
                <ItemSpinner relatedItems={relatedProjects} />
            </Box>
        );
    }

  return (
      <Box className='mt-3' id="project">
          <ProjectItem 
            relatedItems={relatedProjects} 
            developerId={developerId}
            item={project} 
            commentItem={commentItem}
            replyItem={replyItem}
            editItemComment={editComment}
            deleteItemComment={deleteComment}
             />
      </Box>
    );
  };

export default Project;