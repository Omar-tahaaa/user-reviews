"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { notification } from "antd";

const ProjectContext = createContext();

export const useProjects = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error("useProjects must be used within a ProjectProvider");
  }
  return context;
};

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState("All projects");
  const [loading, setLoading] = useState(true);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await axios.post("/api/projects");
      const apiProjects = Array.isArray(res.data.projects)
        ? res.data.projects
        : [];
      
      if (apiProjects.length > 0) {
        setProjects(["All projects", ...apiProjects]);
      } else {
        setProjects([]);
      }
    } catch (err) {
      console.error("Error fetching projects:", err);
      setProjects([]);
      notification.error({
        message: "Error fetching projects",
        description: "Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const value = {
    projects,
    selectedProject,
    setSelectedProject,
    loading,
    refetchProjects: fetchProjects,
  };

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  );
};