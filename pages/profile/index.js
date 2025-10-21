"use client";

import React, { useState, useEffect } from "react";
import {
  Layout,
  Button,
  Typography,
  Modal,
  Form,
  Input,
  Avatar,
  Row,
  Col,
  Spin,
  App,
} from "antd";
import { UserOutlined } from "@ant-design/icons";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import axios from "axios";
import ProfileComponent from "@/components/UI/ProfileComponent";
import Sidebar from "@/components/UI/Sidebar";
import { useProjects } from "@/src/context/ProjectContext";

export default function Profile() {
  const { data: session, status, update } = useSession();
  const { projects, selectedProject, setSelectedProject } = useProjects();
  const { notification } = App.useApp();

  const router = useRouter();

  const [userDetails, setUserDetails] = useState(null);
  const [editingProfile, setEditingProfile] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isAvatarModalVisible, setIsAvatarModalVisible] = useState(false);
  const [previewAvatar, setPreviewAvatar] = useState(null);
  const [pageLoading, setPageLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [avatarLoading, setAvatarLoading] = useState(false);

  const [fileList, setFileList] = useState([]);
  const [reviews, setReviews] = useState([]);

  const predefinedAvatars = [
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
  ];

  const [profileForm] = Form.useForm();

  useEffect(() => {
    if (session?.user?.id) {
      fetchUserDetails();
      fetchUserReviews();
    }
  }, [session]);

  const fetchUserDetails = async () => {
    try {
      setPageLoading(true);
      const response = await axios.get(`/api/user/${session.user.id}`);
      setUserDetails(response.data);
    } catch (error) {
      console.error("Error fetching user details:", error);

      notification.error({
        message: "Failed to Load User Details",
      });
    } finally {
      setPageLoading(false);
    }
  };

  const fetchUserReviews = async () => {
    try {
      const response = await axios.get(`/api/user/${session.user.id}/reviews`);
      setReviews(response.data || []);
    } catch (error) {
      setReviews([]);
    }
  };

  useEffect(() => {
    if (status === "loading") return;

    if (!session) {
      router.push("/login");
      return;
    }
  }, [session, status, router]);

  const currentUser = session?.user || null;
  const avatar = userDetails?.avatar;

  const profileData = currentUser
    ? {
        name: userDetails?.name || currentUser.name || "Guest User",
        email: userDetails?.email || currentUser.email || "guest@example.com",
        avatar: avatar,
        totalReviews: reviews.length || 0,
        userId: currentUser.id,
        joinDate: userDetails?.createdAt,
      }
    : null;

  const handleEditProfile = () => {
    if (!currentUser) return;

    profileForm.setFieldsValue({
      name: profileData.name,
      email: profileData.email,
    });
    setIsModalVisible(true);
  };

  const handleAvatarChange = () => {
    setIsAvatarModalVisible(true);
    setPreviewAvatar(null);
    setFileList([]);
  };

  const handleProfileUpdate = async (values) => {
    try {
      const response = await axios.put(`/api/user/${currentUser.id}`, {
        name: values.name,
        email: values.email,
        avatar: userDetails?.avatar,
      });
      setUserDetails((prev) => ({
        ...prev,
        name: values.name,
        email: values.email,
      }));

      if (session?.user) {
        session.user.name = values.name;
        session.user.email = values.email;
      }

      notification.success({ message: "Profile Updated" });
      setIsModalVisible(false);
      profileForm.resetFields();
    } catch (error) {
      const msg = error.response?.data?.error;

      if (msg === "Email already exists") {
        notification.error({
          message: "This email is already in use. Please choose another one.",
        });
      } else {
        notification.error({ message: "Update Failed" });
      }
    }
  };

  const handleAvatarSave = async () => {
    if (!previewAvatar) {
      notification.warning({
        message: "No Avatar Selected",
      });
      return;
    }
    setAvatarLoading(true);
    try {
      const response = await axios.put(`/api/user/${currentUser.id}`, {
        avatar: previewAvatar,
      });

      if (response.status === 200) {
        setUserDetails((prev) => ({ ...prev, avatar: previewAvatar }));

        notification.success({
          message: "Avatar Updated",
        });

        setIsAvatarModalVisible(false);
        setPreviewAvatar(null);
      } else {
        throw new Error("Failed to update avatar");
      }
    } catch (error) {
      console.error("Avatar update error:", error);

      notification.error({
        message: "Avatar Update Failed",
      });
    } finally {
      setAvatarLoading(false);
    }
  };

  const handleModalCancel = () => {
    setIsModalVisible(false);
    profileForm.resetFields();
  };

  const handlePredefinedAvatarSelect = (avatarUrl) => {
    setPreviewAvatar(avatarUrl);
    setFileList([]);
  };

  const handleAvatarCancel = () => {
    setIsAvatarModalVisible(false);
    setPreviewAvatar(null);
    setFileList([]);
  };

  if (status === "loading") {
    return (
      <Layout style={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
          }}
        >
          <Spin size="large" />
        </div>
      </Layout>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <Layout style={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      <Sidebar
        selectedProject={selectedProject}
        onProjectChange={setSelectedProject}
        userDetails={userDetails}
        profileData={profileData}
      />

      <ProfileComponent
        profileData={profileData}
        loading={formLoading}
        onEditProfile={handleEditProfile}
        onAvatarChange={handleAvatarChange}
      />

      {/* Profile Edit Modal */}
      <Modal
        title="Edit Profile"
        open={isModalVisible}
        onCancel={handleModalCancel}
        footer={null}
      >
        <Form
          form={profileForm}
          layout="vertical"
          onFinish={handleProfileUpdate}
        >
          <Form.Item
            label="Full Name"
            name="name"
            rules={[{ required: true, message: "Please enter your name" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Email Address"
            name="email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Please enter a valid email" },
            ]}
          >
            <Input />
          </Form.Item>

          <div
            style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}
          >
            <Button onClick={handleModalCancel}>Cancel</Button>
            <Button type="primary" htmlType="submit" loading={formLoading}>
              Save Changes
            </Button>
          </div>
        </Form>
      </Modal>

      {/* Avatar Change Modal */}
      <Modal
        title="Change Avatar"
        open={isAvatarModalVisible}
        onCancel={handleAvatarCancel}
        footer={[
          <Button key="cancel" onClick={handleAvatarCancel}>
            Cancel
          </Button>,
          <Button
            key="save"
            type="primary"
            onClick={handleAvatarSave}
            loading={avatarLoading}
          >
            Save Avatar
          </Button>,
        ]}
        width={600}
      >
        <div style={{ textAlign: "center", marginBottom: "24px" }}>
          <Avatar
            size={120}
            src={previewAvatar || avatar}
            icon={!previewAvatar && !avatar && <UserOutlined />}
            style={{
              border: "4px solid #f0f0f0",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
            }}
          />
          <div style={{ marginTop: "16px" }}>
            <Typography.Text type="secondary">
              {previewAvatar ? "New Avatar Preview" : "Current Avatar"}
            </Typography.Text>
          </div>
        </div>

        <div>
          <Typography.Title level={5} style={{ marginBottom: "16px" }}>
            Choose from Predefined Avatars
          </Typography.Title>
          <Row gutter={[16, 16]}>
            {predefinedAvatars.map((avatar, index) => (
              <Col key={index} xs={8} sm={6} md={4}>
                <div
                  style={{
                    cursor: "pointer",
                    textAlign: "center",
                    padding: "8px",
                    border:
                      previewAvatar === avatar
                        ? "2px solid #1890ff"
                        : "2px solid transparent",
                    borderRadius: "8px",
                    transition: "all 0.3s ease",
                  }}
                  onClick={() => handlePredefinedAvatarSelect(avatar)}
                >
                  <Avatar
                    size={60}
                    src={avatar}
                    style={{ boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)" }}
                  />
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </Modal>
    </Layout>
  );
}
