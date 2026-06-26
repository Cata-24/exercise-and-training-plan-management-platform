import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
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
  FormHelperText,
  Snackbar,
  Alert,
} from "@mui/material";
import createAppTheme from "./theme.js";

import useScrollTrigger from "@mui/material/useScrollTrigger";
import RadioGroup from "@mui/material/RadioGroup";
import Radio from "@mui/material/Radio";
import Slide from "@mui/material/Slide";

function HideOnScroll(props) {
  const { children } = props;
  const isNotAtTop = useScrollTrigger({
    disableHysteresis: true,
    threshold: 15,
  });
  return (
    <Slide direction="down" in={!isNotAtTop}>
      {children}
    </Slide>
  );
}

function EditExercise() {
  const navigate = useNavigate();
  const location = useLocation();
  const newTraining = location.state?.newTraining;
  const selectedExercises = location.state?.selectedExercises;

  const exerciseToEdit = location.state?.exercise;

  const [validated, setValidated] = useState(false);
  const [validationError, setValidationError] = useState("");
  const [formData, setFormData] = useState({
    name: exerciseToEdit?.name ?? "",
    exerciseType: exerciseToEdit?.exerciseType ?? "",
    bodyPartTarget: exerciseToEdit?.targetBodyPart ?? "",
    equipment: exerciseToEdit?.equipment ?? "",
    description: exerciseToEdit?.description ?? "",
  });

  const handleChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    let hasError = false;
    let errorMsg = "";
    setValidated(true);

    if (!formData.name || formData.name.trim() === "") {
      hasError = true;
      if (!errorMsg) errorMsg = "Please give a name to your exercise.";
    }
    if (!formData.exerciseType) {
      hasError = true;
      if (!errorMsg) errorMsg = "Please select an exercise type.";
    }
    if (!formData.bodyPartTarget) {
      hasError = true;
      if (!errorMsg) errorMsg = "Please select a target body part.";
    }

    if (hasError) {
      if (errorMsg) {
        setValidationError(errorMsg);
      }
      return;
    }

    const index = exercises.findIndex((e) => e.id === exerciseToEdit?.id);
    const updatedExercise = {
      ...exerciseToEdit,
      name: formData.name,
      exerciseType: formData.exerciseType,
      targetBodyPart: formData.bodyPartTarget,
      equipment: formData.equipment,
      description: formData.description,
    };

    if (index !== -1) {
      exercises[index] = updatedExercise;
    }

    navigate("/Exercises", { state: { newTraining, selectedExercises } });
  };

  const theme = createAppTheme();

  const textFieldSx = {
    "& .MuiOutlinedInput-root": {
      backgroundColor: "rgba(255, 255, 255, 0.05)",
      transition: "all 0.3s ease",
      borderRadius: "8px",
      "& fieldset": { borderColor: theme.palette.grey[500] },
      "&:hover fieldset": {
        borderColor: theme.palette.primary.main,
        filter: "brightness(1.2)",
      },
      "&.Mui-focused fieldset": {
        borderColor: theme.palette.primary.main,
        borderWidth: "2px",
      },
    },
    "& .MuiInputLabel-root": { color: theme.palette.grey[500] },
    "& .MuiInputLabel-root.Mui-focused": { color: theme.palette.primary.main },
  };

  const targetBodyPartHasError = validated && !formData.bodyPartTarget;

  const radioSx = {
    border: "1px solid",
    borderColor: targetBodyPartHasError ? theme.palette.error.main : theme.palette.grey[500],
    borderRadius: "8px",
    px: 1,
    width: "195px",
    justifyContent: "flex-start",
    margin: 0,
  };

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
                Edit Exercise
              </Typography>
              <Typography variant="body2">
                Update the details of your exercise.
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

        {/* Paper */}
        <Box sx={{ pt: 14, pb: 8, px: 2 }}>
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
                  sx={textFieldSx}
                />

                {/* Exercise type */}
                <TextField
                  select
                  label="Exercise Type"
                  fullWidth
                  required
                  value={formData.exerciseType || ""}
                  onChange={handleChange("exerciseType")}
                  error={validated && !formData.exerciseType}
                  sx={textFieldSx}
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
                  <Typography sx={{ color: targetBodyPartHasError ? theme.palette.error.main : theme.palette.grey[500], mb: 2 }}>
                    Target Body Part*
                  </Typography>
                  <RadioGroup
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
                        sx={radioSx}
                        control={<Radio />}
                        label="Chest"
                      />
                      <FormControlLabel
                        value="back"
                        sx={radioSx}
                        control={<Radio />}
                        label="Back"
                      />
                      <FormControlLabel
                        value="shoulders"
                        sx={radioSx}
                        control={<Radio />}
                        label="Shoulders"
                      />
                      <FormControlLabel
                        value="arms"
                        sx={radioSx}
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
                        sx={radioSx}
                        control={<Radio />}
                        label="Core"
                      />
                      <FormControlLabel
                        value="legs"
                        sx={radioSx}
                        control={<Radio />}
                        label="Legs"
                      />
                      <FormControlLabel
                        value="glutes"
                        sx={radioSx}
                        control={<Radio />}
                        label="Glutes"
                      />
                      <FormControlLabel
                        value="full body"
                        sx={radioSx}
                        control={<Radio />}
                        label="Full Body"
                      />
                    </Box>
                  </RadioGroup>
                </Box>

                {/* Equipment */}
                <TextField
                  label="Equipment"
                  placeholder="List the equipment needed..."
                  fullWidth
                  value={formData.equipment || ""}
                  onChange={handleChange("equipment")}
                  sx={textFieldSx}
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
                  sx={textFieldSx}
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
                    variant="outlined"
                    onClick={() => navigate("/Exercises", { state: { newTraining, selectedExercises } })}
                    sx={{
                      color: "white",
                      border: "1px solid white",
                      "&:hover": { scale: "1.02" },
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    sx={{ "&:hover": { scale: "1.02" } }}
                  >
                    Save Changes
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

export default EditExercise;
