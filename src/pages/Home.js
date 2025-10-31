import React from "react";
import { Link } from "react-router-dom";
import { Box, Typography, Button, Card, CardContent, Stack } from "@mui/material";

const Home = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #0F2027, #203A43, #2C5364)", // deep professional gradient
        p: 2,
        flexDirection: "column",
        gap: 4,
      }}
    >
      {/* Hero Card */}
      <Card
        sx={{
          maxWidth: 600,
          width: "100%",
          borderRadius: 3,
          p: 5,
          backdropFilter: "blur(15px)",
          background: "rgba(255, 255, 255, 0.05)",
          border: "1px solid rgba(255, 255, 255, 0.15)",
          boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)",
          textAlign: "center",
          transition: "transform 0.4s ease, box-shadow 0.4s ease",
          "&:hover": {
            transform: "translateY(-8px)",
            boxShadow: "0 25px 50px rgba(0,0,0,0.35)",
          },
        }}
      >
        <CardContent>
          <Typography
            variant="h3"
            fontWeight={700}
            gutterBottom
            sx={{
              background: "linear-gradient(90deg, #00C9FF, #92FE9D)",
              WebkitBackgroundClip: "text",
              color: "transparent",
              mb: 2,
            }}
          >
            🌿 Prakriti Wellness
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "rgba(255,255,255,0.85)",
              mb: 4,
              fontSize: "1.1rem",
              lineHeight: 1.6,
            }}
          >
            Discover your unique <b>Prakriti</b> — Vata, Pitta, or Kapha — and get
            personalized Ayurvedic guidance for a balanced and healthy lifestyle.
          </Typography>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={3} justifyContent="center">
            <Button
              variant="contained"
              component={Link}
              to="/dashboard"
              sx={{
                fontWeight: 600,
                textTransform: "none",
                py: 1.5,
                px: 5,
                borderRadius: 3,
                fontSize: "1rem",
                background: "linear-gradient(90deg, #00C9FF, #92FE9D)",
                color: "#000",
                "&:hover": {
                  background: "linear-gradient(90deg, #00A3CC, #76D38C)",
                },
              }}
            >
              Go to Dashboard
            </Button>
            
          </Stack>
        </CardContent>
      </Card>

      {/* Info Card */}
      <Card
        sx={{
          maxWidth: 600,
          width: "100%",
          borderRadius: 3,
          p: 4,
          backdropFilter: "blur(12px)",
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.15)",
          boxShadow: "0 15px 30px rgba(0,0,0,0.25)",
          textAlign: "center",
        }}
      >
        <CardContent>
          <Typography
            variant="h6"
            fontWeight={600}
            color="rgba(255,255,255,0.85)"
            gutterBottom
          >
            🌀 Your Personalized Wellness Journey
          </Typography>
          <Typography
            variant="body2"
            color="rgba(255,255,255,0.7)"
            sx={{ lineHeight: 1.5 }}
          >
            Track your health, understand your body type, and follow customized daily
            routines to improve vitality and maintain balance in body and mind.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Home;
