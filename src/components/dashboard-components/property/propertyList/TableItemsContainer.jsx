import React, { useContext, useMemo } from 'react';
import TableContainer from '@mui/material/TableContainer';
import { Link } from "react-router-dom";
import DOMPurify from "dompurify";
import { FaEdit, FaTrashAlt } from "react-icons/fa";
import { useTranslation } from "react-i18next"; // Keep this for UI translations (e.g., column headers)
import "../../__table.scss";
import Video from '../../../global-components/Video';
import { Context } from '../../../../context/Context';
import { Box } from "@mui/material";
import { FaMapLocationDot } from "react-icons/fa6";
import UserDetailsMenu from '../../../global-components/user-details-menu/UserDetailsMenu';

export default function TableItemsContainer({
  properties,
  confirmDelete,
  currentItems,
}) {
  // Context App
  const { colors, shortenText, propertyTypeKeyMap, itemOptionKeyMap, statusKeyMap } = useContext(Context);
  // Translation for UI elements (like column headers, "No items found", etc.)
  const { t } = useTranslation(); // No need for i18n here, as it's not used for property data translation

  // Columns for the table
  // These labels are translated using `t()` from react-i18next, which is correct.
  const columns = useMemo(() => [ // Memoize columns as they don't change often
    { id: 'id', label: 'Id' },
    { id: "name", label: t("dashboard.name") },
    { id: "developerName", label: t("dashboard.developerName") },
    { id: "projectName", label: t("dashboard.projectName") },
    { id: "user", label: t("dashboard.user") },
    { id: 'description', label: t('dashboard.description') },
    { id: "floorPlans", label: t("itemDetails.floorPlans") },
    { id: "propertyType", label: t("propertyType") },
    { id: "itemOption", label: t("itemOption") },
    { id: "itemPrice", label: t("dashboard.itemPrice") },
    { id: "itemImage", label: t("dashboard.itemImage") },
    { id: "propertyImages", label: t("dashboard.propertyImages") },
    { id: "threeDImages", label: t("dashboard.threeDImages") },
    { id: "itemVideo", label: t("dashboard.itemVideo") },
    { id: "itemDocument", label: t("dashboard.itemDocument") },
    { id: 'location', label: t('dashboard.location') },
    { id: "hasShowing", label: t("dashboard.hasShowing") },
    { id: "isFeatured", label: t("dashboard.isFeatured") },
    { id: "isOffPlan", label: t("dashboard.isOffPlan") },
    { id: "status", label: t("status") },
    { id: "beds", label: t("dashboard.beds") },
    { id: "baths", label: t("dashboard.baths") },
    { id: "cars", label: t("dashboard.cars") },
    { id: "area", label: t("dashboard.area") },
    { id: "listingDate", label: t("dashboard.listingDate") },
    { id: "keyFeatures", label: t("dashboard.keyFeatures") }, // Use base key for UI translation
    { id: "paymentPlan", label: t("dashboard.paymentPlan") }, // Use base key for UI translation
    { id: "downPayment", label: t("dashboard.downPayment") },
    { id: "duringConstruction", label: t("dashboard.duringConstruction") },
    { id: "onHandover", label: t("dashboard.onHandover") },
    { id: "locationFeatures", label: t("dashboard.locationFeatures") }, // Use base key for UI translation
    { id: "features", label: t("dashboard.features") },
    { id: 'tagsList', label: t('dashboard.tagsList') },
    { id: "actions", label: t("actions") },
  ], [t]); // Re-memoize if 't' function changes (e.g., language switch)

  const memoizedCurrentItems = useMemo(() => {
    const source = (currentItems && currentItems.length > 0) ? currentItems : (properties || []);
    return source.map((property) => ({
      ...property, // Spread all properties from the backend
      // Ensure user data is always available, even if it's null/undefined from backend
      user: property.user || { name: '', email: '', phone: '', photo: '', role: '', bio: '' },
    }));
  }, [currentItems, properties]);

  return (
    <Box className="table-container w-full">

      {
        <style>
          {`
          .table tbody tr td {
            color: ${colors.grey[500]}
          }
          `}
        </style>
      }
      <hr />
      <TableContainer>
        <div className="table w-full">
          {memoizedCurrentItems.length === 0 ? (
            <p>-- {t("dashboard.NoItemsFound")}...</p>
          ) : (
            <table className=' w-full overflow-x-scroll'>
              <thead>
                <tr
                style={{
                  backgroundColor: colors.grey[900],
                }}
                >
                  {columns.map((column) => (
                    <th 
                      key={column.id}
                      style={{
                        color: colors.grey[500],
                      }}
                      >
                      {column.label}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {memoizedCurrentItems.map((property, index) => {
                  // Destructure directly from the property object.
                  // These fields (name, description, keyFeatures, etc.)
                  // are expected to already contain the data in the correct language
                  // as provided by the backend.
                  const {
                    _id,
                    name,
                    developerName, // Added developerName field
                    projectName, // Use projectName, not projectNameEn
                    description,
                    itemType,
                    propertyOption,
                    price,
                    image,
                    itemSlideImages,
                    itemThreeDImages,
                    video,
                    videoUrl,
                    document,
                    liveDemo,
                    hasShow,
                    isFeatured,
                    isOffPlan,
                    status,
                    beds,
                    baths,
                    cars,
                    area,
                    listingDate,
                    keyFeatures,
                    paymentPlan,
                    downPayment,
                    duringConstruction,
                    onHandover,
                    locationFeatures,
                    features, // This array should already be in the correct language
                    tags,     // This array should already be in the correct language
                    user
                  } = property;
                  return (
                    <tr key={_id}
                    style={{
                      backgroundColor: colors.grey[900],
                    }}
                    >
                      <td>{index + 1}</td>
                      <td>
                        {name ? shortenText(name, 16) : t("noItem")}
                      </td>
                      <td>
                        {developerName ? shortenText(developerName, 16) : t("noItem")}
                      </td>
                      <td>
                        {projectName ? shortenText(projectName, 16) : t("noItem")}
                      </td>
                      <td><UserDetailsMenu user={user} /></td>
                      <td align="right">
                        {description ? (
                          <div dangerouslySetInnerHTML={{
                            __html: DOMPurify.sanitize(shortenText(description, 50)),
                          }}></div>
                        ) : t("noItem")}
                      </td>
                      <td>
                      {/* First, check if the floorPlans array exists and has items */}
                      {(property.floorPlans && property.floorPlans.length > 0) ? (
                        <ul className='flex flex-col justify-center items-center' style={{ margin: '0.25rem' }}>
                          {/* Then, map over each floorPlan to display its details */}
                          {property.floorPlans.map((floorPlan) => (
                            <li className='p-2 flex flex-col justify-center items-center border' key={floorPlan.type} style={{ margin: '0.25rem' }}>
                              <strong>{t("dashboard.floorPlan")}: {floorPlan.label}</strong>
                              <span>{t("dashboard.size")}: {floorPlan.size}</span>
                              <span>{t("dashboard.itemPrice")}: {floorPlan.price}</span>
                              <div className='flex flex-col justify-center items-center'>
                                <span>{t("dashboard.floorPlanImage")}</span>
                                {floorPlan?.floorPlanImage ? (
                                  <img src={floorPlan.floorPlanImage.filePath || floorPlan.floorPlanImage} alt={floorPlan.label} />
                                ) : (
                                  t("noImg")
                                )}
                              </div>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        // Display a fallback message if there are no floorPlans
                        <span>{t('dashboard.NoItemsFound')}</span>
                      )}
                      </td>
                      <td>
                        {itemType ? t(`propertyTypes.${propertyTypeKeyMap[itemType] || itemType}`) : t("noItem")}
                      </td>
                      <td>
                        {propertyOption ? t(`itemOptions.${itemOptionKeyMap[propertyOption] || propertyOption}`) : t("noItem")}
                      </td>
                      <td>
                        <span>{price ? `${price}` : <p>{t("noItem")}</p>}</span>
                      </td>
                      <td>
                         {image?.filePath ? (  
                          <img
                              className="w-full rounded-t-md"
                              src={image.filePath}
                              alt={image.fileName || "property image"}
                              width="600"
                              height="400"
                              loading="lazy"
                            />
                          ) : (
                            <p>{t("noImg")}</p>
                          )}
                      </td>
                      <td>
                        {Array.isArray(itemSlideImages) && itemSlideImages.length > 0 ? (
                          <div className="image-previews">
                            {itemSlideImages.map((img, idx) => (
                              <img
                                key={idx}
                                src={img.filePath}
                                alt={img.fileName}
                                style={{ width: '50px', height: '50px', margin: '0 5px' }}
                              />
                            ))}
                          </div>
                        ) : (
                          <p>{t("noImg")}</p>
                        )}
                      </td>
                      <td>
                        {Array.isArray(itemThreeDImages) && itemThreeDImages.length > 0 ? (
                          <div className="image-previews">
                            {itemThreeDImages.map((img, idx) => (
                              <img
                                key={idx}
                                src={img.filePath}
                                alt={img.fileName}
                                style={{ width: '50px', height: '50px', margin: '0 5px' }}
                              />
                            ))}
                          </div>
                        ) : (
                          <p>{t("noImg")}</p>
                        )}
                      </td>
                      <td>
                        {video ? (
                          <Video
                            src={video.filePath}
                            poster={video.fileName}
                            controls
                            loop
                            muted
                          />
                        ) : videoUrl ? (
                          <iframe
                            src={videoUrl}
                            title="Property Video"
                            style={{ width: '100%', height: '100%', border: 0, borderRadius: '5px' }}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            referrerPolicy="strict-origin-when-cross-origin"
                          ></iframe>
                        ) : (
                          <span>{t("noItem")}</span>
                        )}
                      </td>
                      <td>
                        {document ? (
                          document.fileType && document.fileType.startsWith("image/") ? (
                            <img
                              src={document.filePath}
                              alt={document.fileName}
                              style={{ width: "50px", height: "50px", objectFit: "cover" }}
                            />
                          ) : document.fileType === "application/pdf" ? (
                            <a href={document.filePath} target="_blank" rel="noopener noreferrer">
                              {document.fileName || t("dashboard.viewDocument")}
                            </a>
                          ) : (
                            <span>{t("noDocument")}</span>
                          )
                        ) : (
                          <span>{t("noDocument")}</span>
                        )}
                      </td>
                      <td align="right">
                        {liveDemo ? (
                          <Link className='flex justify-center items-center' to={liveDemo} target="_blank" rel="noopener noreferrer">
                            <FaMapLocationDot size={30} color={"blue"} />
                          </Link>
                        ) : t("noItem")}
                      </td>
                      <td align="right">
                        {hasShow ? (
                          <span className="has-show">{t("dashboard.yes")}</span>
                        ) : (
                          <span className="no-show">{t("dashboard.no")}</span>
                        )}
                      </td>
                      <td align="right">
                        {isFeatured ? (
                          <span className="is-featured">{t("dashboard.yes")}</span>
                        ) : (
                          <span className="no-featured">{t("dashboard.no")}</span>
                        )}
                      </td>
                      <td align="right">
                        {isOffPlan ? (
                          <span className="is-off-plan">{t("dashboard.yes")}</span>
                        ) : (
                          <span className="no-off-plan">{t("dashboard.no")}</span>
                        )}
                      </td>
                      <td align="right">
                        {status ? (
                          <span className={`status-${status}`}>
                            {t(`statusTypes.${statusKeyMap[status?.trim().toLowerCase()] || status?.trim().toLowerCase() || "unknown"}`)}
                          </span>
                        ) : (
                          <span className="status-unknown">{t("dashboard.noItem")}</span>
                        )}
                      </td>
                      <td align="right">{beds ? beds : 0}</td>
                      <td align="right">{baths ? baths : 0}</td>
                      <td align="right">{cars ? cars : 0}</td>
                      <td align="right">{area ? area : t("dashboard.noItem")}</td>
                      <td align="right">
                        {listingDate ? new Date(listingDate).toLocaleDateString() : t("dashboard.noItem")}
                      </td>
                      {/* keyFeatures */}
                      <td align="right">
                        {keyFeatures ? (
                          <div dangerouslySetInnerHTML={{
                            __html: DOMPurify.sanitize(shortenText(keyFeatures || "", 50)),
                          }}></div>
                        ) : t("noItem")}
                      </td>
                      {/* paymentPlan */}
                      <td align="right">
                        {paymentPlan ? (
                          <div dangerouslySetInnerHTML={{
                            __html: DOMPurify.sanitize(shortenText(paymentPlan || "", 50)),
                          }}></div>
                        ) : t("noItem")}
                      </td>
                      {/* downPayment */}
                      <td align="right">
                        {downPayment ? (
                          downPayment + '%'
                        ) : t("noItem")}
                      </td>
                      {/* duringConstruction */}
                      <td align="right">
                        {duringConstruction ? (
                          duringConstruction + '%'
                        ) : t("noItem")}
                      </td>
                      {/* onHandover */}
                      <td align="right">
                        {onHandover ? (
                          onHandover + '%'
                        ) : t("noItem")}
                      </td>
                      {/* locationFeatures */}
                      <td align="right">
                        {locationFeatures ? (
                          <div dangerouslySetInnerHTML={{
                            __html: DOMPurify.sanitize(shortenText(locationFeatures || "", 50)),
                          }}></div>
                        ) : t("noItem")}
                      </td>
                      {/* features list */}
                      <td align="right">
                        {Array.isArray(features) && features.length !== 0 ? (
                          <ul>
                            {features.map((feature, idx) => (
                              <li className='flex flex-row items-center justify-center' key={idx} style={{ fontSize: "10px" }}>
                                <span>-</span>{feature}
                              </li>
                            ))}
                          </ul>
                        ) : t("noItem")}
                      </td>
                      {Array.isArray(tags) && tags.length > 0 ? (
                        <td className="tags" align="right">
                          {tags.map((tag, idx) => (
                            <span className="tag" key={idx}>{tag}</span>
                          ))}
                        </td>
                      ) : (
                        <td>{t("noItem")}</td>
                      )}
                      <td className="icons">
                        <span>
                          <Link to={`/edit-property/${_id}`}>
                            <FaEdit size={20} color={"green"} />
                          </Link>
                        </span>
                        <span>
                          <FaTrashAlt
                            size={20}
                            color={"red"}
                            onClick={() => confirmDelete(_id)}
                          />
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </TableContainer>
    </Box>
  );
}
