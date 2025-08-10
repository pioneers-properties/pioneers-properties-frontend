import React from 'react';
import CommentSection from '../../../components/video-components/comment-section/CommentSection';
import { likeItem, unlikeItem, commentItem, replyItem, editComment, deleteComment } from '../../../redux/features/video/videoSlice'; // Import the new actions



const CommentVideo = ({ video, colors, user }) => {
    return (
        <CommentSection 
            item={video}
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

export default CommentVideo;