import { useEffect, useMemo, useState, useRef } from "react";
import { TrainingCard } from "./components/TrainingCard";
import { TrainingCardSelector } from "./components/TrainingCardSelector.jsx";
import { TrainingPlan } from "./components/TrainingPlan.jsx";
import { useNavigate } from "react-router-dom";
import trainings from "./constants";
import { exercises } from "./constants.js";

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
  Divider,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import AddCircleIcon from "@mui/icons-material/AddCircle";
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
  return word.includes(query) || query.includes(word);
};

const parseExercisesToNumber = (value) => {
  const str = String(value).toLowerCase();
  const matches = [...str.matchAll(/(\d+(?:\.\d+)?)/g)];
  if (matches.length === 0) return { min: 0, max: 0 };
  const x = Number(matches[0][1]);
  const y = matches[1] ? Number(matches[1][1]) : x;
  return { min: x, max: y };
};

const getTrainingExercisesRange = (t) => {
  if (t?.phases && t.phases.length > 0) {
    const counts = t.phases.map((p) => p.exercises?.length ?? 0);
    const min = Math.min(...counts);
    const max = Math.max(...counts);
    return { min, max };
  } else if (Array.isArray(t?.exercises)) {
    const count = t.exercises.length;
    return { min: count, max: count };
  } else if (typeof t?.exercises === "string" || typeof t?.exercises === "number") {
    return parseExercisesToNumber(t.exercises);
  }
  return { min: 0, max: 0 };
};

const SORT_OPTIONS = [
  { value: "dateOfCreation", label: "date of creation" },
  { value: "duration", label: "duration" },
  { value: "numberOfExercises", label: "number of exercises" },
];

