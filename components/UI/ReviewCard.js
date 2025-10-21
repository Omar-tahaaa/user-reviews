"use client";

import React from "react";
import {
  Card,
  Typography,
  Button,
  Dropdown,
  Space,
  Row,
  Col,
  Grid,
} from "antd";
import { EditOutlined, DeleteOutlined, MoreOutlined } from "@ant-design/icons";
import { useSession } from "next-auth/react";

const { Text } = Typography;

const ReviewCard = ({ review, onEdit, onDelete }) => {
  const { data: session } = useSession();

  const canEditOrDelete =
    review?.userId?._id === session?.user?.id ||
    review?.userId?._id === session?.user?._id;

  const { useBreakpoint } = Grid;
  const screens = useBreakpoint();

  if (!review) return null;

  return (
    <Card bordered hoverable>
      <Row
        justify="space-between"
        align="top"
        gutter={[8, 8]}
        style={{
          flexDirection: screens.xs ? "column-reverse" : "row",
        }}
      >
        <Col flex="auto">
          <Space align="start" size="middle">
            <div style={{ fontSize: 32 }}>{review?.avatar}</div>
            <Space direction="vertical" size={4}>
              <Space
                align={screens.xs ? "start" : "center"}
                size={screens.xs ? 6 : 16}
              >
                <Text strong>{review?.userId?.name || "Unknown User"}</Text>
                <Text
                  style={{
                    backgroundColor: "#e6f7ff",
                    color: "#1890ff",
                    padding: screens.xs ? "1px 4px" : "2px 8px",
                    borderRadius: 4,
                    fontSize: 12,
                  }}
                >
                  {review?.projectId?.projectName || "No Project"}
                </Text>
              </Space>
              <Text type="secondary" style={{ whiteSpace: "pre-line" }}>
                {review?.review || "No review text"}
              </Text>
            </Space>
          </Space>
        </Col>

        <Col style={{ position: "sticky", marginLeft: "auto" }}>
          <Space size="small" align="center">
            <Text type="secondary" style={{ fontSize: 12 }}>
              {review.createdAt
                ? new Date(review.createdAt).toLocaleDateString()
                : ""}
            </Text>

            {canEditOrDelete && (
              <Dropdown
                menu={{
                  items: [
                    {
                      key: "edit",
                      label: "Edit",
                      icon: <EditOutlined />,
                      onClick: () => onEdit(review),
                    },
                    {
                      key: "delete",
                      label: "Delete",
                      icon: <DeleteOutlined />,
                      danger: true,
                      onClick: () => onDelete(review._id || review.id),
                    },
                  ],
                }}
                trigger={["click"]}
              >
                <Button type="text" icon={<MoreOutlined />} size="small" />
              </Dropdown>
            )}
          </Space>
        </Col>
      </Row>
    </Card>
  );
};

export default ReviewCard;
