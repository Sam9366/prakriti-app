import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Stack,
  Snackbar,
  Alert,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const UserProfile = () => {
  const [form, setForm] = useState({ name: "", age: "", health: "" });
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name.trim() || !form.age.trim() || !form.health.trim()) {
      setError("Please fill all fields.");
      return;
    }

    const existing = JSON.parse(localStorage.getItem("userProfiles")) || [];
    const updated = [...existing, form];
    localStorage.setItem("userProfiles", JSON.stringify(updated));

    // Trigger real-time update
    window.dispatchEvent(new Event("userProfilesUpdated"));

    setForm({ name: "", age: "", health: "" });
    setError("");
    setOpen(true);

    setTimeout(() => {
      navigate("/dashboard/quiz");
    }, 1500);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #f0f2f0, #000c40)",
        p: 2,
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 450,
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          borderRadius: 3,
          p: 3,
          backdropFilter: "blur(10px)",
          background: "rgba(255,255,255,0.15)",
          border: "1px solid rgba(255,255,255,0.25)",
        }}
      >
        <CardContent>
          <Typography
            variant="h5"
            fontWeight={700}
            textAlign="center"
            sx={{
              mb: 3,
              background: "linear-gradient(90deg,#fbc2eb,#a6c1ee)",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            🌿 Your Profile
          </Typography>

          <Stack spacing={3}>
            <TextField
              label="Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              fullWidth
              variant="outlined"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  "&.Mui-focused fieldset": {
                    borderColor: "#fbc2eb",
                    borderWidth: 2,
                  },
                },
              }}
            />
            <TextField
              label="Age"
              name="age"
              type="number"
              value={form.age}
              onChange={handleChange}
              fullWidth
              variant="outlined"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  "&.Mui-focused fieldset": {
                    borderColor: "#a6c1ee",
                    borderWidth: 2,
                  },
                },
              }}
            />
            <TextField
              label="Health Info"
              name="health"
              value={form.health}
              onChange={handleChange}
              fullWidth
              multiline
              rows={3}
              variant="outlined"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  "&.Mui-focused fieldset": {
                    borderColor: "#f6d365",
                    borderWidth: 2,
                  },
                },
              }}
            />

            {error && (
              <Typography color="error" textAlign="center">
                {error}
              </Typography>
            )}

            <Button
              variant="contained"
              fullWidth
              sx={{
                mt: 1,
                py: 1.5,
                fontWeight: 600,
                borderRadius: 2,
                background: "linear-gradient(90deg, #f6d365, #fda085)",
                "&:hover": {
                  background: "linear-gradient(90deg, #fda085, #f6d365)",
                },
              }}
              onClick={handleSubmit}
            >
              Save Profile
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Snackbar
        open={open}
        autoHideDuration={1500}
        onClose={() => setOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" variant="filled">
          Profile saved successfully! Redirecting...
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default UserProfile;
