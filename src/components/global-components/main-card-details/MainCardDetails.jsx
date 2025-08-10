import React, { useState, useContext, useCallback } from 'react';
import { Box } from '@mui/material';
import DOMPurify from "dompurify";
import { Context } from '../../../context/Context';
import CommentSection from '../comment-section/CommentSection';
import { useSelector } from 'react-redux';
import {Link} from "react-router-dom";
import { IoMdArrowBack, IoMdArrowForward } from "react-icons/io";
import RelatedItems from '../related-items/RelatedItems';
import ImageModel from '../ImageModel';


const MainCardDetails = ({ 
    item, 
    itemPath, 
    relatedItems, 
    RelatedItemPath,
    relatedItem, 
    likeItem,
    commentItem,
    replyItem,
    editItemComment,
    deleteItemComment,
    unlikeItem,
    similarItems,
}) => {
    const { user } = useSelector(
        (state) => state.auth
    );
    // App Context
    const { shortenText, t, isLTR, colors } = useContext(Context);

    // State for zoomed image
    const [zoomedImage, setZoomedImage] = useState(null);

    // Memoize the function to handle image click
    const handleImageClick = useCallback((image) => {
        setZoomedImage(image);
    }, []);

    // Memoize the function to close zoomed image
    const closeZoomedImage = useCallback(() => {
        setZoomedImage(null);
    }, []);

    return (
        <Box>   
            <Box className="flex justify-start items-center w-full"
            style={{ 
                direction: isLTR ? 'ltr' : 'rtl',
            }}
            >
                <Link
                    to={itemPath}
                    underline="none"
                    className="btn m-2"
                >
            {isLTR ?  <IoMdArrowBack className="cursor-pointer" /> 
            : <IoMdArrowForward className="cursor-pointer" />}
            </Link>
            </Box>
            <Box className="section__item m-2">
                <Box className="w-full mt-2 flex justify-center items-center">
                    {item?.image ? (
                        <span className='item-image'>
                            <img
                                className="cursor-pointer"
                                src={item.image.filePath}
                                alt={item.image.fileName}
                                onClick={() => handleImageClick(item.image.filePath)}
                            />
                             {zoomedImage && (
                                <ImageModel zoomedImage={zoomedImage} closeZoomedImage={closeZoomedImage} />
                            )}
                        </span>
                        )
                        : null
                    }
                    {item?.videoUrl ? (
                        <div className='item-video'>
                            <iframe
                                title='video'
                                src={item?.videoUrl}
                                style={{ width: '100%', height: '100%', border: 0, borderRadius: '5px' }}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                        ) 
                        :
                        null
                    }
                </Box>
                <Box className="section__item-title flex justify-center items-center p-1 mt-2">
                    {item?.name && <h4 className='item-title'>{item.name}</h4>}
                </Box>
                 {item?.category && (
                    <Box
                        className="w-full flex flex-row justify-between items-center"
                        style={{ 
                            color: colors.grey[500],
                            direction: isLTR ? 'ltr' : 'rtl',
                         }}
                        
                    >
                        <span 
                            style={{
                                borderBottom: `1px solid ${colors.grey[500]}`,
                            }}
                            className="found">{t("blog.category")}</span>
                        <p 
                            style={{
                                borderBottom: `1px dashed ${colors.grey[500]}`,
                            }}
                            className="category">
                                {item.category}
                        </p>
                    </Box>
                )}
                <Box className="w-full flex flex-col justify-center items-center mt-2"
                style={{
                    direction: isLTR ? 'ltr' : 'rtl',
                }}
                >
                    <h3>{t("itemDetails.description")}:</h3>
                    {item?.description && (
                        <Box className="p-3 section__item__description">
                            <div
                                dangerouslySetInnerHTML={{
                                    __html: DOMPurify.sanitize(item.description),
                                }}
                            />
                        </Box>
                    )}
                </Box>
            </Box>
            {/* Render Items */}
            {item?.blogItems && item.blogItems.length > 0 && (
                <Box className="flex flex-col">
                    {item.blogItems.map((item, _id) => (
                        <Box key={_id} className="flex flex-col justify-center items-center">
                            <Box className="section__item-title m-2">
                                {item?.name && <h4 className='item-title'>
                                    {item.name}
                                </h4>}
                            </Box>
                            {item?.image ? (
                                <span className='item-image'>
                                    <img
                                        className="cursor-pointer"
                                        src={item.image.filePath}
                                        alt={item.image.fileName}
                                        onClick={() => handleImageClick(item.image.filePath)}
                                    />
                                    {zoomedImage && (
                                        <ImageModel zoomedImage={zoomedImage} closeZoomedImage={closeZoomedImage} />
                                    )}
                                </span>
                                )
                                : null
                            }
                            <Box
                                style={{
                                    direction: isLTR ? 'ltr' : 'rtl',
                                }}
                                dangerouslySetInnerHTML={{
                                    __html: DOMPurify.sanitize(item.description),
                                }}
                            />
                        </Box>
                    ))}
                </Box>
            )}
            <Box className="flex flex-col w-full">
                {/* <span className="flex flex-row items-center">
                    {item?.photo && (
                        <img 
                            src={item.photo} 
                            alt={`${item.user.name}'s avatar`} 
                            style={{ width: '30px', height: '30px', borderRadius: '50%', marginRight: '8px' }} 
                        />
                    )}
                    <strong>
                        {item?.user.name || "Unknown User"}
                    </strong>:    
                </span> */}
                <div className='p-4 w-full flex flex-row justify-between items-center'
                style={{
                    direction: isLTR ? 'ltr' : 'rtl',
                }}
                >
                    <p 
                      style={{
                            borderBottom: `1px solid ${colors.grey[500]}`,
                        }}
                        className="found">{t("createdAt")}</p>
                    <p 
                        style={{
                            borderBottom: `1px dashed ${colors.grey[500]}`,
                        }}
                        className="category"> {shortenText(item.createdAt, 10)}</p>
                </div>
            </Box>
            <Box className="tags w-full mb-2"
            style={{ direction: isLTR ? 'ltr' : 'rtl' }}
            >
                {item?.tags && item?.tags.length > 0 && (
                    <p
                    className="tags-title p-1 flex justify-center items-center"
                    style={
                        isLTR
                        ? { borderLeft: "5px solid var(--color-primary)" }
                        : { borderRight: "5px solid var(--color-primary)" }
                    }
                    >
                    {t("tags")}
                    </p>
                )}
                 {item.comments && 
                    <CommentSection 
                        user={user} 
                        item={item} 
                        colors={colors}
                        likeItem={likeItem}
                        commentItem={commentItem}
                        replyItem={replyItem}
                        editItemComment={editItemComment}
                        deleteItemComment={deleteItemComment}
                        unlikeItem={unlikeItem}
                        />
                }
                <div className="flex flex-wrap">
                    {item?.tags &&
                    item?.tags.length > 0 &&
                    item.tags.map((tag, index) => (
                        <Link key={index} to={`/tags/${tag}`} className="tag m-1">
                        {tag}
                        </Link>
                    ))}
                </div>
            </Box>
            <RelatedItems similarItems={similarItems} relatedItems={relatedItems} RelatedItemPath={RelatedItemPath} relatedItem={relatedItem} />
        </Box>
    );
};

export default MainCardDetails;