import {
  Modal,
  Box,
  Typography,
  Paper,
  IconButton,
  Button,
} from "@mui/material";
import EditSquareIcon from "@mui/icons-material/EditSquare";
import { PhaseCard } from "./PhaseCard.jsx";
import { useNavigate } from "react-router-dom";

import createAppTheme from "../theme.js";

export const TrainingPlan = ({
  open,
  onClose,
  training,
  onUseTraining,
  onEdit,
  exercises,
}) => {
  const theme = createAppTheme();

  const totalSessions =
    training?.phases && training.phases.length > 0
      ? training.phases.reduce(
          (acc, phase) => {
            const d = phase.durationWeeks ?? phase.duration ?? 0;
            const f = phase.weeklyFrequency ?? phase.frequency ?? 0;
            return acc + Number(d) * Number(f);
          },
          0,
        )
      : (training?.duration ?? 0) * (training?.frequency ?? 0);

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
            <Typography variant="h6">{training?.name}</Typography>
            <IconButton
              size="small"
              onClick={() => {
                onClose();
                navigate("/EditTraining", { state: { training } });
              }}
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
            {training?.description}
          </Typography>
          {/* Phases or Exercise Names */}
          {training?.phases && training.phases.length > 0 ? (
            training.phases.map((phase, index) => (
              <PhaseCard key={index} phase={phase} exercises={exercises} />
            ))
          ) : (
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                gap: 1.5,
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                margin: 0,
              }}
            >
              {training?.exercises?.map((e, index) => {
                const exercise = exercises?.find(
                  (ex) => ex.id === e.exerciseId,
                ); 
                return (
                  <Typography
                    key={e.exerciseId}
                    variant="body2"
                    sx={{ color: theme.palette.primary.lighter }}
                  >
                    {index > 0
                      ? `•\u00A0 ${exercise?.name || "Unknown"}`
                      : exercise?.name || "Unknown"}
                  </Typography>
                );
              })}
            </Box>
          )}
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
                {training?.duration}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: theme.palette.primary.lighter }}
              >
                Weeks
              </Typography>
            </Box>
            <Box>
              <Typography
                variant="h6"
                sx={{ color: theme.palette.primary.main }}
              >
                {training?.location || "No information"}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: theme.palette.primary.lighter }}
              >
                Training Location
              </Typography>
            </Box>
            <Box>
              <Typography
                variant="h6"
                sx={{ color: theme.palette.primary.main }}
              >
                {totalSessions ? totalSessions : "No information"}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: theme.palette.primary.lighter }}
              >
                Total Sessions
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
              onClick={() => {
                onUseTraining(training);
                onClose();
              }}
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
              Use Plan
            </Button>
            <Button
              fullWidth
              variant="outlined"
              onClick={() => {
                onClose();
                navigate("/SetsOverview", { state: { training } });
              }}
              sx={{
                color: "white",
                borderRadius: "12px",
                borderColor: "white",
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
              Check Exercises Configurations
            </Button>
          </Box>
        </Paper>
      </Box>
    </Modal>
  );
};
