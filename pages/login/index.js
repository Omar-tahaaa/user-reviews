"use client";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Input, Button, Typography, Card, Alert, App } from "antd";
import {
  MailOutlined,
  LockOutlined,
  EyeInvisibleOutlined,
  EyeTwoTone,
} from "@ant-design/icons";
import { signIn, getSession } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { notification } = App.useApp();
  const [loginError, setLoginError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
      password: Yup.string().required("Password is required"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      setIsLoading(true);
      setLoginError("");

      try {
        const result = await signIn("credentials", {
          email: values.email,
          password: values.password,
          redirect: false,
        });

        if (result?.error) {
          setLoginError("Invalid email or password. Please try again.");
        } else {
          const session = await getSession();
          notification.success({ message: "Login successful" });
          router.push("/");
        }
      } catch (error) {
        setLoginError("An unexpected error occurred. Please try again.");
      } finally {
        setIsLoading(false);
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="page">
      <Card style={{ width: 560, maxWidth: "92vw" }}>
        <Typography.Title
          level={2}
          style={{ textAlign: "center", marginBottom: 16 }}
        >
          Welcome Back
        </Typography.Title>

        {/* Login Error Display */}
        {loginError && (
          <Alert
            message="Login Failed"
            description={loginError}
            type="error"
            showIcon
            style={{ marginBottom: 16 }}
          />
        )}

        <form onSubmit={formik.handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", marginBottom: 6 }}>
              Email Address
            </label>
            <Input
              size="large"
              placeholder="Enter your email address"
              prefix={<MailOutlined />}
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              type="email"
              status={
                formik.touched.email && formik.errors.email ? "error" : ""
              }
            />
            {formik.touched.email && formik.errors.email ? (
              <div style={{ color: "#ff4d4f", marginTop: 6 }}>
                {formik.errors.email}
              </div>
            ) : null}
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", marginBottom: 6 }}>
              Password
            </label>
            <Input.Password
              size="large"
              placeholder="Enter your password"
              iconRender={(visible) =>
                visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
              }
              prefix={<LockOutlined />}
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              status={
                formik.touched.password && formik.errors.password ? "error" : ""
              }
            />
            {formik.touched.password && formik.errors.password ? (
              <div style={{ color: "#ff4d4f", marginTop: 6 }}>
                {formik.errors.password}
              </div>
            ) : null}
          </div>

          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
            loading={isLoading}
            disabled={isLoading || formik.isSubmitting}
          >
            {isLoading ? "Signing In..." : "Sign In"}
          </Button>
        </form>

        <div
          style={{
            marginTop: 20,
            paddingTop: 12,
            borderTop: "1px solid #f0f0f0",
            textAlign: "center",
            color: "#8c8c8c",
          }}
        >
          {"Don't have an account?"}
          <div style={{ marginTop: 12 }}>
            <Button block size="large" onClick={() => router.push("/signup")}>
              Create Account
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
