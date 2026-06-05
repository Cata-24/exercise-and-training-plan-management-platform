import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Stack,
  Box,
  Button,
  ThemeProvider,
  IconButton,
} from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import VisibilityIcon from "@mui/icons-material/Visibility";
import createAppTheme from "../theme.js";

export const TrainingCard = ({ training, onUseTraining, onView }) => {
  const theme = createAppTheme();

  return (
    <ThemeProvider theme={theme}>
      <Card
        elevation={0}
        className="training-card"
        sx={{
          position: "relative",
          transition: "all 0.15s ease",
          border: "solid 1px rgba(255, 255, 255, 0.34)",
          zIndex: 0,
          borderRadius: "16px",
          p: 0,
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: "0 20px 35px 0 rgba(0,0,0,0.07)",
          },
        }}
      >
        <CardContent
          sx={{
            borderRadius: "16px",
            width: "100%",
            position: "relative",
            zIndex: 10,
            p: 4,
            boxShadow:
              "4px 4px 10px rgba(0, 0, 0, .1), -4px -4px 10px rgba(0, 0, 0, .1)",
            backgroundColor: "rgba(255, 255, 255, 0.06)",
            WebkitBackdropFilter: "blur(5px)",
            backdropFilter: "blur(5px)",
          }}
        >
          <Stack spacing={2}>
            {/* Title + description */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  gap: 1.5,
                }}
              >
                <Typography
                  variant="h6"
                  fontWeight={700}
                  sx={{
                    color: theme.palette.text.primary,
                    letterSpacing: "-0.5px",
                  }}
                >
                  {training?.name}
                </Typography>
                <IconButton
                  size="small"
                  onClick={() => onView(training)}
                  sx={{
                    color: theme.palette.primary.main,
                    "&:hover": {
                      background: theme.palette.accentHover,
                      scale: 1.1,
                    },
                    transition: "all 0.15s ease",
                  }}
                >
                  <VisibilityIcon fontSize="small" />
                </IconButton>
              </Box>
              <Typography
                variant="body2"
                sx={{
                  color: theme.palette.text.secondary,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  display: "-webkit-box",
                  WebkitBoxOrient: "vertical",
                  WebkitLineClamp: 2,
                  minHeight: "2.9em",
                }}
              >
                {training?.description || "No description given."}
              </Typography>
            </Box>

            {/* Info row */}
            <Box
              sx={{
                gap: 2.5,
                width: "100%",
                borderTop: "1px solid #e2e8f0",
                pt: 2,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexDirection: "row",
              }}
            >
              <Stack direction="row" alignItems="center" sx={{ gap: 1 }}>
                <AccessTimeIcon
                  fontSize="small"
                  sx={{ color: theme.palette.primary.main }}
                />
                <Typography
                  variant="body2"
                  sx={{ color: theme.palette.text.secondary, fontWeight: 500 }}
                >
                  {training?.duration ? `${training.duration} weeks` : "No information"}
                </Typography>
              </Stack>

              <Stack direction="row" alignItems="center" sx={{ gap: 1 }}>
                <FitnessCenterIcon
                  fontSize="small"
                  sx={{ color: theme.palette.primary.main }}
                />
                <Typography
                  variant="body2"
                  sx={{ color: theme.palette.text.secondary, fontWeight: 500 }}
                >
                  {training?.phases && training.phases.length > 0
                    ? (() => {
                        const counts = training.phases.map(
                          (p) => p.exercises?.length ?? 0,
                        );
                        const min = Math.min(...counts);
                        const max = Math.max(...counts);
                        return min === max
                          ? `${min} exercises`
                          : `${min} - ${max} exercises`;
                      })()
                    : Array.isArray(training?.exercises)
                      ? `${training.exercises.length} exercises`
                      : training?.exercises || "No exercises given"}
                </Typography>
              </Stack>

              <Stack direction="row" alignItems="center" sx={{ gap: 1 }}>
                <CalendarTodayIcon
                  fontSize="small"
                  sx={{ color: theme.palette.primary.main }}
                />
                <Typography
                  variant="body2"
                  sx={{ color: theme.palette.text.secondary, fontWeight: 500 }}
                >
                  {training?.date || "No information"}
                </Typography>
              </Stack>
            </Box>

            {/* Buttons */}
            <Box
              sx={{
                gap: 2,
                marginBottom: 4,
                position: "relative",
                "&:after": {
                  content: '""',
                  position: "absolute",
                  boxShadow:
                    "0 4px 6px rgba(50,50,93,.11), 0 1px 3px rgba(0,0,0,.08)",
                  borderRadius: "12px",
                  top: "-0.5px",
                  left: "-0.5px",
                  bottom: "-0.5px",
                  right: "-0.5px",
                  zIndex: 1,
                  background: (theme) =>
                    `linear-gradient(
      45deg,
      ${theme.palette.primary.main},
      ${theme.palette.primary.main},
      ${theme.palette.primary.dark},
      ${theme.palette.primary.dark}
    )`,
                },
                "&:before": {
                  content: '""',
                  position: "absolute",
                  boxShadow:
                    "0 4px 6px rgba(50,50,93,.11), 0 1px 3px rgba(0,0,0,.08)",
                  borderRadius: "12px",
                  top: 0,
                  left: 0,
                  bottom: 0,
                  right: 0,
                  zIndex: 1,
                  filter: "blur(3px)",
                  background: (theme) =>
                    `linear-gradient(
      45deg,
      ${theme.palette.primary.main},
      ${theme.palette.primary.main},
      ${theme.palette.primary.dark},
      ${theme.palette.primary.dark}
    )`,
                },
              }}
            >
              <Button
                fullWidth
                variant="contained"
                onClick={() => onUseTraining(training)}
                sx={{
                  background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
                  color: "white",
                  borderRadius: "12px",
                  fontSize: "1rem",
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
                Use Training
              </Button>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </ThemeProvider>
  );
};
