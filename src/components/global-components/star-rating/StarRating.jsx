import React, { useContext, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import { Context } from '../../../context/Context';

export const StarRating = ({ item, onRate, rating, setRating }) => {
    // Translation
    const { t, i18n } = useContext(Context);
    const stars = [1, 2, 3, 4, 5]; // 5-star rating system

    // Get loading and error states from Redux
    const { isLoading, isError, message } = useSelector((state) => state.property);

    useEffect(() => {
        setRating(item?.rating || 0); // Update local state when item rating changes
    }, [item, setRating]);

    return (
        <div className="star-rating item-font p-2 w-full flex flex-row justify-around items-center"
             style={{ 
                direction: i18n.language === 'ar' ? 'rtl' : 'ltr',
            }}
        >
            <span>
                {t("homeContainer.rating")}:
            </span>
            <div className='flex flex-row justify-evenly items-center'>
                {rating > 0 && <p className='item-font'>{t("homeContainer.rated")} {rating} {t("homeContainer.outOf")} 5</p>}
                {stars.map((star) => (
                    <span
                        className='item-font'
                        key={star}
                        onClick={() => onRate(star, item)}
                        style={{ cursor: "pointer", color: star <= rating ? "gold" : "gray" }}
                    >
                        {star <= rating ? <AiFillStar /> : <AiOutlineStar />}
                    </span>
                ))}
                {isLoading && <p>Loading...</p>}
                {isError && <p style={{ color: 'red' }}>{message}</p>}
            </div>
        </div>
    );
};
