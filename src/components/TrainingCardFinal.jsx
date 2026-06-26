import {
  Box,
  Typography,
  Paper,
  IconButton,
  Button,
  TextField,
} from "@mui/material";
import React, { useState } from "react";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import EditSquareIcon from "@mui/icons-material/EditSquare";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import QuestionAnswerIcon from "@mui/icons-material/QuestionAnswer";
import { PhaseCardFinal } from "./PhaseCardFinal.jsx";
import { useNavigate } from "react-router-dom";
import createAppTheme from "../theme.js";

export const TrainingPlan = ({
  onClose,
  training,
  exercises,
  selectedDays = {},
  onToggleDay = () => {},
  startDate = null,
  onStartDateChange = () => {},
  notes = "",
  onNotesChange = () => {},
  hasDateError = false,
  scheduleErrors = {},
}) => {
  const theme = createAppTheme();
  const hasScheduleError = scheduleErrors?.["no-phase"] || false;

  const totalSessions =
    training?.phases && training.phases.length > 0
      ? training.phases.reduce((acc, phase) => {
          const d = phase.durationWeeks ?? phase.duration ?? 0;
          const f = phase.weeklyFrequency ?? phase.frequency ?? 0;
          return acc + Number(d) * Number(f);
        }, 0)
      : (training?.duration ?? 0) * (training?.frequency ?? 0);

  const navigate = useNavigate();

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        py: 1,
        px: 2,
      }}
    >
      {" "}
      <Paper
        elevation={0}
        sx={{
          p: 4,
          borderRadius: 3,
          width: "100%",
          maxWidth: 1000,
          backgroundColor: "#1e1e1e",
          boxShadow: "0 5px 20px rgba(0,0,0,0.4)",
        }}
      >
        {/* Name, Edit and Delete button */}
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            flexWrap: "wrap",
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="h6" sx={{ color: "white", fontWeight: 700 }}>
            {training?.name}
          </Typography>
          <Box sx={{ display: "flex", gap: 1 }}>
            <IconButton
              size="small"
              onClick={() => {
                onClose();
                navigate("/EditTraining", { state: { training } });
              }}
              sx={{
                color: theme.palette.primary.main,
                "&:hover": {
                  background: theme.palette.accentHover,
                  scale: 1.1,
                },
                transition: "all 0.15s ease",
              }}
            >
              <EditSquareIcon fontSize="small" />
            </IconButton>
            {onClose && (
              <IconButton
                size="small"
                onClick={onClose}
                sx={{
                  color: theme.palette.primary.main,
                  "&:hover": {
                    color: "#f44336",
                    scale: 1.1,
                  },
                  transition: "all 0.15s ease",
                }}
              >
                <DeleteOutlineIcon fontSize="small" />
              </IconButton>
            )}
          </Box>
        </Box>

        {/* Description */}
        <Typography
          variant="body1"
          sx={{
            textAlign: "left",
            mt: 1,
            mb: 2,
            color: theme.palette.primary.lighter,
          }}
        >
          {training?.description}
        </Typography>
        {/* Information boxes */}
        <Box
          sx={{
            display: "flex",
            mt: 3,
            flexWrap: "wrap",
            flexDirection: "row",
            justifyContent: "space-around",
            borderTop: `1px solid rgba(255, 255, 255, 0.1)`,
            pt: 2.5,
          }}
        >
          <Box sx={{ textAlign: "center" }}>
            <Typography
              variant="h6"
              sx={{ color: theme.palette.primary.main, fontWeight: 700 }}
            >
              {training?.duration || "N/A"}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: theme.palette.primary.lighter }}
            >
              Weeks
            </Typography>
          </Box>
          <Box sx={{ textAlign: "center" }}>
            <Typography
              variant="h6"
              sx={{ color: theme.palette.primary.main, fontWeight: 700 }}
            >
              {training?.location || "No location"}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: theme.palette.primary.lighter }}
            >
              Training Location
            </Typography>
          </Box>
          <Box sx={{ textAlign: "center" }}>
            <Typography
              variant="h6"
              sx={{ color: theme.palette.primary.main, fontWeight: 700 }}
            >
              {totalSessions ? totalSessions : "No information"}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: theme.palette.primary.lighter }}
            >
              Total Sessions
            </Typography>
          </Box>
        </Box>

        {/* Phases or Exercise Names */}
        {training?.phases && training.phases.length > 0 ? (
          training.phases.map((phase, index) => {
            const startWeek = training.phases
              .slice(0, index)
              .reduce(
                (acc, p) => acc + Number(p.durationWeeks || p.duration || 0),
                1,
              );
            return (
              <PhaseCardFinal
                key={index}
                phase={phase}
                exercises={exercises}
                startWeek={startWeek}
                selectedDays={selectedDays[index] || []}
                onToggleDay={(day) => onToggleDay(index, day)}
                hasScheduleError={scheduleErrors?.[index]}
              />
            );
          })
        ) : (
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 1,
              alignItems: "center",
              justifyContent: "flex-start",
              width: "100%",
              mt: 1.5,
              mb: 1.5,
            }}
          >
            {training?.exercises?.map((e, index) => {
              const exercise = exercises?.find((ex) => ex.id === e.exerciseId);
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
        )}
        {/* Days Selection row for Standard Plan (No Phases) */}
        {!training?.phases || training.phases.length === 0 ? (
          <Box
            sx={{
              mt: 2.5,
              borderTop: `1px dashed rgba(255, 255, 255, 0.2)`,
              pt: 2,
              width: "100%",
            }}
          >
            <Typography
              variant="subtitle2"
              sx={{
                color: hasScheduleError ? theme.palette.error.main : theme.palette.primary.main,
                fontWeight: 700,
                mb: 1,
                fontSize: "0.85rem",
              }}
            >
              Select Training Days:
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(7, 1fr)",
                gap: { xs: 0.5, sm: 1 },
                width: "100%",
              }}
            >
              {[
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ].map((day) => {
                const isSelected = (selectedDays["no-phase"] || []).includes(
                  day,
                );
                const label = day.slice(0, 3);
                return (
                  <Button
                    key={day}
                    onClick={() => onToggleDay("no-phase", day)}
                    variant={isSelected ? "contained" : "outlined"}
                    size="small"
                    sx={{
                      minWidth: 0,
                      width: "100%",
                      height: { xs: 32, sm: 36 },
                      borderRadius: "10px",
                      textTransform: "none",
                      fontWeight: 600,
                      fontSize: { xs: "0.65rem", sm: "0.75rem", md: "0.8rem" },
                      p: 0,
                      backgroundColor: isSelected
                        ? theme.palette.primary.main
                        : "transparent",
                      color: isSelected
                        ? "white"
                        : hasScheduleError
                        ? theme.palette.error.main
                        : theme.palette.primary.lighter,
                      borderColor: isSelected
                        ? theme.palette.primary.main
                        : hasScheduleError
                        ? theme.palette.error.main
                        : "rgba(255, 255, 255, 0.3)",
                      "&:hover": {
                        backgroundColor: isSelected
                          ? theme.palette.primary.dark
                          : "rgba(255, 255, 255, 0.05)",
                        borderColor: hasScheduleError
                          ? theme.palette.error.main
                          : theme.palette.primary.main,
                        scale: 1.05,
                      },
                      transition: "all 0.15s ease",
                    }}
                  >
                    {label}
                  </Button>
                );
              })}
            </Box>
          </Box>
        ) : null}
        <Box
          sx={{
            mt: 3,
            display: "flex",
            flexDirection: "row",
            gap: 2,
            alignItems: "center",
          }}
        >
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              label="Start Date"
              value={startDate}
              onChange={(newValue) => onStartDateChange(newValue)}
              slotProps={{
                textField: {
                  fullWidth: true,
                  required: true,
                  variant: "outlined",
                  error: hasDateError,
                  slotProps: {
                    input: {
                      style: { color: "white" },
                    },
                    inputLabel: {
                      style: {
                        color: hasDateError
                          ? theme.palette.error.main
                          : theme.palette.primary.lighter,
                      },
                    },
                  },
                  sx: {
                    "& .MuiOutlinedInput-root, & .MuiPickersOutlinedInput-root": {
                      backgroundColor: "rgba(255, 255, 255, 0.05)",
                      transition: "all 0.3s ease",
                      borderRadius: "8px",
                      "& fieldset": {
                        borderColor: hasDateError
                          ? theme.palette.error.main
                          : theme.palette.grey[500],
                      },
                      "&:hover fieldset": {
                        borderColor: hasDateError
                          ? theme.palette.error.main
                          : theme.palette.primary.main,
                        filter: "brightness(1.2)",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: hasDateError
                          ? theme.palette.error.main
                          : theme.palette.primary.main,
                        borderWidth: "2px",
                      },
                    },
                    "& .MuiInputLabel-root": {
                      color: hasDateError
                        ? theme.palette.error.main
                        : theme.palette.grey[500],
                    },
                    "& .MuiInputLabel-root.Mui-focused": {
                      color: hasDateError
                        ? theme.palette.error.main
                        : theme.palette.primary.main,
                    },
                    "& .MuiSvgIcon-root": {
                      color: hasDateError
                        ? theme.palette.error.main
                        : theme.palette.primary.main,
                    },
                  },
                },
              }}
            />
          </LocalizationProvider>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "stretch", sm: "center" },
            gap: 2,
            justifyContent: "space-between",
            mt: 3,
          }}
        >
          <Box>
            <Typography
              variant="body1"
              sx={{
                mb: 0.5,
                color: theme.palette.primary.lighter,
              }}
            >
              Want to receive feedback from your clients?
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "#d6e4eccf",
              }}
            >
              Get personalized questionnaires from our library or create your
              own
            </Typography>
          </Box>
          <Button
            variant="outlined"
            size="medium"
            sx={{
              mt: { xs: 0.5, sm: 1.5 },
              textTransform: "none",
              fontWeight: 600,
              fontSize: "0.9rem",
              color: theme.palette.primary.lighter,
              borderColor: theme.palette.primary.lighter,
              flexShrink: 0,
              width: { xs: "100%", sm: "auto" },
              "&:hover": {
                backgroundColor: "transparent",
                color: theme.palette.primary.main,
                borderColor: theme.palette.primary.main,
                scale: 1.05,
              },
              transition: "all 0.15s ease",
            }}
          >
            <QuestionAnswerIcon fontSize="small" sx={{ mr: 1.5 }} />
            Explore Questionnaires
          </Button>
        </Box>
        <TextField
          label="Notes"
          placeholder="Add any specific instructions or modifications for this client..."
          multiline
          rows={2}
          fullWidth
          value={notes}
          onChange={(e) => onNotesChange(e.target.value)}
          sx={{
            mt: 3,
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
      </Paper>
    </Box>
  );
};

export default TrainingPlan;
