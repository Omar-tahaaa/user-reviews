import { Layout, Avatar, Typography } from "antd";
import { UserOutlined } from "@ant-design/icons";

const { Text } = Typography;

export default function UserInSettings({ name, email, avatar }) {
  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <Avatar
        size={64}
        src={avatar}
        style={{
          backgroundColor: "#87d068",
          border: "4px solid #fff",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
        }}
        icon={!avatar && <UserOutlined />}
      />
      <div>
        <Text strong>{name}</Text>
        <br />
        <Text type="secondary">{email}</Text>
      </div>
    </div>
  );
}