const EXERCISE_TYPES = ["cardio", "strength", "flexibility", "balance"];

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState("");
  const [exerciseTypes, setExerciseTypes] = useState([]);
  const [trainingsSelected, setTrainingsSelected] = useState([]);
  const navigate = useNavigate();
  const [pag, setPag] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("dateOfCreation");
  const [dateFocused, setDateFocused] = useState(false);
  const [date1Focused, setDate1Focused] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTraining, setSelectedTraining] = useState(null);
  const pageSize = 6;
  const n = trainingsSelected.length;

  const theme = createAppTheme();

  const handleUseTraining = (training) => {
    setTrainingsSelected((prev) =>
      prev.some((item) => item.id === training.id) ? prev : [...prev, training],
    );
  };

  const handleRemoveTraining = (trainingId) => {
    setTrainingsSelected((prev) =>
      prev.filter((item) => item.id !== trainingId),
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



  const toggle = (value) =>
    setExerciseTypes((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedTerm(searchTerm), 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    setPag(1);
  }, [debouncedTerm, sortBy]);

  const searchIndex = trainings.map((training) => {
    const values = Object.values(training)
      .filter((v) => typeof v === "string" || typeof v === "number")
      .join(" ");
    const normalizedText = normalizeText(values);
    return {
      ...training,
      _normalizedText: normalizedText,
      _stems: getStems(normalizedText),
    };
  });

  const searchStems = useMemo(() => getStems(debouncedTerm), [debouncedTerm]);

  const [sortOrder, setSortOrder] = useState("desc");
  const [dateRange, setDateRange] = useState({ min: "", max: "" });
  const [durationRange, setDurationRange] = useState({ min: "", max: "" });
  const [exercisesRange, setExercisesRange] = useState({ min: "", max: "" });

  const filteredTrainings = useMemo(() => {
    let result = searchIndex;

    if (searchStems.length !== 0) {
      result = result.filter((training) =>
        searchStems.every((termStem) => {
          if (termStem.length <= 3) {
            return training._normalizedText
              .split(" ")
              .some(
                (word) =>
                  word.startsWith(termStem) || similarWord(termStem, word),
              );
          }
          return (
            training._stems.some(
              (s) =>
                s === termStem || s.includes(termStem) || similarWord(termStem, s),
            ) || training._normalizedText.includes(termStem)
          );
        }),
      );
    }

    if (exerciseTypes.length > 0) {
      if (exerciseTypes.includes("all types")) {
        result = result.filter(
          (t) => Array.isArray(t.exercisesType) && t.exercisesType.length >= 4,
        );
      } else {
        result = result.filter(
          (t) =>
            Array.isArray(t.exercisesType) &&
            t.exercisesType.some((type) => exerciseTypes.includes(type)),
        );
      }
    }

    if (dateRange.min || dateRange.max) {
      result = result.filter((t) => {
        if (!t.date) return false;
        const d = new Date(t.date);
        if (dateRange.min && d < new Date(dateRange.min)) return false;
        if (dateRange.max && d > new Date(dateRange.max)) return false;
        return true;
      });
    }

    if (durationRange.min || durationRange.max) {
      result = result.filter((t) => {
        if (!t.duration) return false;
        const mins = parseDurationToMinutes(t.duration);
        const minWeeks = durationRange.min
          ? durationRange.min * 7 * 24 * 60
          : 0;
        const maxWeeks = durationRange.max
          ? durationRange.max * 7 * 24 * 60
          : Infinity;
        return mins >= minWeeks && mins <= maxWeeks;
      });
    }

    if (exercisesRange.min || exercisesRange.max) {
      result = result.filter((t) => {
        const { min, max } = getTrainingExercisesRange(t);
        const avg = (min + max) / 2;
        if (exercisesRange.min && avg < Number(exercisesRange.min))
          return false;
        if (exercisesRange.max && avg > Number(exercisesRange.max))
          return false;
        return true;
      });
    }

    return result;
  }, [
    searchIndex,
    searchStems,
    exerciseTypes,
    dateRange,
    durationRange,
    exercisesRange,
  ]);

  const sortedTrainings = useMemo(() => {
    const result = [...filteredTrainings];
    const dir = sortOrder === "asc" ? 1 : -1;

    if (sortBy === "dateOfCreation") {
      result.sort((a, b) => dir * (new Date(a.date) - new Date(b.date)));
    } else if (sortBy === "duration") {
      result.sort(
        (a, b) =>
          dir *
            (parseDurationToMinutes(a.duration) -
              parseDurationToMinutes(b.duration)) || (a.id ?? 0) - (b.id ?? 0),
      );
    } else if (sortBy === "numberOfExercises") {
      result.sort((a, b) => {
        const { min: minA, max: maxA } = getTrainingExercisesRange(a);
        const { min: minB, max: maxB } = getTrainingExercisesRange(b);
        return dir * (maxA + minA - (maxB + minB)) || (a.id ?? 0) - (b.id ?? 0);
      });
    }
    return result;
  }, [filteredTrainings, sortBy, sortOrder]);

  const hasActiveFilters =
    exerciseTypes.length > 0 ||
    sortBy !== "dateOfCreation" ||
    sortOrder !== "desc" ||
    dateRange.min ||
    dateRange.max ||
    durationRange.min ||
    durationRange.max ||
    exercisesRange.min ||
    exercisesRange.max;

  const clearFilters = () => {
    setExerciseTypes([]);
    setSortBy("dateOfCreation");
    setSortOrder("desc");
    setDateRange({ min: "", max: "" });
    setDurationRange({ min: "", max: "" });
    setExercisesRange({ min: "", max: "" });
  };

  const displayedTrainings = sortedTrainings.slice(0, pag * pageSize);

  const stackRef = useRef(null);

  useEffect(() => {
    if (stackRef.current) {
      stackRef.current.scrollTop = stackRef.current.scrollHeight;
    }
  }, [trainingsSelected]);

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
        <Stack spacing={2.5}>
          {/* Header Section */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            alignItems={{ xs: "flex-start", sm: "center" }}
            spacing={{ xs: 2, sm: 0 }}
            sx={{ width: "100%", justifyContent: "space-between" }}
          >
            <Box>
              <Typography
                variant="h4"
                fontWeight={700}
                sx={{
                  color: theme.palette.text.primary,
                  letterSpacing: "-1px",
                }}
              >
                Training Plans
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: theme.palette.text.secondary, mt: 0.5 }}
              >
                Manage your existing plans or create new ones
              </Typography>
            </Box>
            <Button
              sx={{
                background: theme.palette.gradients.primary,
                width: { xs: "100%", sm: "auto" },
                "&:hover": {
                  scale: "1.02",
                  boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
                },
              }}
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => navigate("/CreateNew")}
            >
              Create New Training
            </Button>
          </Stack>

          {/* Search & Filter Bar */}
          <Card sx={{ backgroundColor: "#202020", p: 2 }}>
            <Stack direction="column" spacing={2} sx={{ width: "100%" }}>
              <Stack
                direction="row"
                spacing={2}
                alignItems="center"
                sx={{ width: "100%" }}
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
                    placeholder="Search trainings..."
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
                    sx={{ my: 1, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                  />
                  <Box>
                    <Box
                      sx={{ display: "flex", flexDirection: "column", gap: 2 }}
                    >
                      {/* Exercise Type */}
                      <Box sx={{ position: "relative" }}>
                        {hasActiveFilters && (
                          <Button
                            size="small"
                            onClick={clearFilters}
                            sx={{
                              position: "absolute",
                              top: 0,
                              right: 0,
                              textTransform: "none",
                              color: theme.palette.text.secondary,
                              fontSize: "0.8em",
                              py: 0,
                              "&:hover": {
                                backgroundColor: "transparent",
                                color: theme.palette.text.primary,
                              },
                            }}
                          >
                            Clear all filters
                          </Button>
                        )}
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: { xs: "column", sm: "row" },
                            justifyContent: "flex-start",
                            alignItems: { xs: "flex-start", sm: "center" },
                            mb: 0.5,
                            gap: { xs: 3, sm: 6 },
                            flexWrap: "wrap",
                            width: "100%",
                          }}
                        >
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
                          {/* Sort by */}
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
                              Sort by
                            </Typography>
                            <Box
                              sx={{
                                display: "flex",
                                flexDirection: "row",
                                flexWrap: "wrap",
                                gap: 1,
                                alignItems: "center",
                              }}
                            >
                              {SORT_OPTIONS.map(({ value, label }) => (
                                <Chip
                                  key={value}
                                  label={label}
                                  onClick={() => setSortBy(value)}
                                  variant={
                                    sortBy === value ? "filled" : "outlined"
                                  }
                                  sx={{
                                    borderRadius: "8px",
                                    fontWeight: 500,
                                    bgcolor:
                                      sortBy === value
                                        ? "#f8f9fa"
                                        : "transparent",
                                    color:
                                      sortBy === value
                                        ? "#181d1a"
                                        : theme.palette.text.secondary,
                                    borderColor:
                                      sortBy === value ? "#181d1a" : "#e2e8f0",
                                    "&:hover": {
                                      bgcolor:
                                        sortBy === value
                                          ? "#f8f9fa"
                                          : "#181d1a",
                                    },
                                  }}
                                />
                              ))}
                              {/* Botão asc/desc */}
                              <Chip
                                label={
                                  sortOrder === "asc"
                                    ? "↑ Ascending"
                                    : "↓ Descending"
                                }
                                onClick={() =>
                                  setSortOrder((o) =>
                                    o === "asc" ? "desc" : "asc",
                                  )
                                }
                                variant="outlined"
                                sx={{
                                  borderRadius: "8px",
                                  fontWeight: 500,
                                  bgcolor: "transparent",
                                  color: theme.palette.text.secondary,
                                  borderColor: "#e2e8f0",
                                  "&:hover": { bgcolor: "#181d1a" },
                                }}
                              />
                            </Box>
                          </Box>
                        </Box>
                      </Box>
                      {/* Ranges */}
                      <Box
                        sx={{
                          display: "grid",
                          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr 1fr" },
                          gap: 3,
                        }}
                      >
                        {/* Date range */}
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
                            Date range
                          </Typography>
                          <Stack spacing={1}>
                            <TextField
                              type="date"
                              size="small"
                              label="From"
                              InputLabelProps={{ shrink: true }}
                              value={dateRange.min}
                              onChange={(e) =>
                                setDateRange((r) => ({
                                  ...r,
                                  min: e.target.value,
                                }))
                              }
                              onFocus={() => setDateFocused(true)}
                              onBlur={() => setDateFocused(false)}
                              sx={{
                                "& .MuiOutlinedInput-root": {
                                  borderRadius: "8px",
                                  backgroundColor: "rgba(255,255,255,0.05)",
                                },
                                "& input::-webkit-datetime-edit": {
                                  display:
                                    dateFocused || dateRange.min
                                      ? "block"
                                      : "none",
                                },
                                "& input::-webkit-calendar-picker-indicator": {
                                  marginLeft: "auto",
                                },
                              }}
                            />
                            <TextField
                              type="date"
                              size="small"
                              label="To"
                              InputLabelProps={{ shrink: true }}
                              value={dateRange.max}
                              onChange={(e) =>
                                setDateRange((r) => ({
                                  ...r,
                                  max: e.target.value,
                                }))
                              }
                              onFocus={() => setDate1Focused(true)}
                              onBlur={() => setDate1Focused(false)}
                              sx={{
                                "& .MuiOutlinedInput-root": {
                                  borderRadius: "8px",
                                  backgroundColor: "rgba(255,255,255,0.05)",
                                },
                                "& input::-webkit-datetime-edit": {
                                  display:
                                    date1Focused || dateRange.max
                                      ? "block"
                                      : "none",
                                },
                                "& input::-webkit-calendar-picker-indicator": {
                                  marginLeft: "auto",
                                },
                              }}
                            />
                          </Stack>
                        </Box>

                        {/* Duration range */}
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
                            Duration (weeks)
                          </Typography>
                          <Stack spacing={1}>
                            <TextField
                              type="number"
                              size="small"
                              label="Min"
                              value={durationRange.min}
                              onChange={(e) =>
                                setDurationRange((r) => ({
                                  ...r,
                                  min: e.target.value,
                                }))
                              }
                              inputProps={{ min: 0 }}
                              sx={{
                                "& .MuiOutlinedInput-root": {
                                  borderRadius: "8px",
                                  backgroundColor: "rgba(255,255,255,0.05)",
                                },
                              }}
                            />
                            <TextField
                              type="number"
                              size="small"
                              label="Max"
                              value={durationRange.max}
                              onChange={(e) =>
                                setDurationRange((r) => ({
                                  ...r,
                                  max: e.target.value,
                                }))
                              }
                              inputProps={{ min: 0 }}
                              sx={{
                                "& .MuiOutlinedInput-root": {
                                  borderRadius: "8px",
                                  backgroundColor: "rgba(255,255,255,0.05)",
                                },
                              }}
                            />
                          </Stack>
                        </Box>

                        {/* Exercises range */}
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
                            Number of exercises
                          </Typography>
                          <Stack spacing={1}>
                            <TextField
                              type="number"
                              size="small"
                              label="Min"
                              value={exercisesRange.min}
                              onChange={(e) =>
                                setExercisesRange((r) => ({
                                  ...r,
                                  min: e.target.value,
                                }))
                              }
                              inputProps={{ min: 0 }}
                              sx={{
                                "& .MuiOutlinedInput-root": {
                                  borderRadius: "8px",
                                  backgroundColor: "rgba(255,255,255,0.05)",
                                },
                              }}
                            />
                            <TextField
                              type="number"
                              size="small"
                              label="Max"
                              value={exercisesRange.max}
                              onChange={(e) =>
                                setExercisesRange((r) => ({
                                  ...r,
                                  max: e.target.value,
                                }))
                              }
                              inputProps={{ min: 0 }}
                              sx={{
                                "& .MuiOutlinedInput-root": {
                                  borderRadius: "8px",
                                  backgroundColor: "rgba(255,255,255,0.05)",
                                },
                              }}
                            />
                          </Stack>
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                </>
              )}
            </Stack>
          </Card>

          {/* Main Body - Grid e Seletor */}
          <Stack
            direction={{ xs: "column", lg: "row" }}
            spacing={4}
            alignItems={{ xs: "stretch", lg: "flex-start" }}
          >
            {/* Grid de Cartões */}
            <Box sx={{ flex: 1, width: "100%" }}>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    md: "repeat(2, 1fr)",
                    xl: "repeat(3, 1fr)",
                  },
                  gap: 3,
                }}
              >
                {displayedTrainings.length > 0 ? (
                  displayedTrainings.map((training) => (
                    <TrainingCard
                      key={training?.id}
                      training={training}
                      onUseTraining={handleUseTraining}
                      onView={(t) => {
                        const freshTraining = trainings.find((tr) => tr.id === t.id) || t;
                        setSelectedTraining(freshTraining);
                        setModalOpen(true);
                      }}
                    />
                  ))
                ) : (
                  <Typography
                    variant="body1"
                    sx={{ color: theme.palette.text.secondary }}
                  >
                    {debouncedTerm && filteredTrainings.length === 0
                      ? `No training plans found for "${searchTerm}".`
                      : hasActiveFilters
                        ? "No training plans match the selected filters."
                        : "No training plans found."}
                  </Typography>
                )}
              </Box>

              {/* Botão Load More */}
              {pag * pageSize < filteredTrainings.length && (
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
                    Load more training plans
                  </Button>
                </Box>
              )}
            </Box>

            {/* Painel Seletor Lateral */}
            <Card
              sx={{
                width: { xs: "100%", lg: "350px" },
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
              {trainingsSelected.length === 0 ? (
                // State Vazio Moderno
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-start",
                    alignItems: "center",
                    textAlign: "center",
                    borderRadius: "16px",
                    py: 4,
                    height: "fit-content",
                    minHeight: "auto",
                    backgroundColor: theme.palette.background.paper,
                  }}
                >
                  <Box
                    sx={{
                      width: 53,
                      height: 53,
                      mb: 2,
                      borderRadius: "50%",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      position: "relative",
                      "&:after": {
                        content: '""',
                        position: "absolute",
                        borderRadius: "50%",
                        top: "-1px",
                        left: "-1px",
                        bottom: "-1px",
                        right: "-1px",
                        zIndex: 101,
                        background: (theme) =>
                          `linear-gradient(
      45deg,
      ${theme.palette.primary.main},
      ${theme.palette.primary.dark},
      ${theme.palette.primary.main},
      ${theme.palette.primary.dark}
    )`,
                      },
                      "&:before": {
                        content: '""',
                        position: "absolute",
                        borderRadius: "50%",
                        top: 0,
                        left: 0,
                        bottom: 0,
                        right: 0,
                        zIndex: 102,
                        filter: "blur(15px)",
                        background: (theme) =>
                          `linear-gradient(
      45deg,
      ${theme.palette.primary.main},
      ${theme.palette.primary.dark},
      ${theme.palette.primary.main},
      ${theme.palette.primary.dark}
    )`,
                      },
                    }}
                  >
                    <AddCircleIcon
                      sx={{
                        width: 60,
                        height: 60,
                        borderRadius: "50%",
                        zIndex: 150,
                        color: theme.palette.text.primary,
                      }}
                    />
                  </Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontSize: 18,
                      fontWeight: 700,
                      color: theme.palette.text.primary,
                    }}
                  >
                    Select Trainings
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: theme.palette.text.secondary, mt: 1, px: 2 }}
                  >
                    Select the trainings for your plan and configure their
                    frequency.
                  </Typography>
                </Box>
              ) : (
                // Lista de Selecionados
                <>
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
                    <Box
                      sx={{
                        pl: 2,
                        pb: 2,
                        borderBottom: "1px solid #e2e8f0",
                        backgroundColor: theme.palette.background.paper,
                      }}
                    >
                      <Typography
                        variant="h6"
                        sx={{
                          fontSize: 18,
                          fontWeight: 700,
                          color: theme.palette.text.primary,
                        }}
                      >
                        Selected Trainings
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: theme.palette.text.secondary }}
                      >
                        {n === 1
                          ? `${n} training added`
                          : `${n} trainings added`}
                      </Typography>
                    </Box>

                    <Stack
                      spacing={2}
                      ref={stackRef}
                      sx={{
                        flex: 1,
                        overflowY: "auto",
                        minHeight: "0",
                        p: 2,
                      }}
                    >
                      {trainingsSelected.map((training) => (
                        <TrainingCardSelector
                          key={training.id}
                          training={training}
                          onRemove={() => handleRemoveTraining(training.id)}
                        />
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
                        onClick={() => {
                          if (trainingsSelected.length > 0) {
                            navigate("/Final", { state: { trainingsSelected } });
                          }
                        }}
                        sx={{
                          background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
                          color: "white",
                          borderRadius: "8px",
                          fontSize: "0.9rem",
                          fontWeight: 600,
                          zIndex: 3,
                          textTransform: "none",
                          boxShadow:
                            "0 4px 6px rgba(50,50,93,.11), 0 1px 3px rgba(0,0,0,.08)",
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
                </>
              )}
            </Card>
          </Stack>
        </Stack>
        <TrainingPlan
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          training={trainings.find((t) => t.id === selectedTraining?.id) || selectedTraining}
          onUseTraining={handleUseTraining}
          exercises={exercises}
        />
      </Box>
    </ThemeProvider>
  );
}

export default App;
