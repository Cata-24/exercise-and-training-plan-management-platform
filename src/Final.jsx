import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import TrainingCardFinal from "./components/TrainingCardFinal.jsx";
import trainings, { exercises, clients } from "./constants.js";
import { generateTrainingPlanPDF } from "./utils/pdfGenerator.js";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Stack,
  ThemeProvider,
  Autocomplete,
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

function Final() {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = createAppTheme();

  const [selectedTrainings, setSelectedTrainings] = useState(
    location.state?.trainingsSelected || [],
  );

  const [planName, setPlanName] = useState("");
  const [selectedClient, setSelectedClient] = useState("");
  const [validated, setValidated] = useState(false);
  const [validationError, setValidationError] = useState("");
  const [clientInputValue, setClientInputValue] = useState("");
  const [planSchedule, setPlanSchedule] = useState({});
  const [planStartDates, setPlanStartDates] = useState({});
  const [notes, setNotes] = useState("");
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [trainingNotes, setTrainingNotes] = useState({});

  const handleToggleDay = (trainingId, phaseIndex, day) => {
    setPlanSchedule((prev) => {
      const trainingSchedule = prev[trainingId] || {};
      const currentDays = trainingSchedule[phaseIndex] || [];
      const updatedDays = currentDays.includes(day)
        ? currentDays.filter((d) => d !== day)
        : [...currentDays, day];
      return {
        ...prev,
        [trainingId]: {
          ...trainingSchedule,
          [phaseIndex]: updatedDays,
        },
      };
    });
  };

  const getPhaseErrorsForTraining = (training) => {
    if (!validated) return {};
    const errors = {};
    if (training.phases && training.phases.length > 0) {
      for (let phaseIdx = 0; phaseIdx < training.phases.length; phaseIdx++) {
        const phase = training.phases[phaseIdx];
        const reqFreq = Number(phase.weeklyFrequency ?? phase.frequency ?? 0);
        const selectedDays = planSchedule[training.id]?.[phaseIdx] || [];
        if (selectedDays.length !== reqFreq) {
          errors[phaseIdx] = true;
        }
      }
    } else {
      const reqFreq = Number(training.frequency ?? 0);
      const selectedDays = planSchedule[training.id]?.["no-phase"] || [];
      if (selectedDays.length !== reqFreq && reqFreq > 0) {
        errors["no-phase"] = true;
      }
    }
    return errors;
  };

  const handleConfirmSetup = async () => {
    let hasError = false;
    let errorMsg = "";
    setValidated(true);

    if (!planName.trim()) {
      hasError = true;
      if (!errorMsg) errorMsg = "Plan Name is mandatory.";
    }
    if (!selectedClient.trim()) {
      hasError = true;
      if (!errorMsg) errorMsg = "Select Client is mandatory.";
    }

    for (const t of selectedTrainings) {
      if (!planStartDates[t.id]) {
        hasError = true;
        if (!errorMsg) errorMsg = `Start Date is mandatory for training plan "${t.name}".`;
      }
    }

    for (const t of selectedTrainings) {
      if (t.phases && t.phases.length > 0) {
        for (let phaseIdx = 0; phaseIdx < t.phases.length; phaseIdx++) {
          const phase = t.phases[phaseIdx];
          const reqFreq = Number(phase.weeklyFrequency ?? phase.frequency ?? 0);
          const selectedDays = planSchedule[t.id]?.[phaseIdx] || [];
          if (selectedDays.length !== reqFreq) {
            hasError = true;
            if (!errorMsg) {
              errorMsg = `In plan "${t.name}", phase "${phase.name || `Phase ${phaseIdx + 1}`}" requires exactly ${reqFreq} training day(s), but you selected ${selectedDays.length}.`;
            }
          }
        }
      } else {
        const reqFreq = Number(t.frequency ?? 0);
        const selectedDays = planSchedule[t.id]?.["no-phase"] || [];
        if (selectedDays.length !== reqFreq && reqFreq > 0) {
          hasError = true;
          if (!errorMsg) {
            errorMsg = `Plan "${t.name}" requires exactly ${reqFreq} training day(s), but you selected ${selectedDays.length}.`;
          }
        }
      }
    }

    if (hasError) {
      if (errorMsg) {
        setValidationError(errorMsg);
      }
      return;
    }

    const finalSetup = {
      planName: planName.trim(),
      clientName: selectedClient.trim(),
      trainings: selectedTrainings.map((t) => {
        const base = {
          id: t.id,
          name: t.name,
          startDate: planStartDates[t.id]
            ? planStartDates[t.id].toString()
            : null,
        };
        if (t.phases && t.phases.length > 0) {
          return {
            ...base,
            phases: t.phases.map((phase, phaseIdx) => ({
              name: phase.name,
              selectedDays: planSchedule[t.id]?.[phaseIdx] || [],
            })),
          };
        } else {
          return {
            ...base,
            selectedDays: planSchedule[t.id]?.["no-phase"] || [],
          };
        }
      }),
    };

    console.log("FINAL SETUP CONSOLIDATED:", finalSetup);

    setIsGeneratingPDF(true);
    try {
      // Build full details for PDF generation
      const pdfPlanDetails = {
        planName: planName.trim(),
        clientName: selectedClient.trim(),
        notes: notes.trim(),
        trainings: selectedTrainings.map((t) => {
          const base = {
            id: t.id,
            name: t.name,
            description: t.description,
            duration: t.duration,
            location: t.location,
            startDate: planStartDates[t.id]
              ? planStartDates[t.id].toString()
              : null,
            notes: trainingNotes[t.id] || "",
          };
          if (t.phases && t.phases.length > 0) {
            return {
              ...base,
              phases: t.phases.map((phase, phaseIdx) => ({
                name: phase.name,
                description: phase.description,
                durationWeeks: phase.durationWeeks || phase.duration,
                weeklyFrequency: phase.weeklyFrequency || phase.frequency,
                executionTime: phase.executionTime,
                selectedDays: planSchedule[t.id]?.[phaseIdx] || [],
                exercises: phase.exercises || [],
              })),
            };
          } else {
            return {
              ...base,
              selectedDays: planSchedule[t.id]?.["no-phase"] || [],
              exercises: t.exercises || [],
            };
          }
        }),
      };

      await generateTrainingPlanPDF(pdfPlanDetails);

      alert(
        `Plan setup created successfully and PDF downloaded for client ${selectedClient.trim()}!`,
      );
      navigate("/App");
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Plan created successfully, but there was an error generating the PDF.");
      navigate("/App");
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          minHeight: "100vh",
          bgcolor: theme.palette.background.default,
          pb: 6,
        }}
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
                Set up the training plan
              </Typography>
              <Typography variant="body2">
                Assign the training plans selected to a specific client and
                define a schedule.
              </Typography>
            </Box>
            <Button
              variant="outlined"
              onClick={() => navigate("/App")}
              sx={{ color: "white", borderColor: "white" }}
            >
              Cancel
            </Button>
          </Box>
        </HideOnScroll>

        {/* Trainings & Form Layout */}
        <Stack spacing={3} sx={{ pt: 16, pb: 4, px: 4, alignItems: "center" }}>
          {/* Plan Details Card */}
          <Paper
            elevation={3}
            sx={{
              p: 4,
              borderRadius: 3,
              width: "100%",
              maxWidth: 1100,
              backgroundColor: "#1e1e1e",
              boxShadow: "0 5px 20px rgba(0,0,0,0.4)",
              border: `1px solid ${theme.palette.primary.main}`,
            }}
          >
            <Typography
              variant="h5"
              sx={{ color: "white", fontWeight: 700, mb: 3 }}
            >
              Plan Details
            </Typography>
            <Stack spacing={3}>
              <TextField
                label="Plan Name"
                value={planName}
                onChange={(e) => setPlanName(e.target.value)}
                variant="outlined"
                fullWidth
                required
                error={validated && !planName.trim()}
                slotProps={{
                  input: {
                    style: { color: "white" },
                  },
                  inputLabel: {
                    style: {
                      color: (validated && !planName.trim())
                        ? theme.palette.error.main
                        : theme.palette.primary.lighter,
                    },
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: (validated && !planName.trim())
                        ? theme.palette.error.main
                        : "rgba(255, 255, 255, 0.23)",
                    },
                    "&:hover fieldset": {
                      borderColor: (validated && !planName.trim())
                        ? theme.palette.error.main
                        : theme.palette.primary.main,
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: (validated && !planName.trim())
                        ? theme.palette.error.main
                        : theme.palette.primary.main,
                    },
                  },
                }}
              />

              <Autocomplete
                freeSolo
                forcePopupIcon={true}
                openOnFocus={true}
                options={clients}
                value={selectedClient}
                inputValue={clientInputValue}
                onChange={(event, newValue) => {
                  setSelectedClient(newValue || "");
                }}
                onInputChange={(event, newInputValue) => {
                  setClientInputValue(newInputValue);
                  setSelectedClient(newInputValue || "");
                }}
                filterOptions={(options, { inputValue }) => {
                  const query = inputValue.trim().toLowerCase();
                  if (!query) {
                    return options.slice(0, 5);
                  }

                  const scoredOptions = options
                    .map((option) => {
                      const name = option.trim();
                      const lowerName = name.toLowerCase();

                      if (!lowerName.includes(query)) {
                        return null;
                      }

                      const parts = name.split(/\s+/);
                      const firstName = parts[0] ? parts[0].toLowerCase() : "";
                      const lastName =
                        parts.length > 1
                          ? parts[parts.length - 1].toLowerCase()
                          : "";
                      const middleNames =
                        parts.length > 2
                          ? parts.slice(1, -1).map((n) => n.toLowerCase())
                          : [];

                      let score = 99;

                      if (firstName.startsWith(query)) {
                        score = 1;
                      } else if (firstName.includes(query)) {
                        score = 2;
                      } else if (lastName && lastName.startsWith(query)) {
                        score = 3;
                      } else if (lastName && lastName.includes(query)) {
                        score = 4;
                      } else {
                        const middleStarts = middleNames.some((m) =>
                          m.startsWith(query),
                        );
                        if (middleStarts) {
                          score = 5;
                        } else {
                          const middleContains = middleNames.some((m) =>
                            m.includes(query),
                          );
                          if (middleContains) {
                            score = 6;
                          } else {
                            score = 7;
                          }
                        }
                      }

                      return { option, score };
                    })
                    .filter(Boolean);

                  scoredOptions.sort((a, b) => {
                    if (a.score !== b.score) {
                      return a.score - b.score;
                    }
                    return a.option.localeCompare(b.option);
                  });

                  return scoredOptions.map((o) => o.option);
                }}
                sx={{
                  "& .MuiAutocomplete-popupIndicator": {
                    color: theme.palette.primary.lighter,
                  },
                  "& .MuiAutocomplete-clearIndicator": {
                    color: theme.palette.primary.lighter,
                  },
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Select Client"
                    variant="outlined"
                    fullWidth
                    required
                    error={validated && !selectedClient.trim()}
                    InputProps={{
                      ...params.InputProps,
                      style: { color: "white" },
                    }}
                    InputLabelProps={{
                      style: {
                        color: (validated && !selectedClient.trim())
                          ? theme.palette.error.main
                          : theme.palette.primary.lighter,
                      },
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        "& fieldset": {
                          borderColor: (validated && !selectedClient.trim())
                            ? theme.palette.error.main
                            : "rgba(255, 255, 255, 0.23)",
                        },
                        "&:hover fieldset": {
                          borderColor: (validated && !selectedClient.trim())
                            ? theme.palette.error.main
                            : theme.palette.primary.main,
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: (validated && !selectedClient.trim())
                            ? theme.palette.error.main
                            : theme.palette.primary.main,
                        },
                      },
                    }}
                  />
                )}
              />
              <TextField
                label="Notes"
                placeholder="Add any specific instructions or modifications for this client..."
                multiline
                rows={4}
                fullWidth
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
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
            </Stack>
          </Paper>

          {/* Training Plan Cards */}
          {selectedTrainings.length > 0 ? (
            selectedTrainings.map((training) => (
              <TrainingCardFinal
                key={training.id}
                training={training}
                exercises={exercises}
                selectedDays={planSchedule[training.id] || {}}
                onToggleDay={(phaseIndex, day) =>
                  handleToggleDay(training.id, phaseIndex, day)
                }
                startDate={planStartDates[training.id] || null}
                onStartDateChange={(date) =>
                  setPlanStartDates((prev) => ({
                    ...prev,
                    [training.id]: date,
                  }))
                }
                notes={trainingNotes[training.id] || ""}
                onNotesChange={(val) =>
                  setTrainingNotes((prev) => ({
                    ...prev,
                    [training.id]: val,
                  }))
                }
                onClose={() => {
                  setSelectedTrainings((prev) =>
                    prev.filter((t) => t.id !== training.id),
                  );
                }}
                hasDateError={validated && !planStartDates[training.id]}
                scheduleErrors={getPhaseErrorsForTraining(training)}
              />
            ))
          ) : (
            <Typography variant="body1" sx={{ color: "text.secondary", mt: 4 }}>
              No training plans selected.
            </Typography>
          )}

          {/* Confirm Button */}
          {selectedTrainings.length > 0 && (
            <Button
              variant="contained"
              onClick={handleConfirmSetup}
              disabled={isGeneratingPDF}
              sx={{
                width: "100%",
                maxWidth: 900,
                mt: 2,
                background: isGeneratingPDF
                  ? theme.palette.grey[700]
                  : `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
                color: "white",
                borderRadius: "12px",
                fontSize: "1rem",
                fontWeight: 600,
                py: 1.5,
                textTransform: "none",
                boxShadow:
                  "0 4px 6px rgba(50,50,93,.11), 0 1px 3px rgba(0,0,0,.08)",
                "&:hover": {
                  background: isGeneratingPDF ? theme.palette.grey[700] : theme.palette.accentHover,
                  scale: isGeneratingPDF ? 1 : 1.02,
                },
                transition: "all 0.15s ease",
              }}
            >
              {isGeneratingPDF ? "Generating PDF & Setting Up Plan..." : "Confirm & Setup Plan"}
            </Button>
          )}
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

export default Final;
