import React, { useMemo, useCallback } from "react";
import { useSelector } from "react-redux";
import { selectUser } from "../../../redux/features/auth/authSlice";

export const UserName = () => {
  // A hook to access the redux store's state.
  const user = useSelector(selectUser);

  // Memoize the shortenText function to avoid re-creating it on every render
  const shortenText = useCallback((text, n) => {
    if (text.length > n) {
      return text.substring(0, n).concat("...");
    }
    return text;
  }, []);

  // Memoize the username value to avoid unnecessary re-computations
  const username = useMemo(() => user?.name || "...", [user]);

  return (
    <p className="flex flex-row mb-3 justify-around items-center w-full">
      Hi, {shortenText(username, 9)}
    </p>
  );
};