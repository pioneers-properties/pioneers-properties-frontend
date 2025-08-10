import React, { useContext } from 'react';
import { Box } from '@mui/material';
import { NavLink } from 'react-router-dom';
import "./RelatedItems.css";
import { Context } from '../../../context/Context';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import useSliderSettings from '../useSliderSettings';
import { useTranslation } from 'react-i18next';
import ArrowHover from '../arrow-hover/ArrowHover';


const RelatedItems = ({ relatedItems, RelatedItemPath, similarItems }) => {
    // useTranslation 
    const { t } = useTranslation();

    // Slider settings
    const settings = useSliderSettings(relatedItems || []);
  return (
    <div className="flex justify-center items-center w-full mb-2" id="similarItems">
        <Box className={`${relatedItems?.length === 0 ? "" : "itemSlider"} mb-3`}>
            {relatedItems?.length === 0 ? (
                <Box className="w-full flex flex-center justify-center">
                    {t("notFound")} {t(`${similarItems}`)}
                </Box>
                ) : 
                (
                    <Box>
                        <h3 className="section__title mb-2 p-3">{t(`${similarItems}`)}</h3>
                        <Slider {...settings}>
                            {relatedItems && relatedItems.slice(0, relatedItems.length === 1 ? 1 : 23).map((item, index) => (
                            <Box key={index}>
                                <Item RelatedItemPath={RelatedItemPath} item={item} />
                            </Box>
                            ))}
                        </Slider>
                    </Box>
                )
            }
        </Box>
    </div>
  );
};

export default RelatedItems;

function Item(props) {
    const { shortenText } = useContext(Context);
    const { i18n, t } = useContext(Context); // Ensure you have access to i18n context

    return (
        <article className="related-item flex flex-col justify-center items-center">
            <span className='flex justify-center items-center'>
                {props.item?.image && (
                    <img
                        src={props.item.image.filePath}
                        alt={props.item.image.fileName}
                        className="responsive-image" // Add a class for responsive images
                    />
                )}
            </span>

            {props.item?.videoUrl ? (
                <div className='mt-2'>
                    <iframe
                        title='video'
                        src={props.item?.videoUrl}
                        style={{ width: '100%', height: '100%', border: 0, borderRadius: '5px' }}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>
                ) 
                :
                null
            }
            <Box className="flex flex-row justify-between items-center w-full">
                <NavLink 
                    to={`${props.RelatedItemPath}/${props.item._id}`}
                    underline="none" 
                    style={{direction: i18n.language === 'ar' ? 'rtl' : 'ltr'}}
                    className="read-more item-font flex">
                    <span>
                        {t("readMore")}
                    </span>
                    <ArrowHover />
                </NavLink>
                <h3>
                    {props.item?.name ? (
                        <div className="item-title">
                            {props.item && 
                            <h4 className='item-title item-font'>
                                {shortenText(props.item.name, 16)}
                            </h4>}
                        </div>
                    ) : null}
                </h3>
            </Box>
        </article>
    );
}