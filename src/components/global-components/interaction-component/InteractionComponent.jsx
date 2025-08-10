
import React, { useContext } from "react";
import { Box } from '@mui/material';
import { Context } from "../../../context/Context";
import { StarRating } from "../star-rating/StarRating";
import CommentSection from "../comment-section/CommentSection";


const InteractionComponent = ({ 
    item, 
    colors,
    user,
    onRate,
    rating,
    setRating,
    commentItem,
    replyItem,
    editItemComment,
    deleteItemComment,
 }) => {
  // Context for favorite and compare carts
  const {
      t,
      i18n,
  } = useContext(Context);

  return (
    <Box className="p-6 w-full mx-auto"
      style={{ 
          direction: i18n.language === 'ar' ? 'rtl' : 'ltr',
      }}
    >
      <p className="mb-4 pb-6 item-font w-full flex justify-start items-center"
        style={{
          fontSize: "19px",
          borderBottom: `1px solid ${colors.grey[400]}`,
        }}
      >
        {t("interaction")}
      </p>
      <Box className="w-full flex flex-col justify-between items-center">
        {item?.comments && 
            <CommentSection 
                user={user} 
                item={item} 
                colors={colors}
                commentItem={commentItem}
                replyItem={replyItem}
                editItemComment={editItemComment}
                deleteItemComment={deleteItemComment}
            />
        }
        <StarRating 
            item={item}
            onRate={onRate}
            rating={rating}
            setRating={setRating}
        />
    </Box>
    </Box>
  );
};

export default InteractionComponent;