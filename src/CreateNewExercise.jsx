import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import TrainingPlanSelector from "./components/TrainingPlanSelector.jsx";
import { exercises } from "./constants.js";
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
  FormHelperText,
} from "@mui/material";
import createAppTheme from "./theme.js";

import useScrollTrigger from "@mui/material/useScrollTrigger";
import RadioGroup from "@mui/material/RadioGroup";
import Radio from "@mui/material/Radio";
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

function CreateNewExercise() {
  const navigate = useNavigate();
  const location = useLocation();
  const newTraining = location.state?.newTraining;
  const selectedExercises = location.state?.selectedExercises;

  const [validated, setValidated] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    targetBodyPart: "",
    equipment: "",
    description: "",
  });

  const handleChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    let hasError = false;
    setValidated(true);

    if (!formData.name || formData.name.trim() === "") hasError = true;
    if (!formData.exerciseType) hasError = true;
    if (!formData.bodyPartTarget) hasError = true;
    if (hasError) return;

    const newExercise = {
      id: Math.max(...exercises.map((e) => e.id), 0) + 1,
      name: formData.name,
      exerciseType: formData.exerciseType,
      targetBodyPart: formData.bodyPartTarget,
      equipment: formData.equipment,
      description: formData.description,
    };

    exercises.push(newExercise);

    const updatedSelectedExercises = [...(selectedExercises || [])];
    if (newTraining?.progressive) {
      updatedSelectedExercises.push({ ...newExercise, phase: 0 });
    } else {
      updatedSelectedExercises.push(newExercise);
    }

    navigate("/Exercises", { state: { newTraining, selectedExercises: updatedSelectedExercises } });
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
              justifyContent: "space-between",
              alignItems: "center",
              py: 2,
              px: 4,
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
                sx={{ letterSpacing: "-1px" }}
              >
                Create a new Exercise
              </Typography>
              <Typography variant="body2">
                Add a new exercise to your library and use it in your training
                plans.
              </Typography>
            </Box>
            <Button
              variant="outlined"
              onClick={() => navigate("/Exercises", { state: { newTraining, selectedExercises } })}
              sx={{ color: "white", borderColor: "white" }}
            >
              Cancel
            </Button>
          </Box>
        </HideOnScroll>

        {/*Paper */}
        <Box sx={{ pt: 14, pb: 8, px: 2 }}>
          {" "}
          {/* Espaçamento superior para não ficar por baixo do header fixo */}
          <Paper
            elevation={0}
            sx={{
              p: 4,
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
                  label="Exercise Name"
                  placeholder="Enter exercise name"
                  fullWidth
                  required
                  value={formData.name}
                  onChange={handleChange("name")}
                  error={validated && !formData.name}
                  helperText={
                    validated && !formData.name
                      ? "Please give a name to your exercise."
                      : ""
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

                {/* Exercise type */}
                <TextField
                  select
                  label="Exercise Type"
                  fullWidth
                  required
                  value={formData.exerciseType}
                  onChange={handleChange("exerciseType")}
                  error={validated && !formData.exerciseType}
                  helperText={
                    validated && !formData.exerciseType
                      ? "Please select an exercise type."
                      : ""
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
                    <em style={{ opacity: 0.6, fontStyle: "normal" }}>Clear</em>
                  </MenuItem>
                  <MenuItem value="cardiovascular">cardiovascular</MenuItem>
                  <MenuItem value="strength">strength</MenuItem>
                  <MenuItem value="flexibility">flexibility</MenuItem>
                  <MenuItem value="balance">balance</MenuItem>
                </TextField>
                {/* Target body part */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    width: "100%",
                    flexDirection: "column",
                  }}
                >
                  <Typography sx={{ color: theme.palette.grey[500], mb: 2 }}>
                    Target Body Part*
                  </Typography>
                  <RadioGroup
                    required
                    name="bodyPartTarget"
                    value={formData.bodyPartTarget}
                    onChange={handleChange("bodyPartTarget")}
                    sx={{ width: "100%" }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        gap: 2,
                        mb: 1,
                        flexWrap: "wrap",
                        width: "100%",
                        justifyContent: "center",
                      }}
                    >
                      <FormControlLabel
                        value="chest"
                        sx={{
                          border: "1px solid",
                          borderColor: theme.palette.grey[500],
                          borderRadius: "8px",
                          px: 1,
                          width: "195px",
                          justifyContent: "flex-start",
                          margin: 0,
                        }}
                        control={<Radio />}
                        label="Chest"
                      />
                      <FormControlLabel
                        value="back"
                        sx={{
                          border: "1px solid",
                          borderColor: theme.palette.grey[500],
                          borderRadius: "8px",
                          px: 1,
                          width: "195px",
                          justifyContent: "flex-start",
                          margin: 0,
                        }}
                        control={<Radio />}
                        label="Back"
                      />
                      <FormControlLabel
                        value="shoulders"
                        sx={{
                          border: "1px solid",
                          borderColor: theme.palette.grey[500],
                          borderRadius: "8px",
                          px: 1,
                          width: "195px",
                          justifyContent: "flex-start",
                          margin: 0,
                        }}
                        control={<Radio />}
                        label="Shoulders"
                      />
                      <FormControlLabel
                        value="arms"
                        sx={{
                          border: "1px solid",
                          borderColor: theme.palette.grey[500],
                          borderRadius: "8px",
                          px: 1,
                          width: "195px",
                          justifyContent: "flex-start",
                          margin: 0,
                        }}
                        control={<Radio />}
                        label="Arms"
                      />
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        gap: 2,
                        flexWrap: "wrap",
                        width: "100%",
                        justifyContent: "center",
                      }}
                    >
                      <FormControlLabel
                        value="core"
                        sx={{
                          border: "1px solid",
                          borderColor: theme.palette.grey[500],
                          borderRadius: "8px",
                          px: 1,
                          width: "195px",
                          justifyContent: "flex-start",
                          margin: 0,
                        }}
                        control={<Radio />}
                        label="Core"
                      />
                      <FormControlLabel
                        value="legs"
                        sx={{
                          border: "1px solid",
                          borderColor: theme.palette.grey[500],
                          borderRadius: "8px",
                          px: 1,
                          width: "195px",
                          justifyContent: "flex-start",
                          margin: 0,
                        }}
                        control={<Radio />}
                        label="Legs"
                      />
                      <FormControlLabel
                        value="glutes"
                        sx={{
                          border: "1px solid",
                          borderColor: theme.palette.grey[500],
                          borderRadius: "8px",
                          px: 1,
                          width: "195px",
                          justifyContent: "flex-start",
                          margin: 0,
                        }}
                        control={<Radio />}
                        label="Glutes"
                      />
                      <FormControlLabel
                        value="full body"
                        sx={{
                          border: "1px solid",
                          borderColor: theme.palette.grey[500],
                          borderRadius: "8px",
                          px: 1,
                          width: "195px",
                          justifyContent: "flex-start",
                          margin: 0,
                        }}
                        control={<Radio />}
                        label="Full Body"
                      />
                    </Box>
                  </RadioGroup>
                  {validated && !formData.bodyPartTarget && (
                    <FormHelperText error>
                      Please select a target body part.
                    </FormHelperText>
                  )}
                </Box>
                {/* Equipment */}
                <TextField
                  label="Equipment"
                  placeholder="List the equipment needed..."
                  fullWidth
                  value={formData.equipment || ""}
                  onChange={handleChange("equipment")}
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
                  placeholder="Describe the exercise, including proper form, setup, and any important notes..."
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
                    variant="contained"
                    sx={{
                      "&:hover": {
                        scale: "1.02",
                      },
                    }}
                  >
                    Create Exercise
                  </Button>
                </Box>
              </Stack>
            </Box>
          </Paper>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default CreateNewExercise;
