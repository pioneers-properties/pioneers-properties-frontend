import React from 'react';
import MainCardDetails from '../../../components/global-components/main-card-details/MainCardDetails';


const BlogItem = ({ 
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
            similarItems="similarBlogs"
            RelatedItemPath="/blog"
            itemPath="/blogs"
            likeItem={likeItem}
            commentItem={commentItem}
            replyItem={replyItem}
            editItemComment={editItemComment}
            deleteItemComment={deleteItemComment}
            unlikeItem={unlikeItem}
        />
    );
};

export default BlogItem;