"use client";
import { useState } from "react";
import { Form, Input, Button, Typography, App } from "antd";
import axios from "axios";
const { Title } = Typography;

function SettingForm({ userId }) {
  const [form] = Form.useForm();
  const { notification } = App.useApp();
  const [loading, setLoading] = useState(false);

  const handleFinish = async (values) => {
    if (values.password !== values.confirm) {
      notification.error({ message: "Passwords do not match!" });
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post("/api/user/updatePassword", {
        userId,
        newPassword: values.password,
      });
      notification.success({
        message: res.data.message || "Password updated!",
      });
      form.resetFields();
    } catch (err) {
      notification.error({
        message: err.response?.data?.message || "Failed to update password.",
      });
    }
    setLoading(false);
  };

  return (
    <>
      <Title level={4}>Account Settings</Title>
      <Form layout="vertical" form={form} onFinish={handleFinish}>
        <Form.Item
          label="Enter new password"
          name="password"
          rules={[
            { required: true, message: "Please enter new password" },
            { min: 6, message: "Password must be at least 6 characters long" },
          ]}
        >
          <Input.Password placeholder="Enter new password" />
        </Form.Item>
        <Form.Item
          label="Confirm new password"
          name="confirm"
          rules={[{ required: true, message: "Please confirm new password" }]}
        >
          <Input.Password placeholder="Confirm new password" />
        </Form.Item>
        <Form.Item style={{ marginBottom: 0 }}>
          <Button type="primary" block htmlType="submit" loading={loading}>
            Save Changes
          </Button>
        </Form.Item>
      </Form>
    </>
  );
}
export default SettingForm;
