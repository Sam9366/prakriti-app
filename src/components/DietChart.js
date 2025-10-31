import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Stack,
  IconButton,
  Tooltip,
  Divider,
  Checkbox,
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { useNavigate } from "react-router-dom";

const DietChart = () => {
  const [prakriti, setPrakriti] = useState("");
  const [completed, setCompleted] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const type = localStorage.getItem("prakritiType");
    if (type) setPrakriti(type);
    else navigate("/dashboard/quiz");
  }, [navigate]);

  const diets = {
    vata: {
      title: "🌿 Vata Balancing Diet",
      description:
        "Warm, nourishing, and grounding foods to balance dryness and coldness.",
      items: [
        "🥣 Warm soups and stews",
        "🥛 Warm milk with turmeric",
        "🍠 Cooked vegetables like carrots and sweet potatoes",
        "🥥 Healthy fats (ghee, coconut oil)",
        "🚫 Avoid raw foods and cold drinks",
      ],
      color: "#FFF3E0",
      gradient: "linear-gradient(135deg, #FFE0B2, #FFCC80)",
    },
    pitta: {
      title: "🔥 Pitta Balancing Diet",
      description:
        "Cooling, calming, and non-spicy foods to balance heat and acidity.",
      items: [
        "🍉 Cooling fruits like melons and cucumbers",
        "🥗 Fresh salads and steamed vegetables",
        "🥛 Dairy like ghee and milk (in moderation)",
        "🍚 Rice, barley, oats",
        "🚫 Avoid spicy, fried, or fermented foods",
      ],
      color: "#E1F5FE",
      gradient: "linear-gradient(135deg, #B3E5FC, #81D4FA)",
    },
    kapha: {
      title: "💧 Kapha Balancing Diet",
      description:
        "Light, dry, and warm foods to balance heaviness and sluggish digestion.",
      items: [
        "🥗 Light meals with more vegetables",
        "🌶️ Spices like ginger, black pepper, turmeric",
        "🍋 Warm lemon water in the morning",
        "🍎 Apples, pears, pomegranates",
        "🚫 Avoid sweets, dairy, and fried foods",
      ],
      color: "#E8F5E9",
      gradient: "linear-gradient(135deg, #C8E6C9, #A5D6A7)",
    },
  };

  const diet = diets[prakriti] || {};

  const toggleCompleted = (index) => {
    setCompleted({ ...completed, [index]: !completed[index] });
  };

  const copyDiet = () => {
    const text = diet.items.join("\n");
    navigator.clipboard.writeText(text);
    alert("Diet copied to clipboard!");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: diet.gradient || "linear-gradient(135deg, #E0F7FA, #FFFFFF)",
        p: 3,
      }}
    >
      <Card
        sx={{
          maxWidth: 600,
          width: "100%",
          borderRadius: 4,
          boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
          p: 3,
          bgcolor: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(10px)",
        }}
      >
        <CardContent>
          <Typography
            variant="h4"
            align="center"
            fontWeight={700}
            sx={{
              mb: 2,
              background: "linear-gradient(90deg, #10B981, #3B82F6)",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            {diet.title || "🥗 Diet Chart"}
          </Typography>

          <Typography
            variant="body1"
            textAlign="center"
            color="text.secondary"
            sx={{ mb: 3, fontWeight: 500 }}
          >
            {diet.description || "Your personalized diet plan will appear here."}
          </Typography>

          <Stack spacing={1.5}>
            {diet.items?.map((item, index) => (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  px: 2,
                  py: 1,
                  borderRadius: 2,
                  backgroundColor: completed[index]
                    ? "rgba(16,185,129,0.1)"
                    : "transparent",
                  transition: "all 0.3s ease",
                  "&:hover": { backgroundColor: "rgba(16,185,129,0.05)" },
                }}
              >
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Checkbox
                    checked={!!completed[index]}
                    onChange={() => toggleCompleted(index)}
                    color="success"
                  />
                  <Typography
                    sx={{
                      textDecoration: completed[index] ? "line-through" : "none",
                      fontSize: "1rem",
                    }}
                  >
                    {item}
                  </Typography>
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
              onClick={() => navigate("/dashboard/schedule")}
            >
              View Daily Schedule
            </Button>

            <Tooltip title="Copy Diet to Clipboard">
              <IconButton
                onClick={copyDiet}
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

export default DietChart;
