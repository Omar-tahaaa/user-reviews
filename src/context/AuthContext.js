"use client";
import React, { createContext, useContext } from "react";
import { ExclamationCircleOutlined } from "@ant-design/icons";

import { signOut } from "next-auth/react";
import { App } from "antd";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const { modal } = App.useApp();
  const handleSignOut = () => {
    modal.confirm({
      title: "Confirm Log Out",
      icon: <ExclamationCircleOutlined />,
      content: "Are you sure you want to Log out?",
      okText: "Yes, Log Out",
      okType: "danger",
      cancelText: "Cancel",
      onOk() {
        signOut();
      },
    });
  };

  return (
    <AuthContext.Provider value={{ handleSignOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
