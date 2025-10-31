import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
  LinearProgress,
  Snackbar,
  Alert,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import questions from "../data/prakritiQuestions";

const PrakritiQuiz = () => {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleAnswer = (option) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);

    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      const prakriti = calculatePrakriti(newAnswers);
      localStorage.setItem("prakritiType", prakriti);
      setOpen(true);

      setTimeout(() => {
        navigate("/dashboard/diet");
      }, 1500);
    }
  };

  const calculatePrakriti = (answers) => {
    const score = { vata: 0, pitta: 0, kapha: 0 };
    answers.forEach((a) => {
      if (score[a] !== undefined) score[a]++;
    });
    return Object.keys(score).reduce((a, b) => (score[a] > score[b] ? a : b));
  };

  const progress = ((current + 1) / questions.length) * 100;
  const q = questions[current];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f0f4f8, #e0f7fa)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
        py: 6,
      }}
    >
      <Card
        sx={{
          maxWidth: 520,
          width: "100%",
          borderRadius: 4,
          boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
          p: 3,
          bgcolor: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(8px)",
          position: "relative",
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
            🌿 Prakriti Quiz
          </Typography>

          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 10,
              borderRadius: 5,
              mb: 3,
              backgroundColor: "#d1f2eb",
              "& .MuiLinearProgress-bar": {
                background: "linear-gradient(90deg, #10B981, #3B82F6)",
              },
            }}
          />

          <Typography
            variant="body2"
            align="center"
            sx={{ color: "#00695C", mb: 2, fontWeight: 500 }}
          >
            Question {current + 1} of {questions.length}
          </Typography>

          <Typography
            variant="h6"
            align="center"
            sx={{
              mb: 3,
              fontWeight: 500,
              color: "#004D40",
              lineHeight: 1.6,
            }}
          >
            {q.question}
          </Typography>

          <Stack spacing={2}>
            {q.options.map((opt, i) => (
              <Button
                key={i}
                variant="contained"
                onClick={() => handleAnswer(opt.type)}
                fullWidth
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  borderRadius: 3,
                  py: 1.5,
                  background: "linear-gradient(90deg, #10B981, #3B82F6)",
                  color: "#fff",
                  boxShadow: "0 6px 15px rgba(16,185,129,0.3)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    background: "linear-gradient(90deg, #059669, #2563EB)",
                    transform: "scale(1.03)",
                    boxShadow: "0 8px 20px rgba(16,185,129,0.35)",
                  },
                }}
              >
                {opt.text}
              </Button>
            ))}
          </Stack>
        </CardContent>
      </Card>

      <Snackbar
        open={open}
        autoHideDuration={1500}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" variant="filled" sx={{ width: "100%" }}>
          Quiz completed! Redirecting to your Diet Chart...
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default PrakritiQuiz;
