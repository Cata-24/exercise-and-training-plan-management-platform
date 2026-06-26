import React, { useState, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import trainings, { exercises as initialExercises } from "./constants.js";
import {
  Box,
  Typography,
  Button,
  Stack,
  Paper,
  ThemeProvider,
  Breadcrumbs,
  Link,
  IconButton,
  TextField,
} from "@mui/material";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import EditIcon from "@mui/icons-material/Edit";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import createAppTheme from "./theme.js";

const OverviewSetRow = ({ set, index, onUpdate, onRemove, canRemove }) => {
  const theme = createAppTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [repsMin, setRepsMin] = useState(set.repsMin);
  const [repsMax, setRepsMax] = useState(set.repsMax);
  const [weight, setWeight] = useState(set.weight);
  const [restTime, setRestTime] = useState(set.restTime);

  const handleSave = () => {
    const trimmedMin = String(repsMin || "").trim();
    const trimmedMax = String(repsMax || "").trim();
    if (!trimmedMin && !trimmedMax) {
      alert("At least one Reps value (Min or Max) is mandatory.");
      return;
    }
    if (trimmedMin && trimmedMax) {
      const minNum = Number(trimmedMin);
      const maxNum = Number(trimmedMax);
      if (!isNaN(minNum) && !isNaN(maxNum) && minNum > maxNum) {
        alert("Minimum reps must be less than or equal to maximum reps.");
        return;
      }
    }
    const finalRestTime =
      String(restTime || "").trim() === ""
        ? "90"
        : String(restTime || "").trim();
    onUpdate({
      repsMin: trimmedMin,
      repsMax: trimmedMax,
      weight,
      restTime: finalRestTime,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setRepsMin(set.repsMin);
    setRepsMax(set.repsMax);
    setWeight(set.weight);
    setRestTime(set.restTime);
    setIsEditing(false);
  };

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        py: 1,
        px: { xs: 1, md: 2 },
        gap: { xs: 0.5, md: 1.5 },
        background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
        boxShadow:
          "4px 4px 10px rgba(0, 0, 0, .1), -4px -4px 10px rgba(0, 0, 0, .1)",
        borderRadius: 2,
        color: "white",
      }}
    >
      <Typography
        variant="body2"
        sx={{
          fontWeight: 600,
          fontSize: { xs: "0.7rem", md: "0.8rem" },
          flex: 2,
        }}
      >
        Set {index + 1}
      </Typography>

      {isEditing ? (
        <>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 0.5, md: 1 },
              flex: 3,
              justifyContent: "flex-start",
              flexWrap: "nowrap",
            }}
          >
            <TextField
              value={repsMin}
              onChange={(e) => setRepsMin(e.target.value)}
              size="small"
              sx={{
                width: { xs: 32, md: 45 },
                "& .MuiOutlinedInput-root": {
                  backgroundColor: "white",
                  color: "black",
                  height: 32,
                  borderRadius: "6px",
                },
                "& input": {
                  textAlign: "center",
                  padding: "4px 0",
                  fontSize: { xs: "0.8rem", md: "0.9rem" },
                },
              }}
            />
            <Typography
              variant="body2"
              sx={{ fontWeight: 600, fontSize: { xs: "0.7rem", md: "0.8rem" } }}
            >
              -
            </Typography>
            <TextField
              value={repsMax}
              onChange={(e) => setRepsMax(e.target.value)}
              size="small"
              sx={{
                width: { xs: 32, md: 45 },
                "& .MuiOutlinedInput-root": {
                  backgroundColor: "white",
                  color: "black",
                  height: 32,
                  borderRadius: "6px",
                },
                "& input": {
                  textAlign: "center",
                  padding: "4px 0",
                  fontSize: { xs: "0.8rem", md: "0.9rem" },
                },
              }}
            />
            <Typography
              variant="body2"
              sx={{
                display: { xs: "none", md: "block" },
                fontWeight: 600,
                fontSize: { xs: "0.7rem", md: "0.8rem" },
              }}
            >
              reps
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 0.5, md: 1 },
              flex: 2,
              justifyContent: "flex-start",
            }}
          >
            <TextField
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              size="small"
              sx={{
                width: { xs: 32, md: 50 },
                "& .MuiOutlinedInput-root": {
                  backgroundColor: "white",
                  color: "black",
                  height: 32,
                  borderRadius: "6px",
                },
                "& input": {
                  textAlign: "center",
                  padding: "4px 0",
                  fontSize: { xs: "0.8rem", md: "0.9rem" },
                },
              }}
            />
            <Typography
              variant="body2"
              sx={{
                display: { xs: "none", md: "block" },
                fontWeight: 600,
                fontSize: { xs: "0.7rem", md: "0.8rem" },
              }}
            >
              kg
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 0.5, md: 1 },
              flex: 2,
              justifyContent: "flex-start",
            }}
          >
            <TextField
              value={restTime}
              onChange={(e) => setRestTime(e.target.value)}
              size="small"
              sx={{
                width: { xs: 32, md: 50 },
                "& .MuiOutlinedInput-root": {
                  backgroundColor: "white",
                  color: "black",
                  height: 32,
                  borderRadius: "6px",
                },
                "& input": {
                  textAlign: "center",
                  padding: "4px 0",
                  fontSize: { xs: "0.8rem", md: "0.9rem" },
                },
              }}
            />
            <Typography
              variant="body2"
              sx={{
                display: { xs: "none", md: "block" },
                fontWeight: 600,
                fontSize: { xs: "0.7rem", md: "0.8rem" },
              }}
            >
              sec
            </Typography>
          </Box>

          <Box
            sx={{
              width: { xs: 65, md: 80 },
              display: "flex",
              justifyContent: "flex-end",
              gap: 0.5,
              flexShrink: 0,
            }}
          >
            <IconButton
              size="small"
              onClick={handleSave}
              sx={{ color: "#4caf50", "&:hover": { scale: 1.1 } }}
            >
              <CheckIcon fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              onClick={handleCancel}
              sx={{ color: "#f44336", "&:hover": { scale: 1.1 } }}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        </>
      ) : (
        <>
          <Typography
            variant="body2"
            sx={{
              fontWeight: 600,
              fontSize: { xs: "0.75rem", md: "0.85rem" },
              flex: 3,
              ml: 0.5,
            }}
          >
            <>
              {set.repsMin && set.repsMax
                ? set.repsMin === set.repsMax
                  ? set.repsMin
                  : `${set.repsMin} - ${set.repsMax}`
                : set.repsMin || set.repsMax}
              <Box
                component="span"
                sx={{ display: { xs: "none", md: "inline" }, ml: 0.5 }}
              >
                reps
              </Box>
            </>
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontWeight: 600,
              fontSize: { xs: "0.75rem", md: "0.85rem" },
              flex: 2,
              ml: { xs: 0.5, md: 1 },
            }}
          >
            {set.weight ? (
              <>
                {set.weight}
                <Box
                  component="span"
                  sx={{ display: { xs: "none", md: "inline" }, ml: 0.5 }}
                >
                  kg
                </Box>
                <Box
                  component="span"
                  sx={{ display: { xs: "inline", md: "none" }, ml: 0.5 }}
                >
                  kg
                </Box>
              </>
            ) : (
              `——`
            )}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontWeight: 600,
              fontSize: { xs: "0.75rem", md: "0.85rem" },
              flex: 2,
              ml: 0.5,
            }}
          >
            {set.restTime ? (
              <>
                {set.restTime}
                <Box
                  component="span"
                  sx={{ display: { xs: "none", md: "inline" }, ml: 0.5 }}
                >
                  sec
                </Box>
                <Box
                  component="span"
                  sx={{ display: { xs: "inline", md: "none" }, ml: 0.5 }}
                >
                  s
                </Box>
              </>
            ) : (
              " ——"
            )}
          </Typography>

          <Box
            sx={{
              width: { xs: 65, md: 80 },
              display: "flex",
              justifyContent: "flex-end",
              gap: 0.5,
              flexShrink: 0,
            }}
          >
            <IconButton
              size="small"
              onClick={() => setIsEditing(true)}
              sx={{
                color: "white",
                transition: "all 0.2s",
                "&:hover": { color: theme.palette.grey[400], scale: 1.1 },
              }}
            >
              <EditIcon fontSize="small" />
            </IconButton>
            {canRemove && (
              <IconButton
                size="small"
                onClick={onRemove}
                sx={{
                  color: "white",
                  transition: "all 0.2s",
                  "&:hover": { color: "#f44336", scale: 1.1 },
                }}
              >
                <DeleteOutlineIcon fontSize="small" />
              </IconButton>
            )}
          </Box>
        </>
      )}
    </Box>
  );
};

