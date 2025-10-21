import LayoutWithSidebar from "@/components/UI/LayoutWithSidebar";
import SettingForm from "@/components/UI/SettingForm";
import UserInSettings from "@/components/UI/UserInSettings";

import { useEffect, useState } from "react";
import { Layout, Card, Typography, Divider, Spin, App, Button } from "antd";
import { useProjects } from "@/src/context/ProjectContext";

import axios from "axios";

import { LogoutOutlined } from "@ant-design/icons";
import { useAuth } from "@/src/context/AuthContext";

const { Content } = Layout;
const { Title, Text } = Typography;

export default function SettingsPage() {
  const { projects, selectedProject, setSelectedProject } = useProjects();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { notification } = App.useApp();
  const { handleSignOut } = useAuth();

  useEffect(() => {
    async function fetchUser() {
      try {
        // First get the session to get the user ID
        const sessionRes = await axios.get("/api/auth/session");
        const userId = sessionRes.data?.user?.id;
        
        if (!userId) {
          throw new Error("No user session found");
        }
  
        // Then fetch user data using the ID
        const res = await axios.get(`/api/user/${userId}`);
        setUser(res.data);
      } catch (err) {
        if (err.response) {
          notification.error({
            message: err.response.data.error || "Failed to load user.",
          });
        } else {
          notification.error({ message: "Network error." });
        }
      } finally {
        setLoading(false);
      }
    }
    fetchUser();
  }, [notification]);


  return (
    <LayoutWithSidebar>
       <Layout>
        <Content
          style={{
            padding: "40px",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Card style={{ width: "500px" }}>
            <div style={{ textAlign: "center" }}>
              <Title level={2}>Settings</Title>
              <Text type="secondary">Customize your experience</Text>
            </div>
            {loading ? (
              <Spin />
            ) : user ? (
              <>
                <UserInSettings
                  name={user.name}
                  email={user.email}
                  avatar={user.avatar}
                />
                <Divider />
                <SettingForm userId={user._id} />
                <Divider />
                <Button
                  type="text"
                  danger
                  icon={<LogoutOutlined />}
                  block
                  onClick={handleSignOut}
                >
                  Logout
                </Button>
              </>
            ) : (
              <Text type="danger">User not found.</Text>
            )}
          </Card>
        </Content>
      </Layout>
    </LayoutWithSidebar>
  );
}
