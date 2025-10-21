import "antd/dist/reset.css";
import "@/styles/globals.css";
import { App as AntdApp } from "antd";
import { SessionProvider } from "next-auth/react";
import { AuthProvider } from "@/src/context/AuthContext";
import { ProjectProvider } from "@/src/context/ProjectContext";


export default function App({
  Component,
  pageProps: { session, ...pageProps },
}) {
  return (
    <SessionProvider session={session}>
      <AntdApp>
        <AuthProvider>
        <ProjectProvider>
          <Component {...pageProps} />
          </ProjectProvider>
        </AuthProvider>
      </AntdApp>
    </SessionProvider>
  );
}