const OverviewExerciseSetCard = ({ exercise, onSetsChange, onRemove }) => {
  const theme = createAppTheme();

  const handleUpdateSet = (index, updatedSet) => {
    const newSets = exercise.sets.map((s, i) => (i === index ? updatedSet : s));
    onSetsChange(newSets);
  };

  const handleRemoveSet = (index) => {
    if (exercise.sets.length === 1) return;
    const newSets = exercise.sets.filter((_, i) => i !== index);
    onSetsChange(newSets);
  };

  return (
    <Paper
      elevation={2}
      sx={{
        width: "95%",
        backgroundColor: "#ffffffe5",
        py: 2.5,
        borderRadius: "8px",
        "&:hover": { transform: "translateY(-2px)" },
        transition: "all 0.3s",
      }}
    >
      <Stack spacing={1}>
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            width: "100%",
            px: 2,
          }}
        >
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 700,
              fontSize: "1.1rem",
              color: theme.palette.primary.main,
            }}
          >
            {exercise?.name}
          </Typography>
          <IconButton
            size="small"
            onClick={onRemove}
            sx={{
              color: theme.palette.primary.main,
              transition: "all 0.2s",
              "&:hover": { color: "#f44336", scale: 1.1 },
            }}
          >
            <DeleteOutlineIcon fontSize="small" />
          </IconButton>
        </Box>

        {/* Type + Target + Total Sets */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: { xs: 1, md: 2 },
            alignItems: { xs: "flex-start", md: "center" },
            justifyContent: "space-between",
            borderBottom: `1px solid ${theme.palette.grey[600]}`,
            pb: { xs: 2, md: 3 },
            pt: 1,
            px: { xs: 2, md: 0 },
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              gap: 0.5,
              alignItems: "center",
              pl: { xs: 0, md: 2 },
            }}
          >
            <Typography
              variant="body2"
              sx={{ color: theme.palette.grey[600], fontSize: "0.80rem" }}
            >
              Type:
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: theme.palette.common.black, fontSize: "0.80rem" }}
            >
              {exercise?.exerciseType || "No information"}
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              gap: 0.5,
              alignItems: "center",
            }}
          >
            <Typography
              variant="body2"
              sx={{ color: theme.palette.grey[600], fontSize: "0.80rem" }}
            >
              Target Body Part:
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: theme.palette.common.black, fontSize: "0.80rem" }}
            >
              {exercise?.targetBodyPart || "No information"}
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              gap: 0.5,
              alignItems: "center",
              pr: { xs: 0, md: 2 },
            }}
          >
            <Typography
              variant="body2"
              sx={{ color: theme.palette.grey[600], fontSize: "0.80rem" }}
            >
              Total Sets:
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: theme.palette.common.black, fontSize: "0.80rem" }}
            >
              {exercise.sets?.length || 0}{" "}
              {exercise.sets?.length === 1 ? "set" : "sets"}
            </Typography>
          </Box>
        </Box>

        {/* Series */}
        <Stack spacing={1} sx={{ mt: 2, width: "90%", alignSelf: "center" }}>
          <Typography
            variant="subtitle2"
            sx={{ fontWeight: 700, color: theme.palette.primary.main }}
          >
            Series Configuration
          </Typography>

          {/* Header row */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              px: { xs: 1, md: 2 },
              gap: { xs: 0.5, md: 1.5 },
              alignItems: "center",
              width: "100%",
            }}
          >
            <Typography
              variant="body2"
              sx={{
                color: theme.palette.grey[600],
                fontSize: "0.80rem",
                flex: 2,
              }}
            >
              Set
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: theme.palette.grey[600],
                fontSize: "0.80rem",
                flex: 3,
                textAlign: "flex-start",
              }}
            >
              <Box
                component="span"
                sx={{ display: { xs: "inline", md: "none" } }}
              >
                Reps
              </Box>
              <Box
                component="span"
                sx={{ display: { xs: "none", md: "inline" } }}
              >
                Reps Range*
              </Box>
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: theme.palette.grey[600],
                fontSize: "0.80rem",
                flex: 2,
                textAlign: "flex-start",
              }}
            >
              <Box
                component="span"
                sx={{ display: { xs: "inline", md: "none" } }}
              >
                Weight
              </Box>
              <Box
                component="span"
                sx={{ display: { xs: "none", md: "inline" } }}
              >
                Weight
              </Box>
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: theme.palette.grey[600],
                fontSize: "0.80rem",
                flex: 2,
                textAlign: "flex-start",
              }}
            >
              <Box
                component="span"
                sx={{ display: { xs: "inline", md: "none" } }}
              >
                Rest
              </Box>
              <Box
                component="span"
                sx={{ display: { xs: "none", md: "inline" } }}
              >
                Rest Time
              </Box>
            </Typography>
            <Box sx={{ width: { xs: 65, md: 80 }, flexShrink: 0 }} />
          </Box>

          {/* Sets */}
          {exercise.sets?.map((set, index) => (
            <OverviewSetRow
              key={index}
              set={set}
              index={index}
              onUpdate={(updatedSet) => handleUpdateSet(index, updatedSet)}
              onRemove={() => handleRemoveSet(index)}
              canRemove={exercise.sets.length > 1}
            />
          ))}
        </Stack>
      </Stack>
    </Paper>
  );
};

