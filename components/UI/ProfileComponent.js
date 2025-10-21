import { Card, Avatar, Button, Typography, Space, Divider, Statistic, Flex,} from "antd";
import { EditOutlined, LogoutOutlined, UserOutlined, MailOutlined, CameraOutlined,} from "@ant-design/icons";
import { useAuth } from "@/src/context/AuthContext";

const { Title, Text } = Typography;

const ProfileComponent = ({ profileData, onEditProfile, onAvatarChange}) => {

  const { handleSignOut } = useAuth();
  return (
    <div
      style={{ margin: "0 auto", padding: "20px", width: "100%", maxWidth: 650}}>
      <Card
        style={{
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
        }}
      >
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <Title level={3} style={{ marginBottom: "6px", color: "#333" }}>
            Profile
          </Title>
          <Text type="secondary" >
            Manage your account information
          </Text>
        </div>

        {/* Avatar Section */}
        <Flex
          justify="flex-start"
          gap={40}
          style={{ textAlign: "center", marginBottom: "25px" }}
        >
          <div style={{ position: "relative", display: "inline-block" }}>
            <Avatar
              size={70}
              src={profileData?.avatar}
              style={{
                backgroundColor: "#87d068",
                border: "4px solid #fff",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
              }}
              icon={!profileData?.avatar && <UserOutlined />}
            />
            <Button
              type="primary"
              shape="circle"
              size="small"
              icon={<CameraOutlined />}
              onClick={onAvatarChange}
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                backgroundColor: "#1890ff",
                border: "2px solid #fff",
                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
              }}
            />
          </div>

          <div >
            <Title level={4} style={{ margin: "8px 0 2px 0", color: "#333" }}>
              {profileData?.name || "User Name"}
            </Title>
            <Text type="secondary" style={{ fontSize: "14px" }}>
              {profileData?.email || "email@example.com"}
            </Text>
          </div>
        </Flex>

        {/* Personal Information Section */}
        <div style={{ marginBottom: "16px" }}>
          <Title level={4} style={{ marginBottom: "24px", color: "#333" }}>
            Personal Information
          </Title>

          <Space direction="vertical" size="large" style={{ width: "100%" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <UserOutlined style={{ fontSize: "20px", color: "#1890ff" }} />
              <div>
                <Text
                  strong
                  style={{ display: "block", marginBottom: "4px",fontSize: "16px"}}>
                  Full Name
                </Text>
                <Text type="secondary" style={{ fontSize: "15px" }}>
                  {profileData?.name || "User Name"}
                </Text>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <MailOutlined style={{ fontSize: "20px", color: "#1890ff" }} />
              <div>
                <Text
                  strong
                  style={{ display: "block", marginBottom: "4px",  fontSize: "16px"}}>
                  Email Address
                </Text>
                <Text type="secondary" style={{ fontSize: "15px" }}>
                  {profileData?.email || "email@example.com"}
                </Text>
              </div>
            </div>
          </Space>
        </div>

        <Divider />

        {/* Account Statistics Section */}
        <div style={{ marginBottom: "12px" }}>
          <Title level={4} style={{ marginBottom: "12px", color: "#333" }}>
            Account Statistics
          </Title>

          <div style={{ textAlign: "center" }}>
            <Statistic
              title="Total Reviews"
              value={profileData?.totalReviews || 0}
              valueStyle={{ color: "#1890ff", fontSize: "40px", fontWeight: "bold"}}
              style={{ backgroundColor: "#f8f9fa", padding: "10px", borderRadius: "8px"}}
            />
          </div>
        </div>

        <Flex justify="space-between" gap="16px" style={{ marginTop: "24px" }}>
          <Button
            type="primary"
            icon={<EditOutlined />}
            size="middle"
            onClick={onEditProfile}
            style={{ borderRadius: "6px", fontSize: "14px", fontWeight: "500", padding: "0 20px"}}
          >
            Edit Profile
          </Button>

          <Button
            danger
            icon={<LogoutOutlined />}
            size="middle"
            onClick={handleSignOut}
            style={{ borderRadius: "6px", fontSize: "14px", fontWeight: "500", padding: "0 20px",}}
          >
            Logout
          </Button>
        </Flex>
      </Card>
    </div>
  );
};

export default ProfileComponent;
