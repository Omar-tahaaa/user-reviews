"use client";

import React, { useState, useEffect } from "react";
import {
  Select,
  Button,
  Typography,
  Modal,
  Form,
  Input,
  App,
  Space,
  Row,
  Col,
  Grid,
  Empty,
  Spin,
} from "antd";
import { PlusOutlined, FilterOutlined } from "@ant-design/icons";
import axios from "axios";
import ReviewCard from "../components/UI/ReviewCard";
import LayoutWithSidebar from "@/components/UI/LayoutWithSidebar";
import { useProjects } from "@/src/context/ProjectContext";
import { useSession } from "next-auth/react";

const { Title } = Typography;
const { Option } = Select;
const { TextArea } = Input;
const { useBreakpoint } = Grid;

export default function Home() {
  const { modal, notification } = App.useApp();
  const screens = useBreakpoint();
  const isMobile = !screens.md;

  const [reviews, setReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const { projects, selectedProject, setSelectedProject } = useProjects();

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [editingReview, setEditingReview] = useState(null);
  const { data: session } = useSession();

  const fetchReviews = async () => {
    setLoadingReviews(true);
    try {
      const res = await axios.get("/api/reviews");
      setReviews(Array.isArray(res.data.reviews) ? res.data.reviews : []);
    } catch {
      setReviews([]);
    }
    setLoadingReviews(false);
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const filteredReviews =
    selectedProject === "All projects"
      ? reviews
      : reviews.filter(
          (review) => review.projectId?.projectName === selectedProject
        );

  const handleAddReview = () => {
    setEditingReview(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditReview = (review) => {
    try {
      if (!review || !review._id || !review.review) {
        notification.error({ message: "Invalid review data" });
      }

      setEditingReview(review);
      form.setFieldsValue({
        projectName: review.projectId?.projectName,
        review: review.review,
      });

      setIsModalVisible(true);
    } catch (error) {
      notification.error({
        message: "Failed to open edit form. Please try again.",
      });
    }
  };

  const handleDeleteReview = async (reviewId) => {
    modal.confirm({
      title: "Are you sure you want to delete this review?",
      content: "This action cannot be undone.",
      okText: "Yes",
      okType: "danger",
      cancelText: "No",
      onOk: async () => {
        try {
          const response = await axios.delete(`/api/reviews/${reviewId}`);
          // Check if the deletion was actually successful
          if (response.data.success) {
            setReviews((prevReviews) => {
              const filteredReviews = prevReviews.filter((review) => {
                const currentReviewId = review._id || review.id;
                const isMatch = String(currentReviewId) === String(reviewId);
                return !isMatch;
              });
              return filteredReviews;
            });

            notification.success({ message: "Review deleted successfully" });
          } else {
            notification.error({
              message: response.data.message || "Failed to delete review",
            });
          }
        } catch (error) {
          if (error.response?.status === 404) {
            notification.error({ message: "Review not found" });
          } else if (error.response?.status === 403) {
            notification.error({
              message: "You are not authorized to delete this review",
            });
          } else if (error.response?.data?.message) {
            notification.error({ message: error.response.data.message });
          } else {
            notification.error({
              message: "Failed to delete review. Please try again.",
            });
          }
        }
      },
    });
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();

      if (!session?.user?.id) {
        notification.error({
          message: "User not found. Please log in and try again.",
        });
        return;
      }

      setSubmitting(true);

      if (editingReview) {
        const response = await axios.put(`/api/reviews/${editingReview._id}`, {
          ...values,
          userId: session.user.id,
        });

        if (response.data?.review) {
          const updated = response.data.review;

          const patched = {
            ...updated,
            userId: {
              _id: session.user.id,
              name: session.user.name || "You",
            },
            projectId: { projectName: values.projectName },
          };

          setReviews((prev) =>
            prev.map((r) => (r._id === patched._id ? patched : r))
          );

          notification.success({
            message: "Success",
            description: "Review updated successfully.",
          });
        } else {
          notification.error({ message: "Failed to update review" });
        }
      } else {
        const response = await axios.post("/api/reviews", {
          ...values,
          userId: session.user.id,
          projectName: values.projectName,
        });

        if (response.data?.reviewService) {
          const created = response.data.reviewService;

          const patched = {
            ...created,
            userId: {
              _id: session.user.id,
              name: session.user.name || "You",
            },
            projectId: { projectName: values.projectName },
          };

          setReviews((prev) => {
            const updated = [patched, ...prev];
            return updated;
          });
          notification.success({
            message: response.data.message || "Review added successfully",
          });
        } else {
          notification.error({
            message: response.data?.message || "Add failed",
          });
        }
      }

      setIsModalVisible(false);
      form.resetFields();
      setEditingReview(null);
    } catch (err) {
      notification.error({
        message:
          err.response?.data?.message ||
          err.message ||
          "Failed to save review. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <LayoutWithSidebar
      selectedProject={selectedProject}
      onProjectChange={setSelectedProject}
      projects={projects}
    >
      <Space
        direction="vertical"
        style={{ width: "100%", marginBottom: 24 }}
        size="large"
      >
        {/* Header */}
        <Row
          gutter={[16, 16]}
          align="middle"
          justify="space-between"
          style={isMobile && { flexDirection: "column-reverse" }}
        >
          <Col xs={24} sm={24} md={12}>
            <Title level={isMobile ? 4 : 3} style={{ margin: 0 }}>
              Reviews
            </Title>
          </Col>

          <Col xs={24} sm={24} md={12}>
            <Space
              direction={"horizontal"}
              style={{ width: "100%", justifyContent: "end" }}
            >
              <Select
                value={selectedProject}
                onChange={setSelectedProject}
                style={{ minWidth: 160 }}
                suffixIcon={<FilterOutlined />}
                size={isMobile ? "middle" : "large"}
              >
                {projects.map((project) => (
                  <Option key={project} value={project}>
                    {project}
                  </Option>
                ))}
              </Select>

              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={handleAddReview}
                size={isMobile ? "middle" : "large"}
              >
                Add Review
              </Button>
            </Space>
          </Col>
        </Row>

        {loadingReviews ? (
          <Spin tip="Loading reviews..." />
        ) : filteredReviews.length === 0 ? (
          <Empty description="No reviews found" />
        ) : (
          <Row gutter={[16, 16]}>
            {filteredReviews.filter(Boolean).map((review, index) => (
              <Col xs={24} key={review?._id || review?.id || `temp-${index}`}>
                <ReviewCard
                  review={review}
                  onEdit={handleEditReview}
                  onDelete={handleDeleteReview}
                />
              </Col>
            ))}
          </Row>
        )}
      </Space>

      <Modal
        title={editingReview ? "Edit Review" : "Add Review"}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        okText={editingReview ? "Update" : "Add"}
        width={isMobile ? "90vw" : 600}
        confirmLoading={submitting}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="projectName"
            label="Project"
            rules={[{ required: true, message: "Please select a project" }]}
          >
            <Select placeholder="Select project">
              {projects.slice(1).map((p) => (
                <Option key={p} value={p}>
                  {p}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="review"
            label="Review"
            rules={[{ required: true, message: "Please enter your review" }]}
          >
            <TextArea rows={4} placeholder="Write your review..." />
          </Form.Item>
        </Form>
      </Modal>
    </LayoutWithSidebar>
  );
}
