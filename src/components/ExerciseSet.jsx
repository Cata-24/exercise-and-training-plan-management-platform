import React, { useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Stack,
  Paper,
  Button,
  TextField,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import AddIcon from "@mui/icons-material/Add";
import createAppTheme from "../theme.js";
import { SetCard } from "./SetCard.jsx";

export const ExerciseSet = ({
  exercise,
  sets: propSets,
  onSetsChange,
  onRemove,
}) => {
  const theme = createAppTheme();

  const [localSets, setLocalSets] = useState([
    { repsMin: "", repsMax: "", weight: "", restTime: "90" },
  ]);

  const currentSets = propSets || localSets;
  const updateSets = (newSets) => {
    if (onSetsChange) {
      onSetsChange(newSets);
    } else {
      setLocalSets(newSets);
    }
  };

  const handleAddSet = () => {
    updateSets([
      ...currentSets,
      { repsMin: "", repsMax: "", weight: "", restTime: "90" },
    ]);
  };

  const handleRemoveSet = (index) => {
    if (currentSets.length === 1) return;
    updateSets(currentSets.filter((_, i) => i !== index));
  };

  const handleSetChange = (index, field, value) => {
    updateSets(
      currentSets.map((set, i) =>
        i === index ? { ...set, [field]: value } : set,
      ),
    );
  };

  return (
    <Paper
      elevation={2}
      sx={{
        width: "95%",
        backgroundColor: "#ffffffe5",
        py: 2.5,
        borderRadius: "8px",
        transition: "all 0.3s",
        '&:hover': { transform: "translateY(-2px)" },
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
              sx={{
                color: theme.palette.grey[600],
                fontSize: "0.80rem",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
                lineHeight: 1.4,
              }}
            >
              Type:
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: theme.palette.common.black,
                fontSize: "0.80rem",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
                lineHeight: 1.4,
              }}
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
              sx={{
                color: theme.palette.grey[600],
                fontSize: "0.80rem",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
                lineHeight: 1.4,
              }}
            >
              Target Body Part:
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: theme.palette.common.black,
                fontSize: "0.80rem",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
                lineHeight: 1.4,
              }}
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
              {currentSets.length} {currentSets.length === 1 ? "set" : "sets"}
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
              <Box component="span" sx={{ display: { xs: "inline", md: "none" } }}>Reps</Box>
              <Box component="span" sx={{ display: { xs: "none", md: "inline" } }}>Reps Range*</Box>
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
              <Box component="span" sx={{ display: { xs: "inline", md: "none" } }}>Weight</Box>
              <Box component="span" sx={{ display: { xs: "none", md: "inline" } }}>Weight</Box>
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
              <Box component="span" sx={{ display: { xs: "inline", md: "none" } }}>Rest</Box>
              <Box component="span" sx={{ display: { xs: "none", md: "inline" } }}>Rest Time</Box>
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: theme.palette.grey[600],
                fontSize: "0.80rem",
                flex: 1,
              }}
            ></Typography>
          </Box>

          {/* Sets */}
          {currentSets.map((set, index) => (
            <SetCard
              key={index}
              set={set}
              index={index}
              onChange={(field, value) => handleSetChange(index, field, value)}
              onRemove={() => handleRemoveSet(index)}
              canRemove={currentSets.length > 1}
            />
          ))}

          {/* Botão Add Set */}
          <Button
            variant="outlined"
            startIcon={<AddIcon />}
            onClick={handleAddSet}
            sx={{
              borderStyle: "dashed",
              alignSelf: "flex-start",
              width: "100%",
              fontWeight: 600,
              fontSize: "0.8rem",
            }}
          >
            Add Set
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
};
