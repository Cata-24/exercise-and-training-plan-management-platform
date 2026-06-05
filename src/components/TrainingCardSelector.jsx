import React from "react";
import { Box, Typography, IconButton, Stack, Paper } from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import createAppTheme from "../theme.js";
import { exercises } from "../constants.js";

export const TrainingCardSelector = ({ training, onRemove }) => {
  const theme = createAppTheme();

  return (
    <Paper
      elevation={2}
      sx={{
        width: "100%",
        backgroundColor: "#ffffffe5",
        p: 2,
        borderRadius: "8px",
        transition: "all 0.2s ease",
        "&:hover": {
          borderColor: "#cbd5e1",
          boxShadow: "0 4px 12px rgba(255, 255, 255, 0.21)",
          scale: "1.01",
          cursor: "pointer",
        },
      }}
    >
      <Stack spacing={1}>
        {/* Header: Nome + Botão remover */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            width: "100%",
          }}
        >
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 700,
              fontSize: "1rem",
              color: theme.palette.primary.main,
              lineHeight: 1.2,
              pr: 1,
            }}
          >
            {training?.name}
          </Typography>
          <IconButton
            size="small"
            onClick={onRemove}
            sx={{
              color: theme.palette.primary.main,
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
        </Box>

        {/* Descrição */}
        <Typography
          variant="body2"
          sx={{
            color: theme.palette.common.black,
            fontSize: "0.85rem",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            lineHeight: 1.4,
          }}
        >
          {training?.description}
        </Typography>

        {/* Info Row: Duração e Exercícios */}
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "row",
            gap: 2,
            justifyContent: "space-between",
            alignItems: "center",
            pt: 1,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <AccessTimeIcon
              sx={{ fontSize: 16, color: theme.palette.primary.main }}
            />
            <Typography
              variant="caption"
              sx={{ color: theme.palette.common.black, fontWeight: 500 }}
            >
              {training?.duration} weeks
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <FitnessCenterIcon
              sx={{ fontSize: 16, color: theme.palette.primary.main }}
            />
            <Typography
              variant="caption"
              sx={{ color: theme.palette.common.black, fontWeight: 500 }}
            >
              {training?.phases && training.phases.length > 0
                    ? (() => {
                        const counts = training.phases.map(
                          (p) => p.exercises?.length ?? 0,
                        );
                        const min = Math.min(...counts);
                        const max = Math.max(...counts);
                        return min === max
                          ? `${min} exercises`
                          : `${min} - ${max} exercises`;
                      })()
                    : Array.isArray(training?.exercises)
                      ? `${training.exercises.length} exercises`
                      : training?.exercises || "No exercises given"}
            </Typography>
          </Box>
        </Box>
      </Stack>
    </Paper>
  );
};
