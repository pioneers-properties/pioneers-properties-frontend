import React, { useContext } from 'react';
import TableContainer from '@mui/material/TableContainer';
import { Link } from "react-router-dom";
import DOMPurify from "dompurify";
import { FaEdit, FaTrashAlt } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import "../../__table.scss";
import { Context } from '../../../../context/Context';
import { Box } from "@mui/material";

export default function TableItemsContainer({ 
  videos,
  confirmDelete,
  ItemsStatesBar,
}) {
  // Context App
  const { colors, currentVideos, shortenText } = useContext(Context);
  // Translation
  const { t } = useTranslation();

  const columns = [
    { id: 'id', label: 'Id' },
    { id: "name", label: t("name") },
    { id: "preview", label: t("preview") },
    { id: "category", label: t("category") },
    { id: 'description', label: t('description') },
    { id: 'tagsList', label: t('tagsList') },
    { id: "actions", label: t("actions") },
  ];

  const translatedCurrentVideos = (currentVideos || []).map(item => ({
    _id: item._id,
    name: item.name,
    videoUrl: item.videoUrl,
    category: item.category,
    description: item.description,
    tags: item.tags,
  }));

  console.log(translatedCurrentVideos);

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
      {ItemsStatesBar}
      <TableContainer>
        <div className="table w-full">
          {videos.length === 0 ? (
            <p>-- {t("dashboard.noItem")}...</p>
          ) : (
            <table className='w-full overflow-x-scroll'>
              <thead>
                <tr
                style={{
                  background: colors.grey[900]
                }}
                >
                  {columns.map((column) => (
                    <th key={column.id}
                       style={{
                        color: colors.grey[500]
                      }}
                    >
                      {column.label}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {translatedCurrentVideos.map((item, index) => {
                  const { _id, name, videoUrl, category, description, tags } = item;
                  return (
                    <tr key={_id}
                      style={{
                        background: colors.grey[900]
                      }}
                    >
                      <td>{index + 1}</td>
                      {name ? (
                        <td>{shortenText(name, 16)}</td>
                      ) : null}
                      <td>
                        {videoUrl ? (
                          <iframe
                            src={videoUrl}
                            title={name}
                            style={{ width: '100%', height: '100%', border: 0, borderRadius: '5px' }}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          ></iframe>
                        ) : (
                          <p>{t("dashboard.noItem")}</p>
                        )}
                      </td>
                      <td>{category}</td>
                      <td align="right">
                        <div dangerouslySetInnerHTML={{
                          __html: DOMPurify.sanitize(
                            shortenText(description, 50)
                          ),
                        }}></div>
                      </td>
                      {tags ? (
                        <td className="tags" align="right">
                          {tags.map((tag, index) => (
                            <span className="tag" key={index}>{tag}</span>
                          ))}
                        </td>
                      ) : null}
                      <td className="icons">
                        <span>
                          <Link to={`/edit-video/${_id}`}>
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
