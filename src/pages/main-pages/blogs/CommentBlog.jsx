import React from 'react';
import CommentSection from '../../../components/portfolio-components/comment-section/CommentSection';
import { likeItem, unlikeItem, commentItem, replyItem, editComment, deleteComment } from '../../../redux/features/blog/blogSlice'; // Import the new actions




const CommentBlog = ({ blog, colors, user }) => {
    return (
        <CommentSection 
            item={blog}
            colors={colors}
            user={user}
            likeItem={likeItem}
            unlikeItem={unlikeItem}
            commentItem={commentItem}
            replyItem={replyItem}
            editItemComment={editComment}
            deleteItemComment={deleteComment}
        />
    );
};

export default CommentBlog;