// Main SetsOverview Component
function SetsOverview() {
  const theme = createAppTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const initialTraining = location.state?.training;

  // Local state to keep updated training plan details
  const [training, setTraining] = useState(initialTraining);

  // Sync back state modifications to global trainings list
  const persistChanges = (updatedTraining) => {
    setTraining(updatedTraining);
    const idx = trainings.findIndex((t) => t.id === updatedTraining.id);
    if (idx !== -1) {
      trainings[idx] = updatedTraining;
    }
  };

  const getSelectedExercisesFromTraining = () => {
    let list = [];
    if (training?.progressive && training?.phases) {
      training.phases.forEach((phase, phaseIndex) => {
        if (phase.exercises) {
          phase.exercises.forEach((ex) => {
            const fresh = initialExercises.find(
              (freshEx) => freshEx.id === ex.exerciseId,
            );
            if (fresh) {
              list.push({
                ...fresh,
                phase: phaseIndex,
                sets: ex.sets || [],
              });
            }
          });
        }
      });
    } else if (training?.exercises) {
      training.exercises.forEach((ex) => {
        const fresh = initialExercises.find(
          (freshEx) => freshEx.id === ex.exerciseId,
        );
        if (fresh) {
          list.push({
            ...fresh,
            sets: ex.sets || [],
          });
        }
      });
    }
    return list;
  };

  const isProgressive =
    training?.progressive ||
    !!(training?.phases && training?.phases.length > 0);
  const duration = training?.duration;

  // Helper to count total exercises
  const totalExercisesCount = useMemo(() => {
    if (isProgressive && training?.phases) {
      return training.phases.reduce(
        (acc, phase) => acc + (phase.exercises?.length || 0),
        0,
      );
    }
    return training?.exercises?.length || 0;
  }, [training, isProgressive]);

  // Phase exercises sets change handler
  const handlePhaseExerciseSetsChange = (phaseIndex, exerciseId, newSets) => {
    const updatedPhases = training.phases.map((phase, pIdx) => {
      if (pIdx !== phaseIndex) return phase;
      return {
        ...phase,
        exercises: phase.exercises.map((ex) =>
          ex.exerciseId === exerciseId ? { ...ex, sets: newSets } : ex,
        ),
      };
    });

    persistChanges({
      ...training,
      phases: updatedPhases,
    });
  };

  // Phase exercise delete handler
  const handleRemovePhaseExercise = (phaseIndex, exerciseId) => {
    const updatedPhases = training.phases.map((phase, pIdx) => {
      if (pIdx !== phaseIndex) return phase;
      return {
        ...phase,
        exercises: phase.exercises.filter((ex) => ex.exerciseId !== exerciseId),
      };
    });

    persistChanges({
      ...training,
      phases: updatedPhases,
    });
  };

  // Standard plan exercise sets change handler
  const handleExerciseSetsChange = (exerciseId, newSets) => {
    const updatedExercises = training.exercises.map((ex) =>
      ex.exerciseId === exerciseId ? { ...ex, sets: newSets } : ex,
    );

    persistChanges({
      ...training,
      exercises: updatedExercises,
    });
  };

  // Standard plan exercise delete handler
  const handleRemoveExercise = (exerciseId) => {
    const updatedExercises = training.exercises.filter(
      (ex) => ex.exerciseId !== exerciseId,
    );

    persistChanges({
      ...training,
      exercises: updatedExercises,
    });
  };

  // Resolve visual phase elements mapping
  const phasesWithExercises = useMemo(() => {
    if (!isProgressive || !training?.phases) return null;
    return training.phases.map((phase) => {
      const mappedExercises = (phase.exercises || [])
        .map((e) => {
          const fresh = initialExercises.find((ex) => ex.id === e.exerciseId);
          return fresh ? { ...fresh, sets: e.sets || [] } : null;
        })
        .filter(Boolean);

      return {
        ...phase,
        mappedExercises,
      };
    });
  }, [training, isProgressive]);

  // Resolve standard exercises mapping
  const mappedExercises = useMemo(() => {
    if (isProgressive) return [];
    return (training?.exercises || [])
      .map((e) => {
        const fresh = initialExercises.find((ex) => ex.id === e.exerciseId);
        return fresh ? { ...fresh, sets: e.sets || [] } : null;
      })
      .filter(Boolean);
  }, [training, isProgressive]);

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
              onClick={() =>
                navigate("/CreateNew", {
                  state: {
                    newTraining: training,
                    selectedExercises: getSelectedExercisesFromTraining(),
                  },
                })
              }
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
                    selectedExercises: getSelectedExercisesFromTraining(),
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
          <Typography sx={{ fontSize: "1.25rem", fontWeight: 700 }}>
            Training Plan Overview
          </Typography>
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
                {duration ? `${duration} weeks` : "No information"}
              </Typography>
            </Box>
            <Box>
              <Typography variant="body2">Total Exercises</Typography>
              <Typography variant="h6">
                {totalExercisesCount ? totalExercisesCount : "No information"}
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
          {isProgressive && phasesWithExercises ? (
            phasesWithExercises.map((phase, phaseIndex) => (
              <Paper
                key={phaseIndex}
                sx={{
                  width: "100%",
                  p: 3,
                  mb: 3,
                  backgroundColor: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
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
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{ color: theme.palette.primary.main }}
                      >
                        Duration:
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: theme.palette.text.secondary, ml: 0.5 }}
                      >
                        {`${phase?.durationWeeks} weeks` ||
                          phase?.duration ||
                          "No information"}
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
                          sx={{ color: theme.palette.text.secondary }}
                        >
                          {phase.description}
                        </Typography>
                      )}
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{ color: theme.palette.primary.main }}
                      >
                        Total exercises:
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: theme.palette.text.secondary, ml: 0.5 }}
                      >
                        {phase?.mappedExercises?.length || 0}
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
                  {phase.mappedExercises && phase.mappedExercises.length > 0 ? (
                    phase.mappedExercises.map((exercise, idx) => (
                      <OverviewExerciseSetCard
                        key={idx}
                        exercise={exercise}
                        onSetsChange={(newSets) =>
                          handlePhaseExerciseSetsChange(
                            phaseIndex,
                            exercise.id,
                            newSets,
                          )
                        }
                        onRemove={() =>
                          handleRemovePhaseExercise(phaseIndex, exercise.id)
                        }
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
                      No exercises in this phase.
                    </Typography>
                  )}
                </Stack>
              </Paper>
            ))
          ) : mappedExercises.length > 0 ? (
            mappedExercises.map((exercise, index) => (
              <OverviewExerciseSetCard
                key={index}
                exercise={exercise}
                onSetsChange={(newSets) =>
                  handleExerciseSetsChange(exercise.id, newSets)
                }
                onRemove={() => handleRemoveExercise(exercise.id)}
              />
            ))
          ) : (
            <Typography
              variant="body2"
              sx={{ color: theme.palette.text.disabled, fontStyle: "italic" }}
            >
              No exercises added to this plan.
            </Typography>
          )}

          <Button
            onClick={() => navigate("/App")}
            variant="contained"
            sx={{
              width: "85%",
              mt: 4,
              "&:hover": {
                scale: "1.02",
              },
            }}
          >
            Confirm & Go to Homepage
          </Button>
        </Stack>
      </Box>
    </ThemeProvider>
  );
}

export default SetsOverview;
