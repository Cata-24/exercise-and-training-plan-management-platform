import {
  Modal,
  Box,
  Typography,
  Paper,
  IconButton,
  Button,
} from "@mui/material";
import EditSquareIcon from "@mui/icons-material/EditSquare";
import { useNavigate } from "react-router-dom";

import createAppTheme from "../theme.js";

export const Exercise = ({ open, onClose, exercise, onUseExercise, onEdit, newTraining, selectedExercises }) => {
  const theme = createAppTheme();

    const navigate = useNavigate();

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          overflowY: "auto", 
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          py: 4,
          px: 2,
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }} 
      >
        {" "}
        <Paper
          elevation={0}
          sx={{
            p: 4,
            borderRadius: 3,
            width: "100%",
            maxWidth: 900,
            backgroundColor: "#1e1e1e",
            boxShadow: "0 5px 20px rgba(0,0,0,0.4)",
          }}
        >
          {/* Name and Edit button */}
          <Box
            sx={{
              display: "flex",
              alignItems: "flex-start",
              flexWrap: "wrap",
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Typography variant="h6">{exercise?.name}</Typography>
            <IconButton
              size="small"
              onClick={() => { onClose(); navigate("/EditExercise", { state: { exercise, newTraining, selectedExercises } }); }}
              sx={{
                color: theme.palette.primary.main,
                "&:hover": {
                  background: theme.palette.accentHover,
                  scale: 1.1,
                },
                transition: "all 0.15s ease",
              }}
            >
              <EditSquareIcon fontSize="small" />
            </IconButton>
          </Box>
          {/* Description */}
          <Typography
            variant="body1"
            sx={{
              textAlign: "center",
              mt: 2,
              mb: 3,
              color: theme.palette.primary.lighter,
            }}
          >
            {exercise?.description}
          </Typography>
          {/* Information boxes */}
          <Box
            sx={{
              display: "flex",
              mt: 3,
              flexWrap: "wrap",
              flexDirection: "row",
              justifyContent: "space-around",
            }}
          >
            <Box>
              <Typography
                variant="h6"
                sx={{ color: theme.palette.primary.main }}
              >
                {exercise?.exerciseType || "No information"}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: theme.palette.primary.lighter }}
              >
                Exercise Type
              </Typography>
            </Box>
            <Box>
              <Typography
                variant="h6"
                sx={{ color: theme.palette.primary.main }}
              >
                {exercise?.targetBodyPart || "No information"}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: theme.palette.primary.lighter }}
              >
                Target Body Part
              </Typography>
            </Box>
            <Box>
              <Typography
                variant="h6"
                sx={{ color: theme.palette.primary.main }}
              >
                {exercise?.equipment || "No information"}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: theme.palette.primary.lighter }}
              >
                Equipment
              </Typography>
            </Box>
          </Box>
          {/* Buttons */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-around",
              mt: 3,
              gap: 4,
            }}
          >
            <Button
              fullWidth
              variant="contained"
              onClick={() => { onUseExercise(exercise); onClose(); }}
              sx={{
                background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
                color: "white",
                borderRadius: "12px",
                fontSize: "auto",
                fontWeight: 600,
                p: 1.2,
                zIndex: 3,
                textTransform: "none",
                boxShadow:
                  "0 4px 6px rgba(50,50,93,.11), 0 1px 3px rgba(0,0,0,.08)",
                "&:hover": {
                  background: theme.palette.accentHover,
                  scale: 1.04,
                },
                transition: "all 0.15s ease",
              }}
            >
              Use Exercise
            </Button>
          </Box>
        </Paper>
      </Box>
    </Modal>
  );
};
