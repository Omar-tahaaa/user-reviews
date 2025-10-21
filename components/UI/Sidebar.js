"use client";

import React, { useEffect, useState, useCallback } from "react";
import {
  Layout,
  Select,
  Typography,
  Avatar,
  Dropdown,
  Button,
  App,
  Space,
  Card,
  Divider,
  Grid,
  Flex,
} from "antd";
import {
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
  MoreOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useProjects } from "@/src/context/ProjectContext";
import { useAuth } from "@/src/context/AuthContext";
import { useRouter } from "next/router";
import axios from "axios";

const { Sider } = Layout;
const { Title, Text } = Typography;
const { Option } = Select;
const { useBreakpoint } = Grid;

const Sidebar = ({
  onProjectChange,
  userDetails = null,
  profileData = null,
}) => {
  const { handleSignOut } = useAuth();
  const { data: session } = useSession();

  const [profile, setProfile] = useState(null);
  const router = useRouter();

  const { projects, selectedProject, setSelectedProject } = useProjects();

  const [fetchedUserDetails, setFetchedUserDetails] = useState(null);
  const screens = useBreakpoint();

  const isDesktop = screens.lg;
  const isTablet = screens.md && !screens.lg;

  // Fetch user details
  const fetchUserDetails = useCallback(async () => {
    try {
      const response = await axios.get(`/api/user/${session.user.id}`);
      // The response.data is the user object directly, not wrapped
      setFetchedUserDetails(response.data);
    } catch (error) {
      console.error("Error fetching user details:", error);
    }
  }, [session?.user?.id]);

  useEffect(() => {
    if (session?.user?.id) {
      fetchUserDetails();
    }

    if (userDetails) {
      setProfile(userDetails);
      return;
    }

    let isMounted = true;
    async function loadProfile() {
      try {
        if (!session?.user) return;

        if (isMounted) setProfile(session?.user);
      } catch (error) {
        console.error("Error loading profile:", error);
      }
    }
    loadProfile();
    return () => {
      isMounted = false;
    };
  }, [session?.user, userDetails, fetchUserDetails]);

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    router.push("/");
  };

  const items = [
    {
      key: "profile",
      label: (
        <Link href="/profile">
          <Space>
            <UserOutlined /> Profile
          </Space>
        </Link>
      ),
    },
    {
      key: "settings",
      label: (
        <Link
          href="/settings"
          style={{ display: "flex", alignItems: "center" }}
        >
          <SettingOutlined style={{ marginRight: 8 }} />
          Settings
        </Link>
      ),
    },
    {
      key: "logout",
      label: (
        <span
          style={{
            display: "flex",
            alignItems: "center",
            color: "#d4380d",
            cursor: "pointer",
          }}
          onClick={handleSignOut}
        >
          <LogoutOutlined style={{ marginRight: 8 }} />
          Log out
        </span>
      ),
    },
  ];

  // Fixed: Properly extract data from all sources
  const currentUser = session?.user || null;

  // Get the actual user data, handling both wrapped and unwrapped formats
  const userData =
    userDetails?.user || userDetails || fetchedUserDetails || profile;

  const displayName =
    profileData?.name || userData?.name || currentUser?.name || "User";
  const displayEmail =
    profileData?.email ||
    userData?.email ||
    currentUser?.email ||
    "email@example.com";
  const displayAvatar =
    profileData?.avatar || userData?.avatar || currentUser?.image;

  if (isDesktop) {
    return (
      <Sider
        width={280}
        style={{
          background: "#f0f2f5",
          padding: 16,
          height: "100vh",
          position: "sticky",
          top: 0,
          overflow: "auto",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Title level={3} style={{ color: "#1890ff", textAlign: "center" }}>
          <Link href="/">ReviewHub</Link>
        </Title>
        <Divider />

        <Text
          strong
          style={{ fontSize: "16px", marginBottom: "16px", display: "block" }}
        >
          Project
        </Text>

        <Select
          value={selectedProject}
          onChange={handleProjectClick}
          style={{ width: "100%", marginTop: 8 }}
          size="large"
        >
          {projects.map((project) => (
            <Option key={project} value={project}>
              {project}
            </Option>
          ))}
        </Select>

        <Divider />

        {projects.slice(1).map((project) => (
          <Card
            key={project}
            size="small"
            hoverable
            style={{
              marginBottom: 8,
              border:
                selectedProject === project ? "1px solid #1890ff" : undefined,
            }}
            onClick={() => handleProjectClick(project)}
          >
            {project}
          </Card>
        ))}

        <Divider />

        <Card
          bordered
          style={{
            background: "#fff",
            marginTop: "auto",
            position: "sticky",
            bottom: 0,
          }}
        >
          <Flex justify="space-between" align="center">
            <Space>
              <Avatar size={40} src={displayAvatar} icon={<UserOutlined />} />
              <div>
                <div style={{ fontWeight: 600 }}>{displayName}</div>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  {displayEmail}
                </Text>
              </div>
            </Space>
            <Dropdown menu={{ items }} trigger={["click"]}>
              <Button
                type="text"
                icon={<MoreOutlined />}
                style={{ alignItems: "start" }}
              />
            </Dropdown>
          </Flex>
        </Card>
      </Sider>
    );
  }

  // Top horizontal bar for medium and mobile screens
  return (
    <div
      style={{
        background: "#f0f2f5",
        padding: isTablet ? "12px 24px" : "6px 12px",
        borderBottom: "1px solid #ddd",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: isTablet ? 12 : 4,
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <Title
        level={isTablet ? 4 : 5}
        style={{ color: "#1890ff", margin: 0, flex: "0 0 auto" }}
      >
        <Link href="/">ReviewHub</Link>
      </Title>

      <Select
        value={selectedProject}
        onChange={handleProjectClick}
        style={{ width: isTablet ? 220 : 140 }}
        size="middle"
      >
        {projects.map((project) => (
          <Option key={project} value={project}>
            {project}
          </Option>
        ))}
      </Select>

      <Dropdown menu={{ items }} trigger={["click"]}>
        <Button icon={<MoreOutlined />} />
      </Dropdown>
    </div>
  );
};

export default Sidebar;
