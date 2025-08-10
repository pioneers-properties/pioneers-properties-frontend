import React from 'react';
import MainCardDetails from '../../../components/global-components/main-card-details/MainCardDetails';


const videoItem = ({ 
    item, 
    relatedItems, 
    likeItem,
    commentItem,
    replyItem,
    editItemComment,
    deleteItemComment,
    unlikeItem,
}) => {

    return (
        <MainCardDetails 
            item={item}
            relatedItems={relatedItems}
            similarItems="similarVideos"
            RelatedItemPath="/video"
            itemPath="/videos"
            likeItem={likeItem}
            commentItem={commentItem}
            replyItem={replyItem}
            editItemComment={editItemComment}
            deleteItemComment={deleteItemComment}
            unlikeItem={unlikeItem}
        />
    );
};

export default videoItem;