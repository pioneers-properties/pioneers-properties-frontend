import React, { useContext } from 'react';
import ItemCardDetails from '../../../components/global-components/item-card-details/ItemCardDetails';
import { Context } from '../../../context/Context';


const ProjectItem = ({ 
        item,
        developerId,
        relatedItems,
        commentItem,
        replyItem,
        editItemComment,
        deleteItemComment,
     }) => {
    const { 
        projectTypeKeyMap,
        addProjectToFavorites,
        removeProjectFromFavorites,
        userProjectFavorites,
        onProjectRate,
        rating,
        setRating,
     } = useContext(Context);
    return (
        <ItemCardDetails 
            item={item}
            relatedItems={relatedItems}
            developerId={developerId}
            relatedItem="projects"
            RelatedItemPath="/project"
            itemPath="/projects"
            commentItem={commentItem}
            replyItem={replyItem}
            editItemComment={editItemComment}
            deleteItemComment={deleteItemComment}
            itemTypeKeyMap={projectTypeKeyMap}
            itemTypes="projectTypes"
            itemType="projectType"
            similarItems="similarProjects"
            addItemToFavorites={addProjectToFavorites}
            removeItemFromFavorites={removeProjectFromFavorites}
            userItemFavorites={userProjectFavorites}
            onRate={onProjectRate}
            rating={rating}
            setRating={setRating}
        />
    );
};

export default ProjectItem;