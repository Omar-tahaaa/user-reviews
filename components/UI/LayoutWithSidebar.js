"use client";

import { Layout, Grid, Row, Col } from "antd";
import Sidebar from "./Sidebar";

const { Content } = Layout;
const { useBreakpoint } = Grid;

export default function LayoutWithSidebar({
  children
}) {

  const screens = useBreakpoint();
  const isMobile = screens.sm;

  return (
    <Layout
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
      }}
    >
      <Sidebar />

      <Content
        style={{
          padding: screens.md ? "28px" : "16px",
          minHeight: "100vh",
        }}
      >
        <Row
          gutter={[24, 24]}
          justify="center"
          style={{
            padding: screens.md ? "28px" : "16px",
            minHeight: "100vh",
            marginTop: isMobile ? 10 : 0,
          }}
        >
          <Col xs={22}>{children}</Col>
        </Row>
      </Content>
    </Layout>
  );
}