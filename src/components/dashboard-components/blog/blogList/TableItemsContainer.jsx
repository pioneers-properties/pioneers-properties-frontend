import React, { useContext } from 'react';
import TableContainer from '@mui/material/TableContainer';
import { Link } from "react-router-dom";
import { Box } from "@mui/material";
import DOMPurify from "dompurify";
import { FaEdit, FaTrashAlt } from "react-icons/fa";
import "../../__table.scss";
import { Context } from '../../../../context/Context';
import { useTranslation } from "react-i18next";

export default function TableItemsContainer({
  blogs, 
  ItemsStatesBar,
  confirmDelete,
  currentBlogs,
}) {
  // Context App
  const { colors, shortenText } = useContext(Context);
  // Translation
  const { t } = useTranslation();

  const columns = [
    { id: 'id', label: 'Id' },
    { id: "name", label: t("dashboard.name") },
    { id: "itemImage", label: t("dashboard.itemImage") },
    { id: "category", label: t("dashboard.category") },
    { id: 'description', label: t('dashboard.description') },
    { id: 'tagsList', label: t('dashboard.tagsList') },
    ...(blogs?.blogItems ? [{ id: 'blogsItems', label: t('blogsItems') }] : []),
    { id: "actions", label: t("actions") },
  ];

  const translatedCurrentBlogs = (currentBlogs || []).map(blog => {
    return {
      _id: blog._id,
      name: blog.name,
      image: blog.image,
      description: blog.description,
      tags: blog.tags,
      category: blog.category,
      blogItems: (blog.blogItems || []).map(item => {
        return {
          _id: item._id, // Ensure each item has a unique identifier
          name: item.name,
          image: item.image,
          description: item.description
        };
      }),
    };
  });

  return (
    <Box className="table-container w-full"> 
      <style>
        {`
          .table tbody tr td {
            color: ${colors.grey[500]}
          }
        `}
      </style>
      <hr />
      {ItemsStatesBar}
      <TableContainer className="w-full">
        <div className="w-full table">
          {blogs.length === 0 ? (
            <p>-- {t("dashboard.NoItemsFound")}...</p>
          ) : (
            <table className='w-full overflow-x-scroll'>
              <thead>
                <tr style={{ backgroundColor: colors.grey[900] }}>
                  {columns.map((column) => (
                    <th key={column.id} style={{ color: colors.grey[500] }}>
                      {column.label}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {translatedCurrentBlogs.map((blog, index) => {
                  const { _id, name, image, description, tags, category, blogItems } = blog;
                  return (
                    <tr key={_id} style={{ backgroundColor: colors.grey[900] }}>
                      <td>{index + 1}</td>
                      <td>{name ? shortenText(name, 16) : t("noItem")}</td>
                      <td>
                        {image ? (
                          <img src={image.filePath} alt={image.fileName} style={{ width: '100px', height: '100px', margin: '0 5px' }} />
                        ) : (
                          t("noItem")
                        )}
                      </td>
                      <td>{category || t("noItem")}</td>
                      <td align="right">
                        {description ? (
                          <Box dangerouslySetInnerHTML={{
                            __html: DOMPurify.sanitize(shortenText(description, 50))
                          }} />
                        ) : (
                          t("noItem")
                        )}
                      </td>
                      <td>
                        {tags ? (
                          <div className="tags">
                            {tags.map((tag, index) => (
                              <span className="tag" key={index}>{tag}</span>
                            ))}
                          </div>
                        ) : (
                          t("noItem")
                        )}
                      </td>
                      {blogItems?.name && (
                        <td>
                            {blogItems.map((blogItem) => {
                              const { _id, name, image, description } = blogItem;
                              return (
                                <div key={_id}>
                                  <span>{name ? shortenText(name, 16) : t("noItem")}</span>
                                  {image ? (
                                    <img src={image.filePath} alt={image.fileName} style={{ width: '50px', height: '50px' }} />
                                  ) : (
                                    t("noItem")
                                  )}
                                  {description ? (
                                    <Box dangerouslySetInnerHTML={{
                                      __html: DOMPurify.sanitize(description)
                                    }} />
                                  ) : (
                                    t("noItem")
                                  )}
                                </div>
                              );
                            })}
                        </td>
                      )}
                      <td className="icons">
                        <span>
                          <Link to={`/edit-blog/${_id}`}>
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
