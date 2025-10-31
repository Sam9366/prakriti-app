import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Stack,
  Divider,
  Button,
  Checkbox,
  IconButton,
  Tooltip,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import Brightness3Icon from "@mui/icons-material/Brightness3";
import FreeBreakfastIcon from "@mui/icons-material/FreeBreakfast";
import LunchDiningIcon from "@mui/icons-material/LunchDining";
import LocalCafeIcon from "@mui/icons-material/LocalCafe";
import DinnerDiningIcon from "@mui/icons-material/DinnerDining";

const DailySchedule = () => {
  const [prakriti, setPrakriti] = useState("");
  const [completed, setCompleted] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const type = localStorage.getItem("prakritiType");
    if (type) setPrakriti(type);
    else navigate("/dashboard/quiz");
  }, [navigate]);

  const schedules = {
    vata: [
      { time: "6:00 AM", activity: "Wake up and drink warm lemon water", icon: <WbSunnyIcon /> },
      { time: "7:00 AM", activity: "Gentle yoga or meditation", icon: <WbSunnyIcon /> },
      { time: "8:00 AM", activity: "Breakfast: Warm porridge or soup", icon: <FreeBreakfastIcon /> },
      { time: "12:30 PM", activity: "Lunch: Cooked vegetables, rice, and ghee", icon: <LunchDiningIcon /> },
      { time: "4:00 PM", activity: "Herbal tea or light snacks", icon: <LocalCafeIcon /> },
      { time: "7:30 PM", activity: "Dinner: Light khichdi or soup", icon: <DinnerDiningIcon /> },
      { time: "10:00 PM", activity: "Sleep early — keep routine calm", icon: <Brightness3Icon /> },
    ],
    pitta: [
      { time: "6:00 AM", activity: "Wake up, drink cool aloe or mint water", icon: <WbSunnyIcon /> },
      { time: "7:30 AM", activity: "Gentle yoga — avoid overheating", icon: <WbSunnyIcon /> },
      { time: "8:00 AM", activity: "Breakfast: Fruits or oats with milk", icon: <FreeBreakfastIcon /> },
      { time: "12:30 PM", activity: "Lunch: Cooling foods — cucumber, rice, ghee", icon: <LunchDiningIcon /> },
      { time: "4:30 PM", activity: "Coconut water or fruit snack", icon: <LocalCafeIcon /> },
      { time: "7:30 PM", activity: "Dinner: Steamed vegetables, light grains", icon: <DinnerDiningIcon /> },
      { time: "10:00 PM", activity: "Sleep in a cool environment", icon: <Brightness3Icon /> },
    ],
    kapha: [
      { time: "5:30 AM", activity: "Wake up early and drink warm lemon water", icon: <WbSunnyIcon /> },
      { time: "6:00 AM", activity: "Energetic yoga or walk", icon: <WbSunnyIcon /> },
      { time: "8:00 AM", activity: "Breakfast: Light grains, herbal tea", icon: <FreeBreakfastIcon /> },
      { time: "12:30 PM", activity: "Lunch: Light meal with spices", icon: <LunchDiningIcon /> },
      { time: "4:00 PM", activity: "Herbal tea (ginger, cinnamon)", icon: <LocalCafeIcon /> },
      { time: "7:00 PM", activity: "Dinner: Light soup, avoid heavy food", icon: <DinnerDiningIcon /> },
      { time: "10:00 PM", activity: "Sleep early, avoid late eating", icon: <Brightness3Icon /> },
    ],
  };

  const schedule = schedules[prakriti] || [];

  const toggleCompleted = (index) => {
    setCompleted({ ...completed, [index]: !completed[index] });
  };

  const copySchedule = () => {
    const text = schedule.map(item => `${item.time} - ${item.activity}`).join("\n");
    navigator.clipboard.writeText(text);
    alert("Schedule copied to clipboard!");
  };

  const colors = {
    vata: "linear-gradient(135deg, #FFF3E0, #FFE0B2)",
    pitta: "linear-gradient(135deg, #E1F5FE, #B3E5FC)",
    kapha: "linear-gradient(135deg, #E8F5E9, #C8E6C9)",
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 3,
        background: colors[prakriti] || "linear-gradient(135deg, #E0F7FA, #E3F2FD)",
      }}
    >
      <Card
        sx={{
          maxWidth: 650,
          width: "100%",
          borderRadius: 4,
          boxShadow: "0 15px 35px rgba(0,0,0,0.15)",
          p: 3,
          bgcolor: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(10px)",
        }}
      >
        <CardContent>
          <Typography
            variant="h4"
            fontWeight={700}
            textAlign="center"
            gutterBottom
            sx={{
              mb: 3,
              background: "linear-gradient(90deg, #10B981, #3B82F6)",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            🕒 Daily Schedule - {prakriti.toUpperCase() || "Your Prakriti"}
          </Typography>

          <Stack spacing={2} sx={{ maxHeight: "60vh", overflowY: "auto", pr: 1 }}>
            {schedule.map((item, index) => (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  p: 2,
                  borderRadius: 2,
                  backgroundColor: completed[index] ? "rgba(16,185,129,0.1)" : "transparent",
                  transition: "all 0.3s ease",
                  "&:hover": { backgroundColor: "rgba(16,185,129,0.05)" },
                }}
              >
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Checkbox
                    checked={!!completed[index]}
                    onChange={() => toggleCompleted(index)}
                    color="success"
                  />
                  <Box>
                    <Typography fontWeight={600} sx={{ textDecoration: completed[index] ? "line-through" : "none" }}>
                      {item.time} {item.icon}
                    </Typography>
                    <Typography color="text.secondary" sx={{ textDecoration: completed[index] ? "line-through" : "none" }}>
                      {item.activity}
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            ))}
          </Stack>

          <Divider sx={{ my: 2 }} />

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Button
              variant="contained"
              fullWidth
              sx={{
                borderRadius: 3,
                py: 1.2,
                fontWeight: 600,
                background: "linear-gradient(90deg, #10B981, #3B82F6)",
                "&:hover": { background: "linear-gradient(90deg, #059669, #2563EB)" },
              }}
              onClick={() => navigate("/dashboard/followups")}
            >
              Continue to Follow-Ups
            </Button>

            <Tooltip title="Copy Schedule to Clipboard">
              <IconButton
                onClick={copySchedule}
                sx={{
                  bgcolor: "rgba(16,185,129,0.1)",
                  "&:hover": { bgcolor: "rgba(16,185,129,0.2)" },
                }}
              >
                <ContentCopyIcon />
              </IconButton>
            </Tooltip>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default DailySchedule;
