import { useEffect, useMemo, useState, useRef } from "react";
import { ExerciseCard } from "./components/ExerciseCard.jsx";
import { Exercise } from "./components/Exercise.jsx";
import { useNavigate, useLocation } from "react-router-dom";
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
  Snackbar,
  Alert,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import createAppTheme from "./theme.js";

const normalizeText = (text) =>
  text
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const stemWord = (word) => {
  if (!word || word.length <= 3) return word;
  let stem = word;
  if (stem.endsWith("ies")) stem = stem.slice(0, -3) + "y";
  else if (stem.endsWith("ing") && stem.length > 5) stem = stem.slice(0, -3);
  else if (stem.endsWith("ed") && stem.length > 4) stem = stem.slice(0, -2);
  else if (stem.endsWith("ly") && stem.length > 4) stem = stem.slice(0, -2);
  else if (stem.endsWith("ness") && stem.length > 5) stem = stem.slice(0, -4);
  else if (stem.endsWith("ment") && stem.length > 5) stem = stem.slice(0, -4);
  else if (stem.endsWith("es") && stem.length > 4) stem = stem.slice(0, -2);
  else if (
    stem.endsWith("s") &&
    !stem.endsWith("ss") &&
    !stem.endsWith("us") &&
    !stem.endsWith("is") &&
    stem.length > 3
  )
    stem = stem.slice(0, -1);
  return stem;
};

const getStems = (text) =>
  normalizeText(text).split(" ").filter(Boolean).map(stemWord);

const levenshteinDistance = (a, b) => {
  const matrix = Array.from({ length: a.length + 1 }, (_, i) =>
    Array(b.length + 1).fill(0),
  );
  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost,
      );
    }
  }
  return matrix[a.length][b.length];
};

const similarWord = (query, word) => {
  if (query === word) return true;
  if (query.length <= 3 || word.length <= 3)
    return levenshteinDistance(query, word) <= 1;
  return word.includes(query);
};

const SORT_OPTIONS = [
  { value: "name", label: "name" },
  { value: "targetBodyPart", label: "body part" },
  { value: "equipment", label: "equipment" },
];

