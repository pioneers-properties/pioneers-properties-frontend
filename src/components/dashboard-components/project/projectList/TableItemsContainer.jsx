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
  projects,
  confirmDelete,
  currentItems,
}) {
  // Context App
  const { colors, shortenText, itemOptionKeyMap, statusKeyMap } = useContext(Context);
  // Translation for UI elements (like column headers, "No items found", etc.)
  const { t } = useTranslation(); // No need for i18n here, as it's not used for project data translation

  // Columns for the table
  // These labels are translated using `t()` from react-i18next, which is correct.
  const columns = useMemo(() => [ // Memoize columns as they don't change often
    { id: 'id', label: 'Id' },
    { id: "name", label: t("dashboard.name") },
    { id: "developerName", label: t("dashboard.developerName") },
    { id: "user", label: t("dashboard.user") },
    { id: 'description', label: t('dashboard.description') },
    { id: "projectTypes", label: t("projectType") },
    { id: "units", label: t("dashboard.units") },
    { id: "itemOption", label: t("itemOption") },
    { id: "itemPrice", label: t("dashboard.itemPrice") },
    { id: "itemImage", label: t("dashboard.itemImage") },
    { id: "projectImages", label: t("dashboard.projectImages") },
    { id: "threeDImages", label: t("dashboard.threeDImages") },
    { id: "itemVideo", label: t("dashboard.itemVideo") },
    { id: "itemDocument", label: t("dashboard.itemDocument") },
    { id: 'location', label: t('dashboard.location') },
    { id: "hasShowing", label: t("dashboard.hasShowing") },
    { id: "isFeatured", label: t("dashboard.isFeatured") },
    { id: "isOffPlan", label: t("dashboard.isOffPlan") },
    { id: "status", label: t("status") },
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
    const source = (currentItems && currentItems.length > 0) ? currentItems : (projects || []);
    return source.map((project) => ({
      ...project, // Spread all projects from the backend
      // Ensure user data is always available, even if it's null/undefined from backend
      user: project.user || { name: '', email: '', phone: '', photo: '', role: '', bio: '' },
    }));
  }, [currentItems, projects]);

  console.log(memoizedCurrentItems);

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
                {memoizedCurrentItems.map((project, index) => {
                  const {
                    _id,
                    name,
                    developerName,
                    description,
                    itemTypes,
                    projectOption,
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
                  } = project;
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
                        {developerName ? developerName : t("noItem")}
                      </td>
                      <td><UserDetailsMenu user={user} /></td>
                      <td align="right">
                        {description ? (
                          <div dangerouslySetInnerHTML={{
                            __html: DOMPurify.sanitize(shortenText(description, 50)),
                          }}></div>
                        ) : t("noItem")}
                      </td>
                      <td align="right">
                        {itemTypes?.join(', ')}
                      </td>
                      <td>
                      {/* First, check if the units array exists and has items */}
                      {(project.units && project.units.length > 0) ? (
                        <ul className='flex flex-col justify-center items-center' style={{ margin: '0.25rem' }}>
                          {/* Then, map over each unit to display its details */}
                          {project.units.map((unit) => (
                            <li className='p-2 flex flex-col justify-center items-center border' key={unit.type} style={{ margin: '0.25rem' }}>
                              <strong>{t("dashboard.unit")}: {unit.label}</strong>
                              <span>
                                {t("dashboard.beds")}: {unit.beds}
                              </span>
                              <span>{t("dashboard.baths")}: {unit.baths}</span>
                              <span>{t("dashboard.cars")}: {unit.cars}</span>
                              <span>{t("dashboard.size")}: {unit.size}</span>
                              <div className='flex flex-col justify-center items-center'>
                                <span>{t("dashboard.floorPlanImage")}</span>
                                {unit?.floorPlanImage ? (
                                  <img src={unit.floorPlanImage.filePath || unit?.floorPlanImage} alt={unit.label} />
                                ) : (
                                  t("noImg")
                                )}
                              </div>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        // Display a fallback message if there are no units
                        <span>{t('dashboard.NoItemsFound')}</span>
                      )}
                      </td>
                      <td>
                        {projectOption ? t(`itemOptions.${itemOptionKeyMap[projectOption] || projectOption}`) : t("noItem")}
                      </td>
                      <td>
                        <span>{price ? `${price}` : <p>{t("noItem")}</p>}</span>
                      </td>
                      <td>
                        {image ? (
                          <img src={image.filePath} alt={image.fileName} />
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
                            title="Project Video"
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
                          <Link to={`/edit-project/${_id}`}>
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
