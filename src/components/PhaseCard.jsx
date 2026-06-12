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
import createAppTheme from "../theme.js";

export const PhaseCard = ({ phase, exercises }) => {
  const theme = createAppTheme();

  const durationWeeks = phase?.durationWeeks ?? phase?.duration;
  const weeklyFrequency = phase?.weeklyFrequency ?? phase?.frequency;
  const executionTime = phase?.executionTime ?? phase?.execution;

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
            {/* Title + exercises number */}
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
                  {phase?.name || "Phase 1"}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: theme.palette.primary.lighter,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "-webkit-box",
                    WebkitBoxOrient: "vertical",
                    WebkitLineClamp: 1,
                  }}
                >
                  {phase?.exercises?.length > 1
                    ? `${phase.exercises.length} exercises`
                    : "1 exercise"}
                </Typography>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 1.5,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    flexWrap: "wrap",
                    justifyContent: "flex-start",
                    alignItems: "center",
                    gap: 1.5,
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      color: theme.palette.primary.lighter,
                    }}
                  >
                    {durationWeeks ? `${durationWeeks} weeks` : "No information given"}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: theme.palette.primary.lighter,
                    }}
                  >
                    •
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: theme.palette.primary.lighter,
                    }}
                  >
                    {weeklyFrequency
                      ? `${weeklyFrequency} days per week`
                      : "No information given"}
                  </Typography>
                </Box>
                <Typography
                  variant="body2"
                  sx={{
                    color: theme.palette.primary.lighter,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "-webkit-box",
                    WebkitBoxOrient: "vertical",
                    WebkitLineClamp: 2,
                  }}
                >
                  {executionTime
                    ? `${executionTime} minutes per session`
                    : "No information given"}
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                mt: 1.5,
                gap: 1.5,
              }}
            >
              <Box sx={{ flex: "1 1 200px", minWidth: 0 }}>
                <Typography
                  variant="body2"
                  sx={{
                    color: theme.palette.primary.lighter,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "-webkit-box",
                    WebkitBoxOrient: "vertical",
                    WebkitLineClamp: 2,
                  }}
                >
                  {phase?.description ? `${phase.description}` : "No information given"}
                </Typography>
              </Box>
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
                      sx={{ color: theme.palette.primary.lighter }}
                    >
                      {index > 0
                        ? `•\u00A0 ${exercise?.name || "Unknown"}`
                        : exercise?.name || "Unknown"}
                    </Typography>
                  );
                })}
              </Box>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </ThemeProvider>
  );
};
