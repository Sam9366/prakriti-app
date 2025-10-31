import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Stack,
  IconButton,
  Chip,
  Tooltip,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import DoneIcon from "@mui/icons-material/Done";
import DeleteIcon from "@mui/icons-material/Delete";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

const FollowUps = () => {
  const [note, setNote] = useState("");
  const [date, setDate] = useState(null);
  const [priority, setPriority] = useState("Medium");
  const [reminders, setReminders] = useState([]);

  const handleAdd = () => {
    if (note && date) {
      setReminders([...reminders, { note, date, priority, done: false }]);
      setNote("");
      setDate(null);
      setPriority("Medium");
    }
  };

  const handleDone = (index) => {
    const updated = [...reminders];
    updated[index].done = !updated[index].done;
    setReminders(updated);
  };

  const handleDelete = (index) => {
    const updated = [...reminders];
    updated.splice(index, 1);
    setReminders(updated);
  };

  const copyReminder = (reminder) => {
    navigator.clipboard.writeText(`${reminder.note} - ${new Date(reminder.date).toLocaleDateString()}`);
    alert("Reminder copied!");
  };

  const getDaysLeft = (date) =>
    Math.ceil((new Date(date).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / (1000 * 60 * 60 * 24));

  const priorityColors = {
    High: "error.main",
    Medium: "warning.main",
    Low: "success.main",
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e3f2fd, #e8f5e9, #fffde7)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 3,
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 500,
          borderRadius: 4,
          boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
          backdropFilter: "blur(12px)",
          background: "rgba(255,255,255,0.95)",
          p: 3,
        }}
      >
        <CardContent>
          <Typography
            variant="h4"
            fontWeight={700}
            textAlign="center"
            gutterBottom
            sx={{
              mb: 2,
              background: "linear-gradient(90deg, #10B981, #3B82F6)",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            📅 Follow-Up Tracker
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 3, textAlign: "center" }}>
            Track and manage your Ayurvedic journey 🌿
          </Typography>

          {/* Input Section */}
          <Stack spacing={2} mb={3}>
            <TextField
              placeholder="Enter follow-up note..."
              variant="outlined"
              size="small"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              fullWidth
            />
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label="Pick a date"
                value={date}
                onChange={(newDate) => setDate(newDate)}
                slots={{ openPickerIcon: CalendarMonthIcon }}
                slotProps={{ textField: { size: "small", fullWidth: true } }}
              />
            </LocalizationProvider>

            <Stack direction="row" spacing={1} justifyContent="center">
              {["High", "Medium", "Low"].map((level) => (
                <Chip
                  key={level}
                  label={level}
                  clickable
                  color={priority === level ? "primary" : "default"}
                  onClick={() => setPriority(level)}
                  sx={{ fontWeight: 600 }}
                />
              ))}
            </Stack>

            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleAdd}
              disabled={!note || !date}
              sx={{
                textTransform: "none",
                fontWeight: 600,
                py: 1.2,
                borderRadius: 2,
                background: "linear-gradient(90deg,#10B981,#3B82F6)",
                "&:hover": { background: "linear-gradient(90deg,#059669,#2563EB)" },
              }}
            >
              Add Reminder
            </Button>
          </Stack>

          {/* Reminders List */}
          <Stack spacing={2} maxHeight="50vh" overflow="auto">
            {reminders.map((reminder, index) => {
              const daysLeft = getDaysLeft(reminder.date);
              return (
                <Card
                  key={index}
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    border: "1px solid #ccc",
                    bgcolor: reminder.done ? "rgba(16,185,129,0.1)" : "transparent",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    "&:hover": { boxShadow: 3 },
                  }}
                >
                  <Box>
                    <Typography
                      fontWeight={600}
                      sx={{ textDecoration: reminder.done ? "line-through" : "none" }}
                    >
                      {reminder.note}
                    </Typography>
                    <Typography
                      variant="body2"
                      color={daysLeft <= 0 ? "error.main" : "text.secondary"}
                      sx={{ fontSize: "0.85rem" }}
                    >
                      {new Date(reminder.date).toLocaleDateString()} ({daysLeft > 0 ? `${daysLeft} days left` : "Today!"})
                    </Typography>
                    <Chip
                      label={reminder.priority}
                      size="small"
                      sx={{ mt: 0.5, fontWeight: 600, bgcolor: priorityColors[reminder.priority], color: "#fff" }}
                    />
                  </Box>

                  <Stack direction="row" spacing={1}>
                    <Tooltip title="Mark as Done">
                      <IconButton onClick={() => handleDone(index)} color={reminder.done ? "success" : "default"}>
                        <DoneIcon />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Copy">
                      <IconButton onClick={() => copyReminder(reminder)}>
                        <ContentCopyIcon />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Delete">
                      <IconButton onClick={() => handleDelete(index)} color="error">
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </Card>
              );
            })}
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default FollowUps;
