import React from "react";
import {
  Modal,
  Box,
  Typography,
  Paper,
  IconButton,
  Button,
  TextField,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import createAppTheme from "../theme.js";

export const SetCard = ({ set, index, onChange, onRemove, canRemove }) => {
  const theme = createAppTheme();

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        py: 1,
        px: 2,
        gap: 1.5,
        background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
        boxShadow:
          "4px 4px 10px rgba(0, 0, 0, .1), -4px -4px 10px rgba(0, 0, 0, .1)",
        borderRadius: 2,
      }}
    >
      <Typography
        variant="body2"
        sx={{ fontWeight: 600, fontSize: "0.8rem", flex: 2 }}
      >
        Set {index + 1}
      </Typography>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          flexDirection: "row",
          gap: 1,
          flex: 3,
          justifyContent: "flex-start",
          flexWrap: "wrap",
        }}
      >
        <TextField
          value={set.repsMin}
          onChange={(e) => onChange("repsMin", e.target.value)}
          size="small"
          sx={{
            width: 65,
            "& .MuiOutlinedInput-root": {
              backgroundColor: "white",
              color: "black",
            },
          }}
        />
        <Typography
          variant="body2"
          sx={{ fontWeight: 600, fontSize: "0.8rem" }}
        >
          -
        </Typography>
        <TextField
          value={set.repsMax}
          onChange={(e) => onChange("repsMax", e.target.value)}
          size="small"
          sx={{
            width: 65,
            "& .MuiOutlinedInput-root": {
              backgroundColor: "white",
              color: "black",
            },
          }}
        />
        <Typography
          variant="body2"
          sx={{ fontWeight: 600, fontSize: "0.8rem" }}
        >
          reps
        </Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          flexDirection: "row",
          gap: 1,
          flex: 2,
          justifyContent: "flex-start",
        }}
      >
        <TextField
          placeholder=""
          value={set.weight}
          onChange={(e) => onChange("weight", e.target.value)}
          size="small"
          sx={{
            width: 65,
            "& .MuiOutlinedInput-root": {
              backgroundColor: "white",
              color: "black",
            },
          }}
        />
        <Typography
          variant="body2"
          sx={{ fontWeight: 600, fontSize: "0.8rem" }}
        >
          kg
        </Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          flexDirection: "row",
          gap: 1,
          flex: 2,
          justifyContent: "flex-start",
        }}
      >
        <TextField
          value={set.restTime}
          onChange={(e) => onChange("restTime", e.target.value)}
          size="small"
          sx={{
            width: 65,
            "& .MuiOutlinedInput-root": {
              backgroundColor: "white",
              color: "black",
            },
          }}
        />
        <Typography
          variant="body2"
          sx={{ fontWeight: 600, fontSize: "0.8rem" }}
        >
          sec
        </Typography>
      </Box>
      <Box sx={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
        {canRemove && (
          <IconButton
            size="small"
            onClick={onRemove}
            sx={{ color: "white", transition: "all 0.2s", "&:hover": { color: "#f44336", scale: 1.1 } }}
          >
            <DeleteOutlineIcon fontSize="small" />
          </IconButton>
        )}
        {!canRemove && <Box></Box>}
      </Box>
    </Box>
  );
};
