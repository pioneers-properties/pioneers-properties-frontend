import React from "react";
const { useSelector } = require("react-redux");
const {
  selectIsLoggedIn,
  selectUser,
} = require("../redux/features/auth/authSlice");

// Show OnLogin
export const ShowOnLogin = ({ children }) => {
  const isLoggedIn = useSelector(selectIsLoggedIn);

  if (isLoggedIn) {
    return <>{children}</>;
  }
  return null;
};

// Show OnLogout
export const ShowOnLogout = ({ children }) => {
  const isLoggedIn = useSelector(selectIsLoggedIn);

  if (!isLoggedIn) {
    return <>{children}</>;
  }
  return null;
};

// Show On Admin || Author || superadmin
export const AdminAuthorLink = ({ children }) => {
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const user = useSelector(selectUser);

  if (isLoggedIn && (user?.role === "admin" || user?.role === "superadmin" || user?.role === "author")) {
    return <>{children}</>;
  }
  return null;
};

// Show On Agent || Seller
export const AgentSellerLink = ({ children }) => {
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const user = useSelector(selectUser);

  if (isLoggedIn && (user?.role === "agent" || user?.role === "seller")) {
    return <>{children}</>;
  }
  return null;
};