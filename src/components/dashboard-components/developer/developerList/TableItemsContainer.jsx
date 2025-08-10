import React, { useContext, useMemo } from 'react';
import TableContainer from '@mui/material/TableContainer';
import { Link } from "react-router-dom";
import DOMPurify from "dompurify";
import { FaEdit, FaTrashAlt } from "react-icons/fa";
import { useTranslation } from "react-i18next"; // Keep this for UI translations (e.g., column headers)
import "../../__table.scss";
import { Context } from '../../../../context/Context';
import { Box } from "@mui/material";

export default function TableItemsContainer({
  developers,
  confirmDelete,
  currentItems,
}) {
  // Context App
  const { colors, shortenText } = useContext(Context);
  // Translation for UI elements (like column headers, "No items found", etc.)
  const { t } = useTranslation(); // No need for i18n here, as it's not used for developer data translation

  // Columns for the table
  // These labels are translated using `t()` from react-i18next, which is correct.
  const columns = useMemo(() => [ // Memoize columns as they don't change often
    { id: 'id', label: 'Id' },
    { id: "developerName", label: t("dashboard.developerName") },
    { id: 'description', label: t('dashboard.description') },
    { id: "itemImage", label: t("dashboard.itemImage") },
    { id: "actions", label: t("actions") },
  ], [t]); // Re-memoize if 't' function changes (e.g., language switch)

  const memoizedCurrentItems = useMemo(() => {
    const source = Array.isArray(currentItems) && currentItems.length > 0 ? currentItems : (Array.isArray(developers) ? developers : []);
    return source.map((developer) => ({
      ...developer, // Spread all developers from the backend
      // Ensure user data is always available, even if it's null/undefined from backend
      user: developer.user || { name: '', email: '', phone: '', photo: '', role: '', bio: '' },
    }));
  }, [currentItems, developers]);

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
                {memoizedCurrentItems.map((developer, index) => {
                  const {
                    _id,
                    developerName,
                    description,
                    image,
                  } = developer;
                  return (
                    <tr key={_id}
                      style={{
                        backgroundColor: colors.grey[900],
                      }}
                    >
                      <td>{index + 1}</td>
                      <td>
                        {developerName ? developerName : t("noItem")}
                      </td>
                      <td align="right">
                        {description ? (
                          <div dangerouslySetInnerHTML={{
                            __html: DOMPurify.sanitize(shortenText(description, 50)),
                          }}></div>
                        ) : t("noItem")}
                      </td>
                      <td className="flex items-center justify-center">
                        {image ? (
                          <div
                            className="w-[200px] overflow-hidden rounded-lg p-2"
                          >
                            <img src={image.filePath} alt={image.fileName} />
                          </div>
                        ) : (
                          <p>{t("noImg")}</p>
                        )}
                      </td>
                      <td className="icons">
                        <span>
                          <Link to={`/edit-developer/${_id}`}>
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
