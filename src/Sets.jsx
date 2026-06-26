import { useEffect, useMemo, useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ExerciseSet } from "./components/ExerciseSet.jsx";
import AddIcon from "@mui/icons-material/Add";
import { exercises as initialExercises } from "./constants.js";
import trainings from "./constants.js";

import {
  Box,
  Typography,
  Button,
  TextField,
  Chip,
  Stack,
  InputAdornment,
  Card,
  ThemeProvider,
  IconButton,
  Breadcrumbs,
  Link,
  Divider,
  Paper,
  Snackbar,
  Alert,
} from "@mui/material";
import createAppTheme from "./theme.js";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";

function Sets() {
  const theme = createAppTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const training = location.state?.training;
  const [validationError, setValidationError] = useState("");

  const isProgressive = training?.progressive || !!(training?.phases && training?.phases.length > 0);

  // State to hold phase-grouped exercises and their sets
  const [localPhases, setLocalPhases] = useState(() => {
    if (!isProgressive || !training?.phases) {
      return null;
    }
    return training.phases.map((phase, phaseIndex) => {
      let phaseExercises = [];
      if (location.state?.exercises) {
        phaseExercises = location.state.exercises
          .filter((e) => e.phase === phaseIndex)
          .map((e) => {
            const ex = initialExercises.find((ex) => ex.id === (e.id || e.exerciseId));
            return ex ? {
              ...ex,
              sets: e.sets || [{ repsMin: "", repsMax: "", weight: "", restTime: "90" }]
            } : null;
          })
          .filter(Boolean);
      } else if (phase.exercises) {
        phaseExercises = phase.exercises
          .map((e) => {
            const ex = initialExercises.find((ex) => ex.id === e.exerciseId);
            return ex ? {
              ...ex,
              sets: e.sets || [{ repsMin: "", repsMax: "", weight: "", restTime: "90" }]
            } : null;
          })
          .filter(Boolean);
      }

      return {
        ...phase,
        exercises: phaseExercises,
      };
    });
  });

  // State to hold standard plan exercises and their sets
  const [localExercises, setLocalExercises] = useState(() => {
    if (isProgressive) return [];
    const list = location.state?.exercises || training?.exercises || [];
    return list
      .map((e) => {
        const id = e.id || e.exerciseId;
        const ex = initialExercises.find((ex) => ex.id === id);
        return ex ? {
          ...ex,
          sets: e.sets || [{ repsMin: "", repsMax: "", weight: "", restTime: "90" }]
        } : null;
      })
      .filter(Boolean);
  });

  // State handlers to modify sets
  const handlePhaseExerciseSetsChange = (phaseIndex, exerciseId, newSets) => {
    setLocalPhases((prev) =>
      prev.map((phase, pIdx) => {
        if (pIdx !== phaseIndex) return phase;
        return {
          ...phase,
          exercises: phase.exercises.map((ex) =>
            ex.id === exerciseId ? { ...ex, sets: newSets } : ex
          ),
        };
      })
    );
  };

  const handleRemovePhaseExercise = (phaseIndex, exerciseId) => {
    setLocalPhases((prev) =>
      prev.map((phase, pIdx) => {
        if (pIdx !== phaseIndex) return phase;
        return {
          ...phase,
          exercises: phase.exercises.filter((ex) => ex.id !== exerciseId),
        };
      })
    );
  };

  const handleExerciseSetsChange = (exerciseId, newSets) => {
    setLocalExercises((prev) =>
      prev.map((ex) => (ex.id === exerciseId ? { ...ex, sets: newSets } : ex))
    );
  };

  const handleRemoveExercise = (exerciseId) => {
    setLocalExercises((prev) => prev.filter((ex) => ex.id !== exerciseId));
  };

  const currentSelectedExercises = useMemo(() => {
    if (isProgressive && localPhases) {
      const list = [];
      localPhases.forEach((phase, phaseIndex) => {
        phase.exercises.forEach((ex) => {
          list.push({ id: ex.id, phase: phaseIndex, sets: ex.sets });
        });
      });
      return list;
    } else {
      return localExercises.map((ex) => ({ id: ex.id, sets: ex.sets }));
    }
  }, [isProgressive, localPhases, localExercises]);

  const handleCreateTrainingPlan = () => {
    let hasValidationError = false;
    let hasRepsRangeError = false;
    let validatedPhases = null;
    let validatedExercises = null;

    if (isProgressive && localPhases) {
      validatedPhases = localPhases.map((phase) => {
        const validatedPhaseExercises = phase.exercises.map((ex) => {
          const validatedSets = ex.sets.map((set) => {
            const repsMinVal = String(set.repsMin || "").trim();
            const repsMaxVal = String(set.repsMax || "").trim();
            const restTimeVal = String(set.restTime || "").trim();

            if (!repsMinVal && !repsMaxVal) {
              hasValidationError = true;
            } else if (repsMinVal && repsMaxVal) {
              const minNum = Number(repsMinVal);
              const maxNum = Number(repsMaxVal);
              if (!isNaN(minNum) && !isNaN(maxNum) && minNum > maxNum) {
                hasRepsRangeError = true;
              }
            }

            return {
              ...set,
              restTime: restTimeVal === "" ? "90" : restTimeVal,
            };
          });

          return { ...ex, sets: validatedSets };
        });

        return { ...phase, exercises: validatedPhaseExercises };
      });

      // Update state so the user sees the "90" default filled in on UI
      setLocalPhases(validatedPhases);

      if (hasValidationError) {
        setValidationError("Reps (Min or Max) is mandatory for all sets. Please fill in at least one.");
        return;
      }

      if (hasRepsRangeError) {
        setValidationError("Minimum reps must be less than or equal to maximum reps for all sets.");
        return;
      }
    } else {
      validatedExercises = localExercises.map((ex) => {
        const validatedSets = ex.sets.map((set) => {
          const repsMinVal = String(set.repsMin || "").trim();
          const repsMaxVal = String(set.repsMax || "").trim();
          const restTimeVal = String(set.restTime || "").trim();

          if (!repsMinVal && !repsMaxVal) {
            hasValidationError = true;
          } else if (repsMinVal && repsMaxVal) {
            const minNum = Number(repsMinVal);
            const maxNum = Number(repsMaxVal);
            if (!isNaN(minNum) && !isNaN(maxNum) && minNum > maxNum) {
              hasRepsRangeError = true;
            }
          }

          return {
            ...set,
            restTime: restTimeVal === "" ? "90" : restTimeVal,
          };
        });

        return { ...ex, sets: validatedSets };
      });

      // Update state so the user sees the "90" default filled in on UI
      setLocalExercises(validatedExercises);

      if (hasValidationError) {
        setValidationError("Reps (Min or Max) is mandatory for all sets. Please fill in at least one.");
        return;
      }

      if (hasRepsRangeError) {
        setValidationError("Minimum reps must be less than or equal to maximum reps for all sets.");
        return;
      }
    }

    const updatedTraining = {
      ...training,
      phases: isProgressive && validatedPhases
        ? validatedPhases.map((phase) => ({
            name: phase.name,
            description: phase.description,
            durationWeeks: phase.durationWeeks,
            weeklyFrequency: phase.weeklyFrequency,
            executionTime: phase.executionTime,
            exercises: phase.exercises.map((ex) => ({
              exerciseId: ex.id,
              sets: ex.sets,
            })),
          }))
        : undefined,
      exercises: !isProgressive
        ? validatedExercises.map((ex) => ({
            exerciseId: ex.id,
            sets: ex.sets,
          }))
        : undefined,
    };

    // Save to global trainings array
    const idx = trainings.findIndex((t) => t.id === training.id);
    if (idx !== -1) {
      trainings[idx] = updatedTraining;
    }

    navigate("/SetsOverview", { state: { training: updatedTraining } });
  };

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          height: "100%",
          bgcolor: theme.palette.background.default,
          px: "5%",
          py: "2%",
          minHeight: "100vh",
        }}
      >
        {/* Bread Crumbs */}
        <Stack spacing={2} sx={{ mb: 1, width: "100%" }}>
          <Breadcrumbs
            separator={<NavigateNextIcon fontSize="small" />}
            sx={{ color: theme.palette.text.secondary }}
          >
            <Link
              underline="hover"
              color="inherit"
              onClick={() => navigate("/")}
              sx={{ cursor: "pointer" }}
            >
              Training Plans
            </Link>
            <Link
              underline="hover"
              color="inherit"
              onClick={() => navigate("/CreateNew", { state: { newTraining: training, selectedExercises: currentSelectedExercises } })}
              sx={{ cursor: "pointer" }}
            >
              Create new training plan
            </Link>
            <Link
              underline="hover"
              color="inherit"
              onClick={() =>
                navigate("/Exercises", {
                  state: {
                    newTraining: training,
                    selectedExercises: currentSelectedExercises,
                  },
                })
              }
              sx={{ cursor: "pointer" }}
            >
              Add Exercises
            </Link>
            <Typography color="text.primary" sx={{ cursor: "pointer" }}>
              {" "}
              Exercise Configuration
            </Typography>
          </Breadcrumbs>
        </Stack>
        <Stack spacing={2.5}>
          {/* Header Section */}
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Box sx={{ flex: 1 }}>
              <Typography
                variant="h4"
                fontWeight={700}
                sx={{
                  color: theme.palette.text.primary,
                  letterSpacing: "-1px",
                }}
              >
                Exercise Configuration
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: theme.palette.text.secondary, mt: 0.5 }}
              >
                Specify the details of your exercise by configuring its sets
              </Typography>
            </Box>
          </Stack>
        </Stack>
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "flex-start",
            flexDirection: "column",
            p: 2,
            mt: 4,
            width: "100%",
            borderRadius: 2,
            background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
            color: "white",
          }}
        >
          {/* Name */}
          <Typography
            sx={{
              fontSize: "1.25rem",
              fontWeight: 700,
            }}
          >
            Training Plan Overview
          </Typography>
          {/* Information boxes */}
          <Box
            sx={{
              display: "flex",
              mt: 1,
              flexWrap: "wrap",
              flexDirection: "row",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <Box>
              <Typography variant="body2">Plan name</Typography>
              <Typography variant="h6">
                {training?.name || "No information"}
              </Typography>
            </Box>
            <Box>
              <Typography variant="body2">Duration</Typography>
              <Typography variant="h6">
                {training?.duration
                  ? `${training.duration} weeks`
                  : "No information"}
              </Typography>
            </Box>
            <Box>
              <Typography variant="body2">Total Exercises</Typography>
              <Typography variant="h6">
                {currentSelectedExercises.length
                  ? currentSelectedExercises.length
                  : "No information"}
              </Typography>
            </Box>
          </Box>
        </Box>
        <Stack
          spacing={2}
          sx={{
            mt: 3,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {localPhases
            ? localPhases.map((phase, phaseIndex) => (
                <Paper
                  key={phaseIndex}
                  sx={{
                    width: "100%",
                    p: 3,
                    mb: 3,
                    backgroundColor: "rgba(255, 255, 255, 0.03)",
                    border: `1px solid rgba(255, 255, 255, 0.1)`,
                    borderRadius: "16px",
                    boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.2)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <Box
                    sx={{
                      width: "100%",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        flexWrap: "wrap",
                        alignItems: "center",
                        gap: 1,
                        justifyContent: "space-between",
                        width: "100%",
                        mb: 1,
                      }}
                    >
                      <Typography
                        variant="h6"
                        sx={{
                          color: theme.palette.primary.main,
                          fontWeight: 700,
                        }}
                      >
                        Phase {phaseIndex + 1} -{" "}
                        {phase.name || `Phase ${phaseIndex + 1}`}
                      </Typography>
                      <Box sx={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
                        <Typography
                          variant="body2"
                          sx={{
                            color: theme.palette.primary.main,
                          }}
                        >
                          Duration: 
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            color: theme.palette.text.secondary,
                            ml: 0.5,
                          }}
                        >
                          {`${phase?.durationWeeks} weeks` || phase?.duration || "No information"}
                        </Typography>
                      </Box>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        flexWrap: "wrap",
                        alignItems: "center",
                        gap: 1.5,
                        justifyContent: "space-between",
                        width: "100%",
                        position: "relative",
                        minHeight: "24px",
                        mb: 2,
                      }}
                    >
                      <Box sx={{ flex: "1 1 200px", minWidth: 0 }}>
                        {phase.description && (
                          <Typography
                            variant="body2"
                            sx={{
                              color: theme.palette.text.secondary,
                            }}
                          >
                            {phase.description}
                          </Typography>
                        )}
                      </Box>
                      <Box sx={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
                        <Typography
                          variant="body2"
                          sx={{
                            color: theme.palette.primary.main,
                          }}
                        >
                          Total exercises:
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            color: theme.palette.text.secondary,
                            ml: 0.5,
                          }}
                        >
                          {phase?.exercises?.length || "0"}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                  <Stack
                    spacing={2}
                    sx={{
                      mt: 2,
                      width: "100%",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    {phase.exercises.length > 0 ? (
                      phase.exercises.map((exercise, idx) => (
                        <ExerciseSet
                          key={idx}
                          exercise={exercise}
                          sets={exercise.sets}
                          onSetsChange={(newSets) => handlePhaseExerciseSetsChange(phaseIndex, exercise.id, newSets)}
                          onRemove={() => handleRemovePhaseExercise(phaseIndex, exercise.id)}
                        />
                      ))
                    ) : (
                      <Typography
                        variant="body2"
                        sx={{
                          color: theme.palette.text.disabled,
                          fontStyle: "italic",
                        }}
                      >
                        No exercises added to this phase.
                      </Typography>
                    )}
                  </Stack>
                </Paper>
              ))
            : localExercises.map((exercise, index) => (
                <ExerciseSet
                  key={index}
                  exercise={exercise}
                  sets={exercise.sets}
                  onSetsChange={(newSets) => handleExerciseSetsChange(exercise.id, newSets)}
                  onRemove={() => handleRemoveExercise(exercise.id)}
                />
              ))}
          <Paper
            elevation={2}
            sx={{
              width: "95%",
              backgroundColor: "rgba(255, 255, 255, 0.06)",
              boxShadow:
                "4px 4px 10px rgba(0, 0, 0, .1), -4px -4px 10px rgba(0, 0, 0, .1)",
              borderRadius: "8px",
              "&:hover": {
                transform: "translateY(-2px)",
                boxShadow: "0 20px 35px 0 rgba(0,0,0,0.07)",
              },
            }}
          >
            <Button
              variant="outlined"
              onClick={() =>
                navigate("/Exercises", {
                  state: {
                    newTraining: training,
                    selectedExercises: currentSelectedExercises,
                  },
                })
              }
              sx={{
                borderStyle: "dashed",
                alignSelf: "flex-start",
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                WebkitBackdropFilter: "blur(5px)",
                backdropFilter: "blur(5px)",
                p: 3,
              }}
            >
              <AddIcon
                sx={{
                  color: theme.palette.primary.main,
                  width: "2rem",
                  height: "2rem",
                }}
              />
              <Typography
                variant="body2"
                sx={{
                  color: theme.palette.primary.main,
                  fontWeight: 700,
                  fontSize: "1.2rem",
                }}
              >
                Add Exercises
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: theme.palette.primary.main, fontSize: "0.9rem" }}
              >
                Include more exercises to your training plan
              </Typography>
            </Button>
          </Paper>
          <Button
            onClick={handleCreateTrainingPlan}
            variant="contained"
            sx={{
              width: "85%",
              "&:hover": {
                scale: "1.02",
              },
            }}
          >
            Create Training Plan
          </Button>
        </Stack>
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

export default Sets;
