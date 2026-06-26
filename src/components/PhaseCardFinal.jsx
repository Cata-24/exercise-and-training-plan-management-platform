import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Stack,
  Box,
  Button,
  ThemeProvider,
} from "@mui/material";
import createAppTheme from "../theme.js";

export const PhaseCardFinal = ({
  phase,
  exercises,
  startWeek = 1,
  selectedDays = [],
  onToggleDay = () => {},
  hasScheduleError = false,
}) => {
  const theme = createAppTheme();

  const durationWeeks = phase?.durationWeeks;
  const weeklyFrequency = phase?.weeklyFrequency;
  const executionTime = phase?.executionTime;

  const [currentWeeks, setCurrentWeeks] = React.useState(startWeek);

  React.useEffect(() => {
    setCurrentWeeks(startWeek);
  }, [startWeek]);

  return (
    <ThemeProvider theme={theme}>
      <Card
        elevation={0}
        className="phase-card"
        sx={{
          position: "relative",
          transition: "all 0.15s ease",
          border: `solid 1px ${theme.palette.primary.main}`,
          zIndex: 0,
          borderRadius: "16px",
          p: 0,
          mt: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          backgroundColor: "transparent",
          width: "100%",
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
            px: 2.5,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            boxShadow:
              "4px 4px 10px rgba(0, 0, 0, .1), -4px -4px 10px rgba(0, 0, 0, .1)",
            backgroundColor: "rgba(255, 255, 255, 0.06)",
            WebkitBackdropFilter: "blur(5px)",
            backdropFilter: "blur(5px)",
            "&:last-child": { pb: 1.5 },
          }}
        >
          <Stack sx={{ flex: 1, justifyContent: "center" }}>
            {/* Title + exercises */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Typography
                  variant="h6"
                  fontWeight={700}
                  sx={{
                    color: theme.palette.primary.main,
                    letterSpacing: "-0.5px",
                  }}
                >
                  Week {currentWeeks} -{" "}
                  {currentWeeks + (durationWeeks ? durationWeeks - 1 : 0)} :{" "}
                  {phase?.name || "Phase 1"}
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    flexWrap: "wrap",
                    gap: 1,
                    justifyContent: { xs: "flex-start", sm: "flex-end" },
                  }}
                >
                  {phase?.exercises?.map((e, index) => {
                    const exercise = exercises?.find(
                      (ex) => ex.id === e.exerciseId,
                    );
                    return (
                      <Typography
                        key={e.exerciseId}
                        variant="body2"
                        sx={{
                          color: theme.palette.primary.lighter,
                          fontSize: "0.85rem",
                        }}
                      >
                        {index > 0
                          ? `•\u00A0 ${exercise?.name || "Unknown"}`
                          : exercise?.name || "Unknown"}
                      </Typography>
                    );
                  })}
                </Box>
              </Box>

              {/* Duration + Frequency + Session time */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 1.5,
                  mt: 0.5,
                }}
              >
                <Box sx={{ flex: "1 1 200px", minWidth: 0 }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: theme.palette.primary.lighter,
                    }}
                  >
                    {phase?.description
                      ? phase.description
                      : "No description given"}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    flexWrap: "wrap",
                    gap: 1.5,
                    alignItems: "center",
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{ color: theme.palette.primary.lighter }}
                  >
                    {weeklyFrequency
                      ? `${weeklyFrequency} days per week`
                      : "No frequency"}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: theme.palette.primary.lighter }}
                  >
                    •
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: theme.palette.primary.lighter }}
                  >
                    {executionTime
                      ? `${executionTime} min per session`
                      : "No execution time"}
                  </Typography>
                </Box>
              </Box>
            </Box>
            {/* Days Selection row */}
            <Box
              sx={{
                mt: 2.5,
                borderTop: `1px dashed rgba(255, 255, 255, 0.2)`,
                pt: 2,
                width: "100%",
              }}
            >
              <Typography
                variant="subtitle2"
                sx={{
                  color: hasScheduleError ? theme.palette.error.main : theme.palette.primary.main,
                  fontWeight: 700,
                  mb: 1,
                  fontSize: "0.85rem",
                }}
              >
                Select Training Days:
              </Typography>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(7, 1fr)",
                  gap: { xs: 0.5, sm: 1 },
                  width: "100%",
                }}
              >
                {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map(
                  (day) => {
                    const isSelected = selectedDays.includes(day);
                    const label = day.slice(0, 3);
                    return (
                      <Button
                        key={day}
                        onClick={() => onToggleDay(day)}
                        variant={isSelected ? "contained" : "outlined"}
                        size="small"
                        sx={{
                          minWidth: 0,
                          width: "100%",
                          height: { xs: 32, sm: 36 },
                          borderRadius: "10px",
                          textTransform: "none",
                          fontWeight: 600,
                          fontSize: { xs: "0.65rem", sm: "0.75rem", md: "0.8rem" },
                          p: 0,
                          backgroundColor: isSelected
                            ? theme.palette.primary.main
                            : "transparent",
                          color: isSelected
                            ? "white"
                            : hasScheduleError
                            ? theme.palette.error.main
                            : theme.palette.primary.lighter,
                          borderColor: isSelected
                            ? theme.palette.primary.main
                            : hasScheduleError
                            ? theme.palette.error.main
                            : "rgba(255, 255, 255, 0.3)",
                          "&:hover": {
                            backgroundColor: isSelected
                              ? theme.palette.primary.dark
                              : "rgba(255, 255, 255, 0.05)",
                            borderColor: hasScheduleError
                              ? theme.palette.error.main
                              : theme.palette.primary.main,
                            scale: 1.05,
                          },
                          transition: "all 0.15s ease",
                        }}
                      >
                        {label}
                      </Button>
                    );
                  },
                )}
              </Box>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </ThemeProvider>
  );
};
