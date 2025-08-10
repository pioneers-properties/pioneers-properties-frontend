import React, {useState, useEffect, useContext} from 'react';
import {SearchContainer} from "../../global-components/search-container/SearchContainer";
import ChangeRole from "../changeRole/ChangeRole";
import { FaTrashAlt } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { deleteUser, getUsers, getPendingUsers } from "../../../redux/features/auth/authSlice";
import { confirmAlert } from "react-confirm-alert";
import "react-confirm-alert/src/react-confirm-alert.css";
import {
  FILTER_USERS,
  selectUsers,
  FILTER_PENDING_USERS,
  selectPendingUsers
} from "../../../redux/features/auth/filterSlice";
import ReactPaginate from "react-paginate";
import Header from "../Header";
import { tokens } from "../../../theme";
import { useTheme } from "@mui/material";
import TableContainer from '@mui/material/TableContainer';
import "./UserSearch.css"
import { Context } from '../../../context/Context';
import { getUserFavorites, getUserCompares } from "../../../redux/features/property/propertySlice";
import { getUserProjectFavorites, getUserProjectCompares } from "../../../redux/features/project/projectSlice";


const UsersList = () => {
  // Translation
  const { 
    t, 
    i18n,
    roleKeyMap,
    userPropertyFavoritesMap,
    setUserPropertyFavoritesMap,
    userPropertyCompareMap,
    setUserPropertyCompareMap,
    userProjectFavoritesMap,
    setUserProjectFavoritesMap,
    userProjectCompareMap,
    setUserProjectCompareMap,
  } = useContext(Context);
  const columns = [
    { id: 's/n', label: 's/n' },
    { id: 'name', label: t("dashboard.users.userName") },
    {
      id: 'email',
      label: t("dashboard.users.email"),
    },
    {
      id: "score",
      label: t("dashboard.users.score"),
    },
    {
      id: 'propertyFavorite',
      label: t("homeContainer.propertyFavorite"),
    },
    {
      id: 'propertyCompare',
      label: t("homeContainer.propertyCompare"),
    },
    {
      id: 'projectFavorite',
      label: t("homeContainer.projectFavorite"),
    },
    {
      id: 'projectCompare',
      label: t("homeContainer.projectCompare"),
    },
    {
      id: 'role',
      label: t("dashboard.users.role"),
    },
    {
      id: 'changeRole',
      label: t("dashboard.users.changeRole"),
    },
    {
      id: 'actions',
      label: t("actions"),
    },
    {
      id: 'verificationStatus',
      label: t("dashboard.users.verificationStatus"),
    },
  ];

  // To Access Auth State
  const { users, pendingUsers } = useSelector(
    (state) => state.auth
  );

    // Combine users and pendingUsers for display
  const allUsers = React.useMemo(() => [
    ...(users || []),
    ...(pendingUsers || [])
  ], [users, pendingUsers]);

  // A hook to access the redux store's state. 
  const filteredUsers = useSelector(selectUsers);
  const filteredPendingUsers = useSelector(selectPendingUsers);

  // Combine filtered users and filtered pending users for display
  const combinedFilteredUsers = React.useMemo(() => [
    ...(filteredUsers || []),
    ...(filteredPendingUsers || [])
  ], [filteredUsers, filteredPendingUsers]);

  // A hook to access the redux dispatch function.
  const dispatch = useDispatch();
  
  // Getting Users
  useEffect(() => {
    dispatch(getUsers());
  }, [dispatch]);

  // Get Pending Users
  useEffect(() => {
    dispatch(getPendingUsers());
  }, [dispatch]);

  // To Access Auth State To Get User Favorites
  useEffect(() => {
    if (users && users.length > 0) {
      users.forEach(async (user) => {
        try {
          const res = await dispatch(getUserFavorites(user._id));
          // The payload may be {favoriteProperties: [...]}
          const favoriteProperties = res.payload?.favoriteProperties || [];
          setUserPropertyFavoritesMap((prev) => ({ ...prev, [user._id]: favoriteProperties }));
        } catch (e) {
          setUserPropertyFavoritesMap((prev) => ({ ...prev, [user._id]: [] }));
        }
      });
    }
  }, [dispatch, users, setUserPropertyFavoritesMap]);

  // To Access Auth State To Get User Compares
  useEffect(() => {
    if (users && users.length > 0) {
      users.forEach(async (user) => {
        try {
          const res = await dispatch(getUserCompares(user._id));
          const compareProperties = res.payload?.compareProperties || [];
          setUserPropertyCompareMap((prev) => ({ ...prev, [user._id]: compareProperties }));
        } catch (e) {
          setUserPropertyCompareMap((prev) => ({ ...prev, [user._id]: [] }));
        }
      });
    }
  }, [dispatch, users, setUserPropertyCompareMap]);


    // To Access Auth State To Get User Favorites
  useEffect(() => {
    if (users && users.length > 0) {
      users.forEach(async (user) => {
        try {
          const res = await dispatch(getUserProjectFavorites(user._id));
          // The payload may be {favoriteProjects: [...]}
          const favoriteProjects = res.payload?.favoriteProperties || [];
          setUserProjectFavoritesMap((prev) => ({ ...prev, [user._id]: favoriteProjects }));
        } catch (e) {
          setUserProjectFavoritesMap((prev) => ({ ...prev, [user._id]: [] }));
        }
      });
    }
  }, [dispatch, users, setUserProjectFavoritesMap]);

  // To Access Auth State To Get User Compares
  useEffect(() => {
    if (users && users.length > 0) {
      users.forEach(async (user) => {
        try {
          const res = await dispatch(getUserProjectCompares(user._id));
          const compareProjects = res.payload?.compareProjects || [];
          setUserProjectCompareMap((prev) => ({ ...prev, [user._id]: compareProjects }));
        } catch (e) {
          setUserProjectCompareMap((prev) => ({ ...prev, [user._id]: [] }));
        }
      });
    }
  }, [dispatch, users, setUserProjectCompareMap]);


  // Theme Colors Mode
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);


  // Search State
  const [search, setSearch] = useState("");

  // openUserSearch State
  const [openUserSearch, setOpenUserSearch] = useState(true);
  const allProperties = useSelector((state) => state.property.properties || []);
  const getUserScore = (user, allProperties) => {
    if (!user || !allProperties) return 0;
    // Only count properties created by this user (user._id === property.user) and user is seller/agent
    const userProperties = allProperties.filter(
      (prop) => prop.user === user._id && (user.role === 'seller' || user.role === 'agent')
    );
    // List of fields to check
    const fields = [
      'propertyType', 'price', 'beds', 'baths', 'cars', 'size', 'area',
      'floorPlanImage', 'video', 'listingDate', 'status', 'isFeatured', 'hasShow',
      'isOffPlan', 'liveDemo', 'keyFeatures', 'locationFeatures', 'paymentPlan',
      'commissions', 'features', 'tags'
    ];
    let score = 0;
    userProperties.forEach((prop) => {
      // Check if at least one of the fields is present and truthy
      const hasAnyField = fields.some(field => {
        if (Array.isArray(prop[field])) return prop[field].length > 0;
        if (typeof prop[field] === 'object' && prop[field] !== null) return Object.keys(prop[field]).length > 0;
        return !!prop[field];
      });
      if (hasAnyField) score += 1;
    });
    return score;
  };

  // Removing Users
  const removeUser = async (id) => {
    await dispatch(deleteUser(id));
    dispatch(getUsers());
    dispatch(getPendingUsers());
  };

  // confirmDelete Function
  const confirmDelete = (id) => {
    confirmAlert({
      title: "Delete This User",
      message: "Are you sure to do delete this user?",
      buttons: [
        {
          label: "Delete",
          onClick: () => removeUser(id),
        },
        {
          label: "Cancel",
          onClick: () => alert("Click No"),
        },
      ],
    });
  };

  // USERS FILTER
  useEffect(() => {
    dispatch(FILTER_USERS({ users: allUsers, search }));
  }, [dispatch, allUsers, search]);

  // Filter pending users as well
  useEffect(() => {
    dispatch(FILTER_PENDING_USERS({ pendingUsers, search }));
  }, [dispatch, pendingUsers, search]);

  // Begin Pagination
  const itemsPerPage = 5;
  const [itemOffset, setItemOffset] = useState(0);

  const endOffset = itemOffset + itemsPerPage;
  const currentItems = combinedFilteredUsers.slice(itemOffset, endOffset);
  const pageCount = Math.ceil(combinedFilteredUsers.length / itemsPerPage);

  // Invoke when user click to request another page.
  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % combinedFilteredUsers.length;
    setItemOffset(newOffset);
  };

  // End Pagination

 
  // set Open For User Search
  useEffect(() => {
    if (search === "") {
      setOpenUserSearch(true);
    } else {
      setOpenUserSearch(false);
    }
  }, [search]);
  
  const searchCloseHandle = ()=> {
    setSearch("");
    setOpenUserSearch(true);
  };

  return (
    <div className="flex flex-col justify-center items-center user-list w-full">
    <div className="flex flex-col users-search">
      <Header title={t("dashboard.users.allUsers")} />
        <SearchContainer
          style={{
              color: colors.grey[500],
          }}
          SearchChange={(e)=> setSearch(e.target.value)}
          SearchValue={search}
          searchCloseHandle={searchCloseHandle}
          openSearch={openUserSearch}
      />
    </div>
    <TableContainer>
      <div 
      className="p-5 w-full">
        {/* Table */}
        {users.length === 0 ? (
          <p>{t("dashboard.noUsers")}</p>
        ) : (
          <table className='w-full table overflow-x-scroll'>
            <thead>
                <tr>
                {columns.map((column) => (
                  <th
                    key={column.id}
                  >
                    {column.label}
                  </th>
                ))}
                </tr>
              </thead>
              <tbody>
                {currentItems.map((user, index) => {
                  const { _id, name, email, role } = user;
                  const normalizedRole = role?.trim().toLowerCase();
                  const roleKey = roleKeyMap[normalizedRole] || roleKeyMap[role] || "subscriber";
                  // Determine verification status
                  const isUserVerified = users.some(u => u._id === user._id);
                  // Only show favorites/compares for the current user
                  return (
                    <tr key={_id}>
                      <td>{index + 1}</td>
                      <td>{name}</td>
                      <td>{email}</td>
                      <td>{getUserScore(user, allProperties)}</td>
                      <td>
                        {userPropertyFavoritesMap[_id] && userPropertyFavoritesMap[_id].length > 0 ? (
                          <div className="flex flex-col gap-2">
                            {userPropertyFavoritesMap[_id].map((prop) => (
                              <div key={prop._id} className="flex items-center gap-2">
                                <img
                                  src={prop.image?.filePath || prop.image || "https://i.ibb.co/4pDNDk1/avatar.png"}
                                  alt={i18n.language === 'ar' ? prop.name_ar : prop.name}
                                  className="h-8 w-12 object-cover rounded"
                                />
                                <span>{i18n.language === 'ar' ? prop.name_ar : prop.name || prop._id}</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          t("noFavoriteItems")
                        )}
                      </td>
                      <td>
                        {userPropertyCompareMap[_id] && userPropertyCompareMap[_id].length > 0 ? (
                          <div className="flex flex-col gap-2">
                            {userPropertyCompareMap[_id].map((prop) => (
                              <div key={prop._id} className="flex items-center gap-2">
                                <img
                                  src={prop.image?.filePath || prop.image || "https://i.ibb.co/4pDNDk1/avatar.png"}
                                  alt={i18n.language === 'ar' ? prop.name_ar : prop.name}
                                  className="h-8 w-12 object-cover rounded"
                                />
                                <span>{i18n.language === 'ar' ? prop.name_ar : prop.name || prop._id}</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          t("noComparison")
                        )}
                      </td>

                      <td>
                        {userProjectFavoritesMap[_id] && userProjectFavoritesMap[_id].length > 0 ? (
                          <div className="flex flex-col gap-2">
                            {userProjectFavoritesMap[_id].map((prop) => (
                              <div key={prop._id} className="flex items-center gap-2">
                                <img
                                  src={prop.image?.filePath || prop.image || "https://i.ibb.co/4pDNDk1/avatar.png"}
                                  alt={i18n.language === 'ar' ? prop.name_ar : prop.name}
                                  className="h-8 w-12 object-cover rounded"
                                />
                                <span>{i18n.language === 'ar' ? prop.name_ar : prop.name || prop._id}</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          t("noFavoriteItems")
                        )}
                      </td>
                      <td>
                        {userProjectCompareMap[_id] && userProjectCompareMap[_id].length > 0 ? (
                          <div className="flex flex-col gap-2">
                            {userProjectCompareMap[_id].map((prop) => (
                              <div key={prop._id} className="flex items-center gap-2">
                                <img
                                  src={prop.image?.filePath || prop.image || "https://i.ibb.co/4pDNDk1/avatar.png"}
                                  alt={i18n.language === 'ar' ? prop.name_ar : prop.name}
                                  className="h-8 w-12 object-cover rounded"
                                />
                                <span>{i18n.language === 'ar' ? prop.name_ar : prop.name || prop._id}</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          t("noComparison")
                        )}
                      </td>
                      <td>{t(`dashboard.users.roles.${roleKey}`)}</td>
                      <td>
                        <ChangeRole _id={_id} email={email} />
                      </td>
                      <td className="flex justify-center items-center">
                        <span>
                          <FaTrashAlt
                            className="cursor-pointer"
                            size={20}
                            color="red"
                            onClick={() => confirmDelete(_id)}
                          />
                        </span>
                      </td>
                      <td>
                        {isUserVerified ? t("dashboard.users.verified") : t("dashboard.users.notVerified")}
                      </td>
                    </tr>
                  );
                })}
              </tbody>         
            </table>
        )}
        <hr />
      </div>
      <ReactPaginate
        breakLabel="..."
        nextLabel="Next"
        onPageChange={handlePageClick}
        pageRangeDisplayed={3}
        pageCount={pageCount}
        previousLabel="Prev"
        renderOnZeroPageCount={null}
        containerClassName="pagination"
        pageLinkClassName="page-num"
        previousLinkClassName="page-num"
        nextLinkClassName="page-num"
        activeLinkClassName="activePage"
      />
    </TableContainer>
  </div>
  )
}

export default UsersList