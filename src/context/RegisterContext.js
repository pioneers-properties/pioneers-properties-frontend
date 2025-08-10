// src/context/RegisterContext.js
import React, { createContext, useState } from "react";


export const RegisterContext = createContext();
export const RegisterProvider = ({ children }) => {
  const [password, setPassword] = useState("");
  return (
    <RegisterContext.Provider value={{ password, setPassword }}>
      {children}
    </RegisterContext.Provider>
  );
};