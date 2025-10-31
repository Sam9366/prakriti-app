import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Stack,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Tooltip,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";

const AdminPanel = () => {
  const [users, setUsers] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadUsers = () => {
      const usersFromStorage = JSON.parse(localStorage.getItem("userProfiles")) || [];
      setUsers(usersFromStorage);
    };

    loadUsers();
    window.addEventListener("userProfilesUpdated", loadUsers);

    return () => window.removeEventListener("userProfilesUpdated", loadUsers);
  }, []);

  const handleOpenDialog = (index) => {
    setSelectedIndex(index);
    setOpenDialog(true);
  };

  const handleConfirmDelete = () => {
    const updated = users.filter((_, i) => i !== selectedIndex);
    setUsers(updated);
    localStorage.setItem("userProfiles", JSON.stringify(updated));
    setOpenDialog(false);
    setSelectedIndex(null);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1e3c72, #2a5298)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        p: 4,
      }}
    >
      <Typography
        variant="h3"
        sx={{
          fontWeight: 700,
          mb: 4,
          textAlign: "center",
          background: "linear-gradient(90deg,#fbc2eb,#a6c1ee)",
          WebkitBackgroundClip: "text",
          color: "transparent",
          textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
        }}
      >
        🧑‍💻 Admin Panel
      </Typography>

      <Card
        sx={{
          width: "100%",
          maxWidth: 1000,
          borderRadius: 4,
          boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
          backdropFilter: "blur(20px)",
          background: "rgba(255,255,255,0.15)",
          border: "1px solid rgba(255,255,255,0.3)",
          p: 3,
        }}
      >
        <CardContent>
          {users.length === 0 ? (
            <Typography textAlign="center" color="rgba(255,255,255,0.8)" fontSize="1.1rem">
              No user data found.
            </Typography>
          ) : (
            <TableContainer component={Paper} sx={{ borderRadius: 3, overflow: "hidden" }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ background: "linear-gradient(90deg, #f6d365, #fda085)" }}>
                    {["Name", "Age", "Health", "Action"].map((header) => (
                      <TableCell
                        key={header}
                        sx={{ color: "black", fontWeight: 700, fontSize: "1rem" }}
                      >
                        {header}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {users.map((user, index) => (
                    <TableRow
                      key={index}
                      sx={{
                        "&:hover": {
                          background: "rgba(255,255,255,0.1)",
                          transform: "scale(1.02)",
                          transition: "all 0.3s ease",
                        },
                      }}
                    >
                      <TableCell sx={{ color: "black" }}>{user.name}</TableCell>
                      <TableCell sx={{ color: "black" }}>{user.age}</TableCell>
                      <TableCell sx={{ color: "black" }}>{user.health}</TableCell>
                      <TableCell>
                        <Tooltip title="Delete User">
                          <IconButton
                            onClick={() => handleOpenDialog(index)}
                            sx={{
                              color: "#ff4d6d",
                              "&:hover": { transform: "scale(1.2)", transition: "0.2s" },
                            }}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          <Stack direction="row" justifyContent="center" spacing={2} sx={{ mt: 4 }}>
            <Button
              variant="contained"
              onClick={() => navigate("/dashboard/followups")}
              sx={{
                background: "linear-gradient(90deg,#f6d365,#fda085)",
                color: "#000",
                fontWeight: 600,
                "&:hover": {
                  background: "linear-gradient(90deg,#fda085,#f6d365)",
                },
              }}
            >
              Back to Follow-Ups
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle sx={{ color: "#ff4d6d" }}>Confirm Permanent Delete</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to permanently delete this user’s data? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} variant="outlined">
            Cancel
          </Button>
          <Button
            onClick={handleConfirmDelete}
            variant="contained"
            sx={{
              background: "#ff4d6d",
              "&:hover": { background: "#ff2a4f" },
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminPanel;