const EXERCISE_TYPES = ["cardio", "strength", "flexibility", "balance"];
const TARGET_BODY_PARTS = [
  "chest",
  "back",
  "legs",
  "arms",
  "shoulders",
  "core",
  "glutes",
  "full body",
];

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState("");
  const [exerciseTypes, setExerciseTypes] = useState([]);
  const [targetBodyParts, setTargetBodyParts] = useState([]);
  const location = useLocation();
  const [selectedExercises, setSelectedExercises] = useState(
    location.state?.selectedExercises ?? [],
  );
  const navigate = useNavigate();
  const [pag, setPag] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("name");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState(null);
  const newTraining = location.state?.newTraining;
  const [allExercises, setAllExercises] = useState(initialExercises);
  const [configurationError, setConfigurationError] = useState("");
  const pageSize = 6;
  const n = selectedExercises.length;

  const theme = createAppTheme();

  const handleUseExercise = (exercise) => {
    setSelectedExercises((prev) =>
      prev.some((item) => item.id === exercise.id) ? prev : [...prev, exercise],
    );
  };

  const handleUseExercisePhase = (exercise, phase) => {
    setSelectedExercises((prev) =>
      prev.some((item) => item.id === exercise.id && item.phase === phase)
        ? prev
        : [...prev, { ...exercise, phase }],
    );
  };

  const handleRemoveExercise = (exerciseId) => {
    setSelectedExercises((prev) =>
      prev.filter((item) => item.id !== exerciseId),
    );
  };

  const parseDurationToMinutes = (value) => {
    const str = String(value).toLowerCase();
    const match = str.match(/(\d+(?:\.\d+)?)/);
    if (!match) return 0;
    const num = Number(match[0]);
    if (str.includes("week")) return num * 7 * 24 * 60;
    if (str.includes("day")) return num * 24 * 60;
    if (str.includes("hour")) return num * 60;
    return num;
  };

  const parseExercisesToNumber = (value) => {
    const str = String(value).toLowerCase();
    const matches = [...str.matchAll(/(\d+(?:\.\d+)?)/g)];
    if (matches.length === 0) return { min: 0, max: 0 };
    const x = Number(matches[0][1]);
    const y = matches[1] ? Number(matches[1][1]) : x;
    return { min: x, max: y };
  };

  const toggle = (value) =>
    setExerciseTypes((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );

  const toggleBodyPart = (value) =>
    setTargetBodyParts((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedTerm(searchTerm), 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    setSelectedExercises((prev) => {
      let cleaned = prev.map((e) => {
        const fresh = initialExercises.find((ex) => ex.id === (e.id || e.exerciseId));
        return fresh ? { ...fresh, phase: e.phase, sets: e.sets } : e;
      });

      if (newTraining?.progressive && Array.isArray(newTraining?.phases)) {
        cleaned = cleaned.filter(
          (e) => typeof e.phase === "number" && e.phase >= 0 && e.phase < newTraining.phases.length
        );
      } else {
        cleaned = cleaned.map(({ phase, ...rest }) => rest);
      }
      return cleaned;
    });
  }, [newTraining]);

  useEffect(() => {
    setPag(1);
  }, [debouncedTerm, sortBy]);

  const searchIndex = useMemo(
    () =>
      allExercises.map((exercise) => {
        const values = Object.values(exercise)
          .filter((v) => typeof v === "string" || typeof v === "number")
          .join(" ");
        const normalizedText = normalizeText(values);
        return {
          ...exercise,
          _normalizedText: normalizedText,
          _stems: getStems(normalizedText),
        };
      }),
    [allExercises],
  );

  const searchStems = useMemo(() => getStems(debouncedTerm), [debouncedTerm]);

  const [sortOrder, setSortOrder] = useState("desc");

  const filteredExercises = useMemo(() => {
    let result = searchIndex;

    if (searchStems.length !== 0) {
      result = result.filter((exercise) =>
        searchStems.every((termStem) => {
          if (termStem.length <= 3) {
            return exercise._normalizedText
              .split(" ")
              .some(
                (word) =>
                  word.startsWith(termStem) || similarWord(termStem, word),
              );
          }
          return (
            exercise._stems.some(
              (s) =>
                s === termStem ||
                s.includes(termStem) ||
                similarWord(termStem, s),
            ) || exercise._normalizedText.includes(termStem)
          );
        }),
      );
    }

    if (exerciseTypes.length > 0) {
      result = result.filter((exercise) =>
        exerciseTypes.includes(exercise.exerciseType),
      );
    }

    if (targetBodyParts.length > 0) {
      result = result.filter((exercise) =>
        targetBodyParts.includes(exercise.targetBodyPart),
      );
    }

    return result;
  }, [searchIndex, searchStems, exerciseTypes, targetBodyParts]);

  const sortedExercises = useMemo(() => {
    const result = [...filteredExercises];
    const dir = sortOrder === "asc" ? 1 : -1;

    if (sortBy === "name") {
      result.sort((a, b) => dir * a.name.localeCompare(b.name));
    } else if (sortBy === "targetBodyPart") {
      result.sort(
        (a, b) => dir * a.targetBodyPart.localeCompare(b.targetBodyPart),
      );
    } else if (sortBy === "equipment") {
      result.sort((a, b) => dir * a.equipment.localeCompare(b.equipment));
    }
    return result;
  }, [filteredExercises, sortBy, sortOrder]);

  const hasActiveFilters =
    exerciseTypes.length > 0 ||
    targetBodyParts.length > 0 ||
    sortBy !== "name" ||
    sortOrder !== "desc";

  const clearFilters = () => {
    setExerciseTypes([]);
    setTargetBodyParts([]);
    setSortBy("name");
    setSortOrder("desc");
  };

  const displayedExercises = sortedExercises.slice(0, pag * pageSize);

  const stackRef = useRef(null);

  useEffect(() => {
    if (stackRef.current) {
      stackRef.current.scrollTop = stackRef.current.scrollHeight;
    }
  }, [selectedExercises]);

  const handleFinish = () => {
    // Validação: verificar se há exercícios selecionados
    if (selectedExercises.length === 0) {
      setConfigurationError("Please add at least one exercise to continue.");
      return;
    }

    if (newTraining?.progressive && Array.isArray(newTraining?.phases)) {
      const emptyPhases = [];
      newTraining.phases.forEach((phase, index) => {
        const hasExercise = selectedExercises.some((e) => e.phase === index);
        if (!hasExercise) {
          emptyPhases.push(phase.name || `Phase ${index + 1}`);
        }
      });

      if (emptyPhases.length > 0) {
        if (emptyPhases.length === 1) {
          setConfigurationError(`Please add at least one exercise to "${emptyPhases[0]}" phase.`);
        } else {
          setConfigurationError(`Please add at least one exercise to the following phases: ${emptyPhases.join(", ")}.`);
        }
        return;
      }
    }

    // Limpar erro anterior
    setConfigurationError("");

    const completeTraining = {
      ...newTraining,
      id: newTraining?.id || (Math.max(...trainings.map((t) => t.id), 0) + 1),
      date: newTraining?.date || new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      exercises: selectedExercises.map((e) => ({ exerciseId: e.id })),
    };
    if (newTraining?.id) {
      const idx = trainings.findIndex((t) => t.id === newTraining.id);
      if (idx !== -1) {
        trainings[idx] = completeTraining;
      } else {
        trainings.push(completeTraining);
      }
    } else {
      trainings.push(completeTraining);
    }
    navigate("/Sets", { state: { training: completeTraining , exercises: selectedExercises } });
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
              onClick={() => navigate("/CreateNew", { state: { newTraining, selectedExercises } })}
              sx={{ cursor: "pointer" }}
            >
              Create new training plan
            </Link>
            <Typography color="text.primary" sx={{ cursor: "pointer" }}>
              {" "}
              Add Exercises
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
                Add exercises to your training plan
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: theme.palette.text.secondary, mt: 0.5 }}
              >
                Choose from existing exercises or create new ones for your
                training routine.
              </Typography>
            </Box>
          </Stack>

          {/* Search & Filter Bar */}
          <Stack
            direction={{ xs: "column", lg: "row" }}
            spacing={4}
            alignItems={{ xs: "stretch", lg: "flex-start" }}
            sx={{ width: "100%" }}
          >
            <Stack spacing={2} sx={{ flex: 1, width: "100%" }}>
              <Card sx={{ backgroundColor: "#202020", p: 2 }}>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{ mb: 3 }}
                >
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      variant="h5"
                      fontWeight={600}
                      sx={{
                        color: theme.palette.text.primary,
                        letterSpacing: "-1px",
                      }}
                    >
                      Exercise Library
                    </Typography>
                  </Box>
                  <Button
                    sx={{
                      background: theme.palette.gradients.primary,
                      "&:hover": {
                        scale: "1.02",
                        boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
                      },
                    }}
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() =>
                      navigate("/CreateNewExercise", {
                        state: { newTraining, selectedExercises },
                      })
                    }
                  >
                    Create New Exercise
                  </Button>
                </Stack>
                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                  sx={{ mb: 2 }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      width: "stretch",
                      backgroundColor: theme.palette.background.paper,
                      "&:after": {
                        content: '""',
                        position: "absolute",
                        borderRadius: "30px",
                        top: "-1px",
                        left: "-1px",
                        bottom: "-1px",
                        right: "-1px",
                        zIndex: 1,
                        background: (theme) =>
                          `linear-gradient(
      45deg,
      ${theme.palette.primary.main},
      ${theme.palette.primary.main},
      ${theme.palette.primary.main},
      ${theme.palette.primary.main}
    )`,
                      },
                      "&:before": {
                        content: '""',
                        position: "absolute",
                        borderRadius: "30px",
                        top: 0,
                        left: 0,
                        bottom: 0,
                        right: 0,
                        zIndex: 1,
                        filter: "blur(7px)",
                        background: (theme) =>
                          `linear-gradient(
      45deg,
      ${theme.palette.info.main},
      ${theme.palette.primary.main},
      ${theme.palette.primary.main},
      ${theme.palette.primary.main}
    )`,
                      },
                    }}
                  >
                    <TextField
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search exercises..."
                      variant="outlined"
                      fullWidth
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: "30px",
                          zIndex: 2,
                        },
                      }}
                      slotProps={{
                        input: {
                          startAdornment: (
                            <InputAdornment position="start">
                              <SearchIcon
                                sx={{ color: theme.palette.text.secondary }}
                              />
                            </InputAdornment>
                          ),
                        },
                      }}
                    />
                  </Box>
                  <Button
                    variant="outlined"
                    onClick={() => setShowFilters(!showFilters)}
                    startIcon={<FilterListIcon />}
                    sx={{
                      width: "170px",
                      borderRadius: "30px",
                      textTransform: "none",
                      borderColor: theme.palette.grey[500],
                      color: theme.palette.text.primary,
                      fontWeight: 500,
                      backgroundColor: "rgba(255, 255, 255, 0.1)",
                      px: 3,
                      height: "56px",
                      "&:hover": {
                        borderColor: "#cbd5e1",
                        bgcolor: "#f8f9fa60",
                        scale: 1.02,
                        color: "white",
                      },
                    }}
                  >
                    {showFilters ? "Hide filters" : "Show filters"}
                  </Button>
                </Stack>

                {showFilters && (
                  <>
                    <Divider
                      sx={{
                        my: 1,
                        backgroundColor: "rgba(255, 255, 255, 0.1)",
                      }}
                    />

                    <Box
                      sx={{ display: "flex", flexDirection: "column", gap: 2 }}
                    >
                      {hasActiveFilters && (
                        <Button
                          size="small"
                          onClick={clearFilters}
                          sx={{
                            textTransform: "none",
                            color: theme.palette.text.secondary,
                            fontSize: "0.8rem",
                          }}
                        >
                          Clear all filters
                        </Button>
                      )}
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: { xs: "column", sm: "row" },
                        gap: { xs: 3, sm: 4 },
                        flexWrap: "wrap",
                        mt: 1,
                        width: "100%",
                      }}
                    >
                      {/* Exercise Type */}
                      <Box>
                        <Typography
                          variant="subtitle2"
                          sx={{
                            color: theme.palette.text.secondary,
                            mb: 1,
                            fontSize: "0.75rem",
                            textTransform: "uppercase",
                            letterSpacing: "0.05em",
                          }}
                        >
                          Exercise type
                        </Typography>
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "row",
                            flexWrap: "wrap",
                            gap: 1,
                          }}
                        >
                          {EXERCISE_TYPES.map((opt) => (
                            <Chip
                              key={opt}
                              label={opt}
                              onClick={() => toggle(opt)}
                              variant={
                                exerciseTypes.includes(opt)
                                  ? "filled"
                                  : "outlined"
                              }
                              sx={{
                                borderRadius: "8px",
                                fontWeight: 500,
                                bgcolor: exerciseTypes.includes(opt)
                                  ? "#f8f9fa"
                                  : "transparent",
                                color: exerciseTypes.includes(opt)
                                  ? "#181d1a"
                                  : theme.palette.text.secondary,
                                borderColor: exerciseTypes.includes(opt)
                                  ? "#181d1a"
                                  : "#e2e8f0",
                                "&:hover": {
                                  bgcolor: exerciseTypes.includes(opt)
                                    ? "#f8f9fa"
                                    : "#181d1a",
                                },
                              }}
                            />
                          ))}
                        </Box>
                      </Box>
                      {/* Target Body Part */}
                      <Box>
                        <Typography
                          variant="subtitle2"
                          sx={{
                            color: theme.palette.text.secondary,
                            mb: 1,
                            fontSize: "0.75rem",
                            textTransform: "uppercase",
                            letterSpacing: "0.05em",
                            display: "flex",
                            flexWrap: "wrap",
                            flexDirection: "row",
                          }}
                        >
                          Target body part
                        </Typography>
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "row",
                            flexWrap: "wrap",
                            gap: 1,
                          }}
                        >
                          {TARGET_BODY_PARTS.map((opt) => (
                            <Chip
                              key={opt}
                              label={opt}
                              onClick={() => toggleBodyPart(opt)}
                              variant={
                                targetBodyParts.includes(opt)
                                  ? "filled"
                                  : "outlined"
                              }
                              sx={{
                                borderRadius: "8px",
                                fontWeight: 500,
                                bgcolor: targetBodyParts.includes(opt)
                                  ? "#f8f9fa"
                                  : "transparent",
                                color: targetBodyParts.includes(opt)
                                  ? "#181d1a"
                                  : theme.palette.text.secondary,
                                borderColor: targetBodyParts.includes(opt)
                                  ? "#181d1a"
                                  : "#e2e8f0",
                                "&:hover": {
                                  bgcolor: targetBodyParts.includes(opt)
                                    ? "#f8f9fa"
                                    : "#181d1a",
                                },
                              }}
                            />
                          ))}
                        </Box>
                      </Box>
                    </Box>
                  </>
                )}

                {/* Main Body - Grid e Seletor */}
                {/* Grid de Cartões */}
                <Box sx={{ flex: 1, width: "100%", mt: 3 }}>
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: {
                        xs: "1fr",
                        md: "repeat(1, 1fr)",
                        xl: "repeat(3, 1fr)",
                      },
                      gap: 2,
                    }}
                  >
                    {displayedExercises.length > 0 ? (
                      displayedExercises.map((exercises) => (
                        <ExerciseCard
                          key={exercises?.id}
                          exercises={exercises}
                          newTraining={newTraining}
                          onUseExercise={
                            newTraining?.phases
                              ? handleUseExercisePhase
                              : handleUseExercise
                          }
                          onView={(e) => {
                            setSelectedExercise(e);
                            setModalOpen(true);
                          }}
                        />
                      ))
                    ) : (
                      <Typography
                        variant="body1"
                        sx={{ color: theme.palette.text.secondary }}
                      >
                        {debouncedTerm && filteredExercises.length === 0
                          ? `No exercises found for "${searchTerm}".`
                          : hasActiveFilters
                            ? "No exercises match the selected filters."
                            : "No exercises found."}
                      </Typography>
                    )}
                  </Box>

                  {/* Botão Load More */}
                  {pag * pageSize < filteredExercises.length && (
                    <Box sx={{ mt: 4, textAlign: "center" }}>
                      <Button
                        onClick={() => setPag((p) => p + 1)}
                        variant="text"
                        sx={{
                          color: theme.palette.text.secondary,
                          fontWeight: 600,
                          textTransform: "none",
                          "&:hover": {
                            bgcolor: "transparent",
                            color: theme.palette.text.primary,
                          },
                        }}
                      >
                        Load more exercises
                      </Button>
                    </Box>
                  )}
                </Box>
              </Card>
            </Stack>
            {/* Painel Seletor Lateral */}
            <Card
              sx={{
                width: { xs: "100%", sm: "100%", md: "100%", lg: "350px" },
                height: "fit-content",
                maxHeight: "84vh",
                display: "flex",
                flexDirection: "column",
                position: "sticky",
                top: 20,
                transition: "all 0.15s ease",
                overflow: "visible",
                zIndex: 100,
                p: 0,

                "&:before": {
                  content: '""',
                  position: "absolute",
                  borderRadius: "16px",
                  top: 0,
                  left: 0,
                  bottom: 0,
                  right: 0,
                  zIndex: -2,
                  filter: "blur(10px)",
                  background: (theme) =>
                    `linear-gradient(
          45deg,
          ${theme.palette.primary.light},
          ${theme.palette.primary.main},
          ${theme.palette.primary.dark},
          ${theme.palette.primary.light}
        )`,
                },

                "&:after": {
                  content: '""',
                  position: "absolute",
                  borderRadius: "16px",
                  top: "-1px",
                  left: "-1px",
                  bottom: "-1px",
                  right: "-1px",
                  zIndex: -1,
                  background: (theme) =>
                    `linear-gradient(
          45deg,
          ${theme.palette.primary.light},
          ${theme.palette.primary.main},
          ${theme.palette.primary.dark},
          ${theme.palette.primary.light}
        )`,
                },
              }}
            >
              {selectedExercises.length === 0 && !newTraining?.progressive ? (
                // Estado vazio - sem fases
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-start",
                    alignItems: "center",
                    textAlign: "center",
                    borderRadius: "16px",
                    py: 4,
                    backgroundColor: theme.palette.background.paper,
                  }}
                >
                  <AddCircleIcon
                    sx={{
                      width: 60,
                      height: 60,
                      color: theme.palette.text.primary,
                    }}
                  />
                  <Typography
                    variant="h6"
                    sx={{
                      fontSize: 18,
                      fontWeight: 700,
                      color: theme.palette.text.primary,
                    }}
                  >
                    Select Exercises
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: theme.palette.text.secondary, mt: 1, px: 2 }}
                  >
                    Add exercises from the library to build your training plan.
                  </Typography>
                </Box>
              ) : (
                <Box
                  sx={{
                    borderRadius: "16px",
                    pt: 3,
                    backgroundColor: theme.palette.background.paper,
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden",
                  }}
                >
                  <Box sx={{ pl: 2, pb: 2, borderBottom: "1px solid #e2e8f0" }}>
                    <Typography
                      variant="h6"
                      sx={{
                        fontSize: 18,
                        fontWeight: 700,
                        color: theme.palette.text.primary,
                      }}
                    >
                      Selected Exercises
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: theme.palette.text.secondary }}
                    >
                      {n === 1 ? `${n} exercise added` : `${n} exercises added`}
                    </Typography>
                  </Box>

                  <Stack
                    spacing={2}
                    ref={stackRef}
                    sx={{ flex: 1, overflowY: "auto", minHeight: "0", p: 2 }}
                  >
                    {/* Fases (só quando progressive) */}
                    {newTraining?.progressive && (
                      <Box
                        sx={{
                          mb: 2,
                          display: "flex",
                          flexDirection: "column",
                          gap: 2,
                        }}
                      >
                        {newTraining?.phases?.map((phase, index) => {
                          const phaseExercises = selectedExercises.filter(
                            (e) => e.phase === index,
                          );
                          return (
                            <Box
                              key={index}
                              sx={{
                                backgroundColor: "rgba(255,255,255,0.06)",
                                p: 2,
                                borderRadius: "12px",
                              }}
                            >
                              <Typography
                                variant="subtitle1"
                                sx={{
                                  fontWeight: 600,
                                  color: theme.palette.primary.lighter,
                                  mb: 1,
                                }}
                              >
                                Phase {index + 1} -{" "}
                                {phase.name || `Phase ${index + 1}`}
                              </Typography>

                              {phaseExercises.length === 0 ? (
                                <Typography
                                  variant="body2"
                                  sx={{
                                    color: theme.palette.text.secondary,
                                    fontSize: "0.8rem",
                                  }}
                                >
                                  No exercises added yet.
                                </Typography>
                              ) : (
                                <Stack spacing={1}>
                                  {phaseExercises.map((exercise) => (
                                    <Box
                                      key={exercise.id}
                                      sx={{
                                        backgroundColor: "#ffffffde",
                                        p: 1.5,
                                        borderRadius: "10px",
                                      }}
                                    >
                                      <Box
                                        sx={{
                                          display: "flex",
                                          justifyContent: "space-between",
                                          alignItems: "center",
                                        }}
                                      >
                                        <Typography
                                          sx={{
                                            fontWeight: 700,
                                            fontSize: "0.9rem",
                                            color: theme.palette.primary.main,
                                          }}
                                        >
                                          {exercise.name}
                                        </Typography>
                                        <IconButton
                                          size="small"
                                          onClick={() =>
                                            handleRemoveExercise(exercise.id)
                                          }
                                          sx={{
                                            color: theme.palette.primary.main,
                                            "&:hover": {
                                              color: "#f44336",
                                              bgcolor: "rgba(244,67,54,0.08)",
                                            },
                                          }}
                                        >
                                          <DeleteOutlineIcon fontSize="small" />
                                        </IconButton>
                                      </Box>
                                      <Typography
                                        sx={{
                                          color: theme.palette.text.disabled,
                                          fontSize: "0.8rem",
                                        }}
                                      >
                                        {exercise?.exerciseType} •{" "}
                                        {exercise?.targetBodyPart}
                                      </Typography>
                                    </Box>
                                  ))}
                                </Stack>
                              )}
                            </Box>
                          );
                        })}
                      </Box>
                    )}
                    {/* Exercícios para planos não progressivos */}
                    {!newTraining?.progressive &&
                      selectedExercises.map((exercise) => (
                        <Box
                          key={exercise.id}
                          sx={{
                            backgroundColor: "#ffffffde",
                            p: 2,
                            borderRadius: "12px",
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "flex-start",
                              gap: 1,
                            }}
                          >
                            <Typography
                              sx={{
                                fontWeight: 700,
                                fontSize: "1rem",
                                color: theme.palette.primary.main,
                              }}
                            >
                              {exercise.name}
                            </Typography>
                            <IconButton
                              size="small"
                              onClick={() => handleRemoveExercise(exercise.id)}
                              sx={{
                                color: theme.palette.primary.main,
                                "&:hover": {
                                  color: "#f44336",
                                  bgcolor: "rgba(244,67,54,0.08)",
                                },
                              }}
                            >
                              <DeleteOutlineIcon fontSize="small" />
                            </IconButton>
                          </Box>
                          <Typography
                            sx={{
                              color: theme.palette.text.disabled,
                              fontSize: "0.9rem",
                            }}
                          >
                            {exercise?.exerciseType} •{" "}
                            {exercise?.targetBodyPart}
                          </Typography>
                        </Box>
                      ))}
                  </Stack>

                  <Box
                    sx={{
                      borderTop: "1px solid #e2e8f0",
                      p: 2,
                      pb: 3,
                      display: "flex",
                      justifyContent: "center",
                    }}
                  >
                    <Button
                      fullWidth
                      variant="contained"
                      onClick={handleFinish}
                      sx={{
                        background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
                        color: "white",
                        borderRadius: "8px",
                        fontSize: "0.9rem",
                        fontWeight: 600,
                        zIndex: 3,
                        textTransform: "none",
                        "&:hover": {
                          background: theme.palette.accentHover,
                          scale: 1.02,
                        },
                        transition: "all 0.15s ease",
                      }}
                    >
                      Go to Configuration
                    </Button>
                  </Box>
                </Box>
              )}
            </Card>
          </Stack>
        </Stack>
        <Exercise
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          exercise={selectedExercise}
          onUseExercise={handleUseExercise}
          newTraining={newTraining}
          selectedExercises={selectedExercises}
        />
      </Box>
      <Snackbar
        open={Boolean(configurationError)}
        autoHideDuration={4000}
        onClose={() => setConfigurationError("")}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setConfigurationError("")}
          severity="error"
          sx={{ width: "100%" }}
        >
          {configurationError}
        </Alert>
      </Snackbar>
    </ThemeProvider>
  );
}

export default App;
