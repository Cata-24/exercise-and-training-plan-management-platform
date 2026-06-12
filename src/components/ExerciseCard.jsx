import { React, useState, useRef } from "react";
import {
  Card,
  CardContent,
  Typography,
  Stack,
  Box,
  Button,
  ThemeProvider,
  IconButton,
  Menu,
  MenuItem,
  ButtonGroup,
} from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { alpha } from "@mui/material/styles";
import createAppTheme from "../theme.js";

export const ExerciseCard = ({
  exercises,
  onUseExercise,
  onView,
  newTraining,
}) => {
  const theme = createAppTheme();
  const [expanded, setExpanded] = useState(null);
  const buttonRef = useRef(null);
  const [menuWidth, setMenuWidth] = useState(0);

  return (
    <ThemeProvider theme={theme}>
      <Card
        elevation={0}
        className="training-card"
        sx={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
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
            height: "100%",
            position: "relative",
            zIndex: 10,
            boxShadow:
              "4px 4px 10px rgba(0, 0, 0, .1), -4px -4px 10px rgba(0, 0, 0, .1)",
            backgroundColor: "rgba(255, 255, 255, 0.06)",
            WebkitBackdropFilter: "blur(5px)",
            backdropFilter: "blur(5px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            boxSizing: "border-box",
            p: 1.5,
            "&:last-child": { pb: 1.5 },
          }}
        >
          <Stack spacing={0} sx={{ width: "100%", flex: 1 }}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: "100%",
                width: "100%",
                flex: 1,
                gap: 1.5,
              }}
            >
              {/* Top Section: Title + Description */}
              <Box sx={{ display: "flex", flexDirection: "column", gap: 0.75, width: "100%" }}>
                {/* Row 1: Title + View Icon */}
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    gap: 1,
                    alignItems: "center",
                    justifyContent: "flex-start",
                  }}
                >
                  <Typography
                    variant="h6"
                    fontWeight={700}
                    noWrap
                    sx={{
                      color: theme.palette.text.primary,
                      letterSpacing: "-0.5px",
                      minWidth: 0,
                    }}
                  >
                    {exercises?.name}
                  </Typography>
                  <IconButton
                    size="small"
                    onClick={() => onView(exercises)}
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

                {/* Row 2: Description (up to 3 lines clamp) */}
                <Typography
                  sx={{
                    color: theme.palette.text.secondary,
                    fontSize: "0.9rem",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "normal",
                    lineHeight: "1.3",
                  }}
                >
                  {exercises?.description || "No description available"}
                </Typography>
              </Box>

              {/* Bottom Section: Row 3: Metadata (Type & Target) + Add Button aligned vertically */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                  margin: 0,
                  gap: 2,
                }}
              >
                {/* Metadata Column */}
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    gap: 1.5,
                    alignItems: "center",
                    justifyContent: "flex-start",
                    flex: 1,
                    minWidth: 0,
                  }}
                >
                  <Typography
                    noWrap
                    sx={{
                      color: theme.palette.text.secondary,
                      fontSize: "0.9rem",
                      minWidth: 0,
                    }}
                  >
                    {exercises?.exerciseType || "No type specified"}
                  </Typography>
                  <Typography
                    sx={{
                      color: theme.palette.text.secondary,
                      fontSize: "0.9rem",
                    }}
                  >
                    •
                  </Typography>
                  <Typography
                    noWrap
                    sx={{
                      color: theme.palette.text.secondary,
                      fontSize: "0.9rem",
                      minWidth: 0,
                    }}
                  >
                    {exercises?.targetBodyPart ||
                      "No target body part specified"}
                  </Typography>
                </Box>

                {/* Add Button */}
                {newTraining?.phases ? (
                  <>
                    <ButtonGroup
                      variant="contained"
                      sx={{ borderRadius: "10px", zIndex: 3 }}
                    >
                      <Button
                        size="small"
                        ref={buttonRef}
                        onClick={(e) => {
                          setExpanded(e.currentTarget);
                          setMenuWidth(e.currentTarget.offsetWidth);
                        }}
                        sx={{
                          background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
                          color: "white",
                          fontSize: "0.9rem",
                          fontWeight: 500,
                          textTransform: "none",
                          boxShadow:
                            "2px 4px 6px rgba(0, 0, 0, 0.07), 0 1px 3px rgba(0, 0, 0, 0.55)",
                          "&:hover": {
                            background: theme.palette.accentHover,
                            scale: 1.04,
                          },
                          transition: "all 0.15s ease",
                          borderRadius: "10px",
                          py: 0.75,
                          px: 1.35,
                          justifySelf: "space-between",
                          gap: 0.75,
                          whiteSpace: "nowrap",
                        }}
                      >
                        Add to:
                        <ArrowDropDownIcon />
                      </Button>
                    </ButtonGroup>
                    <Menu
                      anchorEl={expanded}
                      open={Boolean(expanded)}
                      onClose={() => setExpanded(null)}
                      slotProps={{
                        paper: {
                          sx: {
                            width: menuWidth || "auto",
                            mt: 1,
                            background: `linear-gradient(
                        to right,
                        ${alpha(theme.palette.primary.main, 1)},
                        ${alpha(theme.palette.primary.dark, 1)}
                        )`,
                            boxShadow:
                              "2px 4px 10px rgba(0, 0, 0, 0.55), 1px 2px 5px rgba(0, 0, 0, 0.55)",
                            borderRadius: "12px",
                          },
                        },
                      }}
                    >
                      {newTraining?.phases?.map((phase, index) => (
                        <MenuItem
                          key={index}
                          onClick={() => {
                            onUseExercise(exercises, index);
                            setExpanded(null);
                          }}
                          sx={{
                            color: "white !important",
                            fontSize: "1rem",
                            fontWeight: 500,
                            background: "transparent !important",
                            "&:hover": {
                              background: `${theme.palette.accentHover} !important`,
                            },
                          }}
                        >
                          Phase {index + 1}
                        </MenuItem>
                      ))}
                    </Menu>
                  </>
                ) : (
                  <Button
                    size="small"
                    onClick={() => onUseExercise(exercises)}
                    sx={{
                      background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
                      color: "white",
                      fontSize: "0.9rem",
                      fontWeight: 500,
                      textTransform: "none",
                      boxShadow:
                        "2px 4px 6px rgba(0, 0, 0, 0.07), 0 1px 3px rgba(0, 0, 0, 0.55)",
                      "&:hover": {
                        background: theme.palette.accentHover,
                        scale: 1.04,
                      },
                      transition: "all 0.15s ease",
                      borderRadius: "10px",
                      py: 0.75,
                      px: 1.35,
                      whiteSpace: "nowrap",
                    }}
                  >
                    Add
                  </Button>
                )}
              </Box>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </ThemeProvider>
  );
};
