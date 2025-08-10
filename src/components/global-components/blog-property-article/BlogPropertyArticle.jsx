import React, { useContext } from 'react'
import { Context } from '../../../context/Context'
import { MdOutlineBed } from "react-icons/md";
import { FaShower } from "react-icons/fa";
import { IoCarSportOutline } from "react-icons/io5";
import { TfiRulerAlt2 } from "react-icons/tfi";
import { Link } from 'react-router-dom';
import DOMPurify from "dompurify";


export const BlogPropertyArticle = ({
    name,
    itemType,
    image,
    price,
    beds,
    baths,
    cars,
    size,
    id,
}) => {
    
    const { t, propertyTypeKeyMap, shortenText } = useContext(Context);
  return (
      <article className="blog-property-article flex gap-3 mb-4">
            <Link to={`/property/${id}`}>
                {image?.filePath ? (
                    <img
                        className="w-[60px] h-[40px] object-cover flex-shrink-0"
                        src={image.filePath}
                        alt={image.fileName || "property image"}
                        loading="lazy"
                    />
                    ) : (
                        <img
                            className="w-[60px] h-[40px] object-cover flex-shrink-0"
                            src={typeof image === "string" ? image : "/fallback.jpg"}
                            alt={typeof image === "string" ? image : "fallback image"}
                            loading="lazy"
                        />
                    )}
            </Link>
            <div className="text-[9px] leading-tight max-w-[180px]">
                {
                    name ?
                    <Link to={`/property/${id}`}>
                        <p className="font-semibold leading-tight">
                            {name}
                        </p>
                    </Link>
                    : null
                }
                {
                    price ?
                    <p className="mt-1">
                        {t("homeContainer.priceLabel")}
                        <span className="font-semibold">
                            {price}
                        </span>
                    </p>
                    : null
                }
            <div className="flex items-center gap-1 mt-1">
                {
                    beds ?
                    <>
                        <MdOutlineBed />
                        <span>{beds}</span>
                    </>
                    : null
                }
                {
                    baths ?
                    <>
                        <FaShower />
                        <span>{baths}</span>
                    </>
                    : null
                }
                {
                    cars ?
                    <>
                        <IoCarSportOutline />
                        <span>{cars}</span>
                    </>
                    : null
                }
            </div>
            {
                size ?
                <div className="flex items-center gap-1 mt-1">
                    <TfiRulerAlt2 />
                    <span>
                        <div dangerouslySetInnerHTML={{
                                __html: DOMPurify.sanitize(shortenText(size, 50)),
                                }}></div>
                    </span>
                </div>
                : null
            }
            {
                itemType ?
                <p className="uppercase font-semibold mt-1">
                    {t(`propertyTypes.${propertyTypeKeyMap[itemType] || itemType}`)}
                </p>
                : null
            }
            </div>
        </article>
  )
}
