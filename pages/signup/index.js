"use client";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Input, Button, Typography, Card, App } from "antd";
import { MailOutlined, LockOutlined, UserOutlined, EyeInvisibleOutlined, EyeTwoTone,} from "@ant-design/icons";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const {notification} = App.useApp();
  const formik = useFormik({
    initialValues: { name: "", email: "", password: "", confirmPassword: "" },
    validationSchema: Yup.object({
      name: Yup.string().trim().required("Required"),
      email: Yup.string().email("Invalid email address").required("Required"),
      password: Yup.string()
        .min(6, "At least 6 characters")
        .required("Required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Required"),
    }),
    onSubmit: async (values, { setSubmitting, setStatus }) => {
      try {
        const { data } = await axios.post("/api/signup", {
          name: values.name,
          email: values.email,
          password: values.password,
        });
        setStatus({ isNavigating: true });
        notification.success({message: 'Successful Sign up'})
        router.replace("/login");
      } catch (err) {
        notification.error({message: 'Email Already Exists'})
      } finally {
        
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
          Create Account
        </Typography.Title>
        <form onSubmit={formik.handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", marginBottom: 6 }}>
              Full Name
            </label>
            <Input
              size="large"
              placeholder="Enter your full name"
              prefix={<UserOutlined />}
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
            />
            {formik.touched.name && formik.errors.name ? (
              <div style={{ color: "#ff4d4f", marginTop: 6 }}>
                {formik.errors.name}
              </div>
            ) : null}
          </div>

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
              type="email"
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
            />
            {formik.touched.password && formik.errors.password ? (
              <div style={{ color: "#ff4d4f", marginTop: 6 }}>
                {formik.errors.password}
              </div>
            ) : null}
          </div>

          <div style={{ marginBottom: 8 }}>
            <label style={{ display: "block", marginBottom: 6 }}>
              Confirm Password
            </label>
            <Input.Password
              size="large"
              placeholder="Confirm your password"
              iconRender={(visible) =>
                visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
              }
              prefix={<LockOutlined />}
              name="confirmPassword"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
            />
            {formik.touched.confirmPassword && formik.errors.confirmPassword ? (
              <div style={{ color: "#ff4d4f", marginTop: 6 }}>
                {formik.errors.confirmPassword}
              </div>
            ) : null}
          </div>

          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
            disabled={
              formik.isSubmitting ||
              (formik.status && formik.status.isNavigating)
            }
          >
            Create Account
          </Button>
        </form>

        <div
          style={{ marginTop: 20, paddingTop: 12, borderTop: "1px solid #f0f0f0", textAlign: "center", color: "#8c8c8c",}}
        >
          Already have an account?
          <div style={{ marginTop: 12 }}>
            <Button block size="large" onClick={() => router.push("/login")}>
              Sign In
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}