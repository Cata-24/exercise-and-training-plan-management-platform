import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import TrainingPlanSelector from "./components/TrainingPlanSelector.jsx";
import trainings from "./constants.js";
import {
  Box,
  Typography,
  TextField,
  MenuItem,
  FormControlLabel,
  Button,
  Paper,
  Stack,
  ThemeProvider,
  IconButton,
  Tooltip,
  Snackbar,
  Alert,
} from "@mui/material";
import createAppTheme from "./theme.js";

import useScrollTrigger from "@mui/material/useScrollTrigger";
import Slide from "@mui/material/Slide";

function HideOnScroll(props) {
  const { children } = props;
  const isScrollingDown = useScrollTrigger();
  const isNotAtTop = useScrollTrigger({
    disableHysteresis: true,
    threshold: 15,
  });
  const showHeader = !isNotAtTop;

  return (
    <Slide direction="down" in={showHeader}>
      {children}
    </Slide>
  );
}

function CreateNew() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialTraining = location.state?.newTraining;

  const [validated, setValidated] = useState(false);
  const [duration, setDuration] = useState(initialTraining?.duration ?? "");
  const [execution, setExecution] = useState(initialTraining?.execution ?? "");
  const [durationError, setDurationError] = useState("");
  const [executionError, setExecutionError] = useState("");
  const [validationError, setValidationError] = useState("");
  const [phaseErrors, setPhaseErrors] = useState(
    initialTraining?.phases
      ? initialTraining.phases.map(() => ({ duration: "", execution: "" }))
      : [{ duration: "", execution: "" }]
  );
  const [formData, setFormData] = useState({
    name: initialTraining?.name ?? "",
    description: initialTraining?.description ?? "",
    location: initialTraining?.location ?? "",
    frequency: initialTraining?.frequency ?? "",
    progressive: initialTraining?.progressive ?? false,
  });
  const [formDataPhase, setFormDataPhase] = useState({
    name: initialTraining?.name ?? "",
    description: initialTraining?.description ?? "",
    progressive: true,
    phases: initialTraining?.phases
      ? initialTraining.phases.map((p) => ({
          name: p.name ?? "",
          description: p.description ?? "",
          duration: p.durationWeeks ?? p.duration ?? "",
          frequency: p.weeklyFrequency ?? p.frequency ?? "",
          execution: p.executionTime ?? p.execution ?? "",
        }))
      : [
          {
            name: "",
            description: "",
            duration: "",
            frequency: "",
            execution: "",
          },
        ],
  });

  const handleChange = (field) => (event) => {
    const value =
      field === "progressive" ? event.target.checked : event.target.value;

    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    let hasError = false;
    let durationHasError = false;
    let errorMsg = "";

    if (!formData.name || formData.name.trim() === "") {
      hasError = true;
      if (!errorMsg) errorMsg = "Please give a name to your training plan.";
    }

    if (!duration || duration.trim() === "") {
      setDurationError("Please enter a duration for your training plan.");
      durationHasError = true;
      hasError = true;
      if (!errorMsg) errorMsg = "Please enter a duration for your training plan.";
    } else if (Number(duration) <= 0 || isNaN(duration)) {
      setDurationError("Please enter a valid duration (number of weeks).");
      durationHasError = true;
      hasError = true;
      if (!errorMsg) errorMsg = "Please enter a valid duration (number of weeks).";
    } else {
      setDurationError("");
    }

    if (
      execution.trim() !== "" &&
      (Number(execution) <= 0 || isNaN(Number(execution)))
    ) {
      setExecutionError("Please enter a valid execution time (in seconds).");
      hasError = true;
      if (!errorMsg) errorMsg = "Please enter a valid execution time (in seconds).";
    } else {
      setExecutionError("");
    }

    const planDuration = Number(duration);
    let cumulativeDuration = 0;
    let overflowAssigned = false;

    const phaseValidationErrors = formData.progressive
      ? formDataPhase.phases.map((phase) => {
          const errors = {};
          const phaseDurationValue = Number(phase.duration);
          const phaseHasValidDuration =
            phase.duration &&
            phase.duration.trim() !== "" &&
            !isNaN(phaseDurationValue) &&
            phaseDurationValue > 0;

          if (!phase.duration || phase.duration.trim() === "") {
            errors.duration = "Please enter a duration for this phase.";
            if (!errorMsg) errorMsg = "Please enter a duration for all phases.";
          } else if (
            Number(phase.duration) <= 0 ||
            isNaN(Number(phase.duration))
          ) {
            errors.duration =
              "Please enter a valid duration (number of weeks).";
            if (!errorMsg) errorMsg = "Please enter a valid duration (number of weeks) for all phases.";
          }

          if (
            phase.execution &&
            phase.execution.trim() !== "" &&
            (Number(phase.execution) <= 0 || isNaN(Number(phase.execution)))
          ) {
            errors.execution =
              "Please enter a valid execution time (in seconds).";
            if (!errorMsg) errorMsg = "Please enter a valid execution time (in seconds) for all phases.";
          }

          if (
            !overflowAssigned &&
            phaseHasValidDuration &&
            formData.progressive &&
            !durationHasError &&
            planDuration > 0
          ) {
            cumulativeDuration += phaseDurationValue;
            if (cumulativeDuration > planDuration) {
              errors.duration =
                "The phase duration shouldn't exceed the plan duration.";
              overflowAssigned = true;
              if (!errorMsg) errorMsg = "The phase duration shouldn't exceed the plan duration.";
            }
          } else if (phaseHasValidDuration) {
            cumulativeDuration += phaseDurationValue;
          }

          return errors;
        })
      : [];

    setPhaseErrors(phaseValidationErrors);

    if (
      phaseValidationErrors.some((errors) => Object.keys(errors).length > 0)
    ) {
      hasError = true;
    }

    setValidated(true);

    if (hasError) {
      if (errorMsg) {
        setValidationError(errorMsg);
      }
      return;
    }

    const newTrainings = { ...formData, duration };
    const phasesToSave = formData.progressive
      ? formDataPhase.phases.map((p) => ({
          name: p.name,
          description: p.description,
          durationWeeks: p.duration ? Number(p.duration) : undefined,
          weeklyFrequency: p.frequency ? Number(p.frequency) : undefined,
          executionTime: p.execution ? Number(p.execution) : undefined,
          exercises: [],
        }))
      : undefined;

    navigate("/Exercises", {
      state: {
        newTraining: {
          ...formData,
          duration,
          phases: phasesToSave,
          id: initialTraining?.id,
          date: initialTraining?.date,
        },
        selectedExercises: location.state?.selectedExercises || [],
      },
    });
  };

  const handleAddPhase = () => {
    setFormDataPhase((prev) => ({
      ...prev,
      phases: [
        ...prev.phases,
        {
          name: "",
          description: "",
          duration: "",
          frequency: "",
          execution: "",
        },
      ],
    }));

    setPhaseErrors((prev) => [...prev, { duration: "", execution: "" }]);
  };

  const handlePhaseChange = (index, field, value) => {
    const newPhases = [...formDataPhase.phases];
    newPhases[index] = { ...newPhases[index], [field]: value };
    setFormDataPhase({ ...formDataPhase, phases: newPhases });

    if (phaseErrors[index]?.[field]) {
      const newErrors = [...phaseErrors];
      newErrors[index] = { ...newErrors[index], [field]: "" };
      setPhaseErrors(newErrors);
    }
  };

  const handleRemovePhase = (indexToRemove) => {
    if (formDataPhase.phases.length === 1) return;
    setFormDataPhase((prev) => ({
      ...prev,
      phases: prev.phases.filter((_, index) => index !== indexToRemove),
    }));
    setPhaseErrors((prev) =>
      prev.filter((_, index) => index !== indexToRemove),
    );
  };

  const theme = createAppTheme();

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{ minHeight: "100vh", bgcolor: theme.palette.background.default }}
      >
        {/* HEADER */}
        <HideOnScroll>
          <Box
            sx={{
              position: "fixed",
              top: 0,
              width: "100%",
              zIndex: 1100,
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: "space-between",
              alignItems: { xs: "stretch", sm: "center" },
              py: { xs: 1.5, sm: 2 },
              px: { xs: 2.5, sm: 4 },
              gap: { xs: 1.5, sm: 0 },
              background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
              color: "white",
              backdropFilter: "blur(5px)",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <Box>
              <Typography
                variant="h4"
                fontWeight={700}
                sx={{
                  letterSpacing: "-1px",
                  fontSize: { xs: "1.5rem", sm: "2rem", md: "2.125rem" },
                }}
              >
                Create a new Training Plan
              </Typography>
              <Typography variant="body2" sx={{ fontSize: { xs: "0.8rem", sm: "0.875rem" } }}>
                Design a personalized training program.
              </Typography>
            </Box>
            <Button
              variant="outlined"
              onClick={() => navigate("/App")}
              sx={{
                color: "white",
                borderColor: "white",
                width: { xs: "100%", sm: "auto" },
              }}
            >
              Cancel
            </Button>
          </Box>
        </HideOnScroll>

        {/*Paper */}
        <Box sx={{ pt: { xs: 20, sm: 14 }, pb: 8, px: 2 }}>
          {" "}
          {/* Espaçamento superior para não ficar por baixo do header fixo */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2.5, sm: 4 },
              borderRadius: 3,
              maxWidth: 900,
              mx: "auto",
              backgroundColor: "#1e1e1ea9",
              boxShadow: "0 5px 20px rgba(0,0,0,0.4)",
            }}
          >
            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Stack spacing={3}>
                {/* Name */}
                <TextField
                  label="Training Plan Name"
                  placeholder="Enter training plan name"
                  fullWidth
                  required
                  value={formData.name}
                  onChange={handleChange("name")}
                  error={validated && !formData.name}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      backgroundColor: "rgba(255, 255, 255, 0.05)",
                      transition: "all 0.3s ease",
                      borderRadius: "8px",
                      "& fieldset": {
                        borderColor: theme.palette.grey[500],
                      },
                      "&:hover fieldset": {
                        borderColor: theme.palette.primary.main,
                        filter: "brightness(1.2)",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: theme.palette.primary.main,
                        borderWidth: "2px",
                      },
                    },
                    "& .MuiInputLabel-root": {
                      color: theme.palette.grey[500],
                    },
                    "& .MuiInputLabel-root.Mui-focused": {
                      color: theme.palette.primary.main,
                    },
                  }}
                />

                {/* Description */}
                <TextField
                  label="Description"
                  placeholder="Describe your training plan..."
                  multiline
                  rows={4}
                  fullWidth
                  value={formData.description}
                  onChange={handleChange("description")}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      backgroundColor: "rgba(255, 255, 255, 0.05)",
                      transition: "all 0.3s ease",
                      borderRadius: "8px",
                      "& fieldset": {
                        borderColor: theme.palette.grey[500],
                      },
                      "&:hover fieldset": {
                        borderColor: theme.palette.primary.main,
                        filter: "brightness(1.2)",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: theme.palette.primary.main,
                        borderWidth: "2px",
                      },
                    },
                    "& .MuiInputLabel-root": {
                      color: theme.palette.grey[500],
                    },
                    "& .MuiInputLabel-root.Mui-focused": {
                      color: theme.palette.primary.main,
                    },
                  }}
                />

                {/* Location + Duration */}
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "1fr",
                      sm: "1fr 1fr",
                    },
                    gap: 3,
                  }}
                >
                  <TextField
                    select
                    label="Location"
                    fullWidth
                    value={formData.location || ""}
                    onChange={handleChange("location")}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                        transition: "all 0.3s ease",
                        borderRadius: "8px",
                        "& fieldset": {
                          borderColor: theme.palette.grey[500],
                        },
                        "&:hover fieldset": {
                          borderColor: theme.palette.primary.main,
                          filter: "brightness(1.2)",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: theme.palette.primary.main,
                          borderWidth: "2px",
                        },
                      },
                      "& .MuiInputLabel-root": {
                        color: theme.palette.grey[500],
                      },
                      "& .MuiInputLabel-root.Mui-focused": {
                        color: theme.palette.primary.main,
                      },
                    }}
                  >
                    <MenuItem value="">
                      <em style={{ opacity: 0.6, fontStyle: "normal" }}>
                        Clear
                      </em>
                    </MenuItem>
                    <MenuItem value="Gym">Gym</MenuItem>
                    <MenuItem value="Home">Home</MenuItem>
                    <MenuItem value="Outdoor">Outdoor</MenuItem>
                  </TextField>

                  <TextField
                    label="Plan duration (weeks)"
                    placeholder="Enter number of weeks"
                    fullWidth
                    required
                    value={duration}
                    onChange={(e) => {
                      setDuration(e.target.value);
                      if (durationError) setDurationError("");
                    }}
                    error={!!durationError}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        backgroundColor: "rgba(255, 255, 255, 0.05)",
                        transition: "all 0.3s ease",
                        borderRadius: "8px",
                        "& fieldset": {
                          borderColor: theme.palette.grey[500],
                        },
                        "&:hover fieldset": {
                          borderColor: theme.palette.primary.main,
                          filter: "brightness(1.2)",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: theme.palette.primary.main,
                          borderWidth: "2px",
                        },
                      },
                      "& .MuiInputLabel-root": {
                        color: theme.palette.grey[500],
                      },
                      "& .MuiInputLabel-root.Mui-focused": {
                        color: theme.palette.primary.main,
                      },
                    }}
                  />
                </Box>

                {/* Switch */}
                <TrainingPlanSelector
                  formData={formData}
                  setFormData={setFormData}
                />
                {formData.progressive ? (
                  <Stack spacing={3}>
                    {formDataPhase.phases.map((phase, index) => (
                      <Paper
                        key={index}
                        sx={{
                          p: 3,
                          bgcolor: theme.palette.grey[800],
                          borderRadius: 2,
                          boxShadow: "0 5px 20px rgba(0,0,0,0.4)",
                          "&:hover": {
                            transform: "translateY(-2px)",
                          },
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "space-between",
                            mb: 2,
                          }}
                        >
                          <Typography
                            variant="h6"
                            sx={{ color: theme.palette.primary.lighter }}
                          >
                            Phase {index + 1}
                          </Typography>
                          {formDataPhase.phases.length > 1 && (
                            <IconButton
                              size="small"
                              onClick={() => handleRemovePhase(index)}
                              sx={{
                                color: theme.palette.primary.lighter,
                                mt: -0.5,
                                mr: -0.5,
                                "&:hover": {
                                  color: "#f44336",
                                  bgcolor: "rgba(244, 67, 54, 0.08)",
                                },
                              }}
                            >
                              <DeleteOutlineIcon fontSize="small" />
                            </IconButton>
                          )}
                        </Box>
                        <Stack spacing={3}>
                          <TextField
                            label="Phase Name"
                            placeholder="Foundation"
                            value={phase.name}
                            onChange={(e) =>
                              handlePhaseChange(index, "name", e.target.value)
                            }
                            fullWidth
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                backgroundColor: "rgba(255, 255, 255, 0.05)",
                                transition: "all 0.3s ease",
                                borderRadius: "8px",
                                "& fieldset": {
                                  borderColor: theme.palette.grey[500],
                                },
                                "&:hover fieldset": {
                                  borderColor: theme.palette.primary.main,
                                  filter: "brightness(1.2)",
                                },
                                "&.Mui-focused fieldset": {
                                  borderColor: theme.palette.primary.main,
                                  borderWidth: "2px",
                                },
                              },
                              "& .MuiInputLabel-root": {
                                color: theme.palette.grey[500],
                              },
                              "& .MuiInputLabel-root.Mui-focused": {
                                color: theme.palette.primary.main,
                              },
                            }}
                          />
                          {/* Description */}
                          <TextField
                            label="Description"
                            placeholder="Describe this phase..."
                            multiline
                            rows={4}
                            fullWidth
                            value={phase.description}
                            onChange={(e) =>
                              handlePhaseChange(
                                index,
                                "description",
                                e.target.value,
                              )
                            }
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                backgroundColor: "rgba(255, 255, 255, 0.05)",
                                transition: "all 0.3s ease",
                                borderRadius: "8px",
                                "& fieldset": {
                                  borderColor: theme.palette.grey[500],
                                },
                                "&:hover fieldset": {
                                  borderColor: theme.palette.primary.main,
                                  filter: "brightness(1.2)",
                                },
                                "&.Mui-focused fieldset": {
                                  borderColor: theme.palette.primary.main,
                                  borderWidth: "2px",
                                },
                              },
                              "& .MuiInputLabel-root": {
                                color: theme.palette.grey[500],
                              },
                              "& .MuiInputLabel-root.Mui-focused": {
                                color: theme.palette.primary.main,
                              },
                            }}
                          />
                          {/* Duration + Frequency + Execution */}
                          <Box
                            sx={{
                              display: "grid",
                              gridTemplateColumns: {
                                xs: "1fr",
                                sm: "1fr 1fr 1fr",
                              },
                              gap: 3,
                            }}
                          >
                            <TextField
                              label="Phase duration (weeks)"
                              placeholder="Enter number of weeks"
                              fullWidth
                              required
                              value={phase.duration}
                              onChange={(e) =>
                                handlePhaseChange(
                                  index,
                                  "duration",
                                  e.target.value,
                                )
                              }
                              error={!!phaseErrors[index]?.duration}
                              sx={{
                                "& .MuiOutlinedInput-root": {
                                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                                  transition: "all 0.3s ease",
                                  borderRadius: "8px",
                                  "& fieldset": {
                                    borderColor: theme.palette.grey[500],
                                  },
                                  "&:hover fieldset": {
                                    borderColor: theme.palette.primary.main,
                                    filter: "brightness(1.2)",
                                  },
                                  "&.Mui-focused fieldset": {
                                    borderColor: theme.palette.primary.main,
                                    borderWidth: "2px",
                                  },
                                },
                                "& .MuiInputLabel-root": {
                                  color: theme.palette.grey[500],
                                },
                                "& .MuiInputLabel-root.Mui-focused": {
                                  color: theme.palette.primary.main,
                                },
                              }}
                            />
                            <TextField
                              select
                              label="Weekly Frequency"
                              fullWidth
                              value={phase.frequency || ""}
                              onChange={(e) =>
                                handlePhaseChange(
                                  index,
                                  "frequency",
                                  e.target.value,
                                )
                              }
                              sx={{
                                "& .MuiOutlinedInput-root": {
                                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                                  transition: "all 0.3s ease",
                                  borderRadius: "8px",
                                  "& fieldset": {
                                    borderColor: theme.palette.grey[500],
                                  },
                                  "&:hover fieldset": {
                                    borderColor: theme.palette.primary.main,
                                    filter: "brightness(1.2)",
                                  },
                                  "&.Mui-focused fieldset": {
                                    borderColor: theme.palette.primary.main,
                                    borderWidth: "2px",
                                  },
                                },
                                "& .MuiInputLabel-root": {
                                  color: theme.palette.grey[500],
                                },
                                "& .MuiInputLabel-root.Mui-focused": {
                                  color: theme.palette.primary.main,
                                },
                              }}
                            >
                              <MenuItem value="">
                                <em
                                  style={{ opacity: 0.6, fontStyle: "normal" }}
                                >
                                  Clear
                                </em>
                              </MenuItem>
                              {[1, 2, 3, 4, 5, 6, 7].map((freq) => (
                                <MenuItem key={freq} value={freq}>
                                  {freq}
                                </MenuItem>
                              ))}
                            </TextField>

                            <TextField
                              label="Execution Time (per session)"
                              placeholder="Enter time in seconds"
                              fullWidth
                              value={phase.execution}
                              onChange={(e) =>
                                handlePhaseChange(
                                  index,
                                  "execution",
                                  e.target.value,
                                )
                              }
                              error={!!phaseErrors[index]?.execution}
                              sx={{
                                "& .MuiOutlinedInput-root": {
                                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                                  transition: "all 0.3s ease",
                                  borderRadius: "8px",
                                  "& fieldset": {
                                    borderColor: theme.palette.grey[500],
                                  },
                                  "&:hover fieldset": {
                                    borderColor: theme.palette.primary.main,
                                    filter: "brightness(1.2)",
                                  },
                                  "&.Mui-focused fieldset": {
                                    borderColor: theme.palette.primary.main,
                                    borderWidth: "2px",
                                  },
                                },
                                "& .MuiInputLabel-root": {
                                  color: theme.palette.grey[500],
                                },
                                "& .MuiInputLabel-root.Mui-focused": {
                                  color: theme.palette.primary.main,
                                },
                              }}
                            />
                          </Box>
                        </Stack>
                      </Paper>
                    ))}

                    <Button
                      variant="outlined"
                      startIcon={<AddIcon />}
                      onClick={handleAddPhase}
                      sx={{ borderStyle: "dashed" }}
                    >
                      Add Phase
                    </Button>
                  </Stack>
                ) : (
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: {
                        xs: "1fr",
                        sm: "1fr 1fr",
                      },
                      gap: 3,
                    }}
                  >
                    <TextField
                      select
                      label="Weekly Frequency"
                      fullWidth
                      value={formData.frequency || ""}
                      onChange={handleChange("frequency")}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          backgroundColor: "rgba(255, 255, 255, 0.05)",
                          transition: "all 0.3s ease",
                          borderRadius: "8px",
                          "& fieldset": {
                            borderColor: theme.palette.grey[500],
                          },
                          "&:hover fieldset": {
                            borderColor: theme.palette.primary.main,
                            filter: "brightness(1.2)",
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: theme.palette.primary.main,
                            borderWidth: "2px",
                          },
                        },
                        "& .MuiInputLabel-root": {
                          color: theme.palette.grey[500],
                        },
                        "& .MuiInputLabel-root.Mui-focused": {
                          color: theme.palette.primary.main,
                        },
                      }}
                    >
                      <MenuItem value="">
                        <em style={{ opacity: 0.6, fontStyle: "normal" }}>
                          Clear
                        </em>
                      </MenuItem>
                      {[1, 2, 3, 4, 5, 6, 7].map((freq) => (
                        <MenuItem key={freq} value={freq}>
                          {freq}
                        </MenuItem>
                      ))}
                    </TextField>

                    <TextField
                      label="Execution Time (per session)"
                      placeholder="Enter time in seconds"
                      fullWidth
                      value={execution}
                      onChange={(e) => {
                        setExecution(e.target.value);
                        if (executionError) setExecutionError("");
                      }}
                      error={!!executionError}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          backgroundColor: "rgba(255, 255, 255, 0.05)",
                          transition: "all 0.3s ease",
                          borderRadius: "8px",
                          "& fieldset": {
                            borderColor: theme.palette.grey[500],
                          },
                          "&:hover fieldset": {
                            borderColor: theme.palette.primary.main,
                            filter: "brightness(1.2)",
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: theme.palette.primary.main,
                            borderWidth: "2px",
                          },
                        },
                        "& .MuiInputLabel-root": {
                          color: theme.palette.grey[500],
                        },
                        "& .MuiInputLabel-root.Mui-focused": {
                          color: theme.palette.primary.main,
                        },
                      }}
                    />
                  </Box>
                )}
                {/* Buttons */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    gap: 2,
                    pt: 3,
                    borderTop: "1px solid gray",
                  }}
                >
                  <Button
                    type="submit"
                    variant="outlined"
                    sx={{
                      color: "white",
                      border: `1px solid white`,
                      "&:hover": {
                        scale: "1.02",
                      },
                    }}
                  >
                    Save as draft
                  </Button>

                  <Button
                    type="submit"
                    variant="contained"
                    sx={{
                      "&:hover": {
                        scale: "1.02",
                      },
                    }}
                  >
                    Continue to exercises
                  </Button>
                </Box>
              </Stack>
            </Box>
          </Paper>
        </Box>
      </Box>
      <Snackbar
        open={Boolean(validationError)}
        autoHideDuration={4000}
        onClose={() => setValidationError("")}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setValidationError("")}
          severity="error"
          sx={{ width: "100%" }}
        >
          {validationError}
        </Alert>
      </Snackbar>
    </ThemeProvider>
  );
}

export default CreateNew;
