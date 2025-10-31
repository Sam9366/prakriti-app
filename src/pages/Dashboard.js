// src/pages/Dashboard.js
import React from "react";
import { Link, Outlet } from "react-router-dom";
import { Box, Typography, Button, Card, Stack } from "@mui/material";

const Dashboard = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        background: "#F9FAFB",
      }}
    >
      {/* Sidebar */}
      <Box
        sx={{
          width: { xs: "60px", sm: "220px" },
          bgcolor: "#1F2937", // dark slate
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          p: 2,
          boxShadow: 3,
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            mb: 4,
            textAlign: "center",
            fontFamily: "Be Vietnam Pro, sans-serif",
            color: "#10B981", // accent green
          }}
        >
          🌿 Prakriti
        </Typography>

        <Stack
          spacing={2}
          sx={{ width: "100%", alignItems: "center" }}
        >
          <SidebarButton to="/" label="🏠 Home" bg="#3B82F6" hover="#2563EB" />
          <SidebarButton to="profile" label="User Profile" bg="#3B82F6" hover="#2563EB" />
          <SidebarButton to="quiz" label="Prakriti Quiz" bg="#3B82F6" hover="#2563EB" />
          <SidebarButton to="diet" label="Diet Chart" bg="#3B82F6" hover="#2563EB" />
          <SidebarButton to="schedule" label="Daily Schedule" bg="#3B82F6" hover="#2563EB" />
          <SidebarButton to="followups" label="Follow Ups" bg="#3B82F6" hover="#2563EB" />
          <SidebarButton to="admin" label="Admin Panel" bg="#EF4444" hover="#B91C1C" />
        </Stack>
      </Box>

      {/* Main Content */}
      <Box
        sx={{
          flex: 1,
          p: { xs: 2, md: 4 },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Card
          sx={{
            width: "100%",
            maxWidth: 950,
            mb: 4,
            boxShadow: 5,
            borderRadius: 3,
            backgroundColor: "#FFFFFF",
            p: { xs: 2, md: 3 },
          }}
        >
          <Outlet /> {/* Child pages load here */}
        </Card>
      </Box>
    </Box>
  );
};

// Reusable Sidebar Button Component
const SidebarButton = ({ to, label, bg, hover }) => (
  <Button
    component={Link}
    to={to}
    sx={{
      width: "100%",
      backgroundColor: bg,
      "&:hover": { backgroundColor: hover },
      color: "#fff",
      textTransform: "none",
      fontWeight: 600,
      borderRadius: 2,
      py: 1.2,
    }}
  >
    {label}
  </Button>
);

export default Dashboard;
