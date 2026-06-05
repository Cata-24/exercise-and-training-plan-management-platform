import React from 'react';
import { Box, Typography, styled, ThemeProvider } from '@mui/material';
import { motion } from 'framer-motion';
import createAppTheme from "../theme.js";

const theme = createAppTheme();

const ToggleContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  position: 'relative',
  width: '100%',
  backgroundColor: theme.palette.primary.lighter,
  borderRadius: '50px',
  padding: '4px',
  border: '1px solid #E0E0E0',
  cursor: 'pointer',
  userSelect: 'none',
}));

const Option = styled(Box)(({ selected }) => ({
  flex: 1,
  zIndex: 2,
  padding: '10px 0',
  textAlign: 'center',
  fontWeight: 'bold',
  fontSize: '0.875rem',
  transition: 'color 0.2s ease',
  color: selected ? "white" : theme.palette.primary.main,
}));

const Slider = styled(motion.div)({
  position: 'absolute',
  top: '2px',
  left: '2px',
  bottom: '2px',
  width: 'calc(50% - 2px)',
  backgroundColor: theme.palette.primary.main,
  borderRadius: '50px',
  boxShadow: '0px 2px 4px rgba(0,0,0,0.1)',
  zIndex: 1,
});

const DescriptionText = styled(Typography)({
  color: theme.palette.grey[500],
  fontSize: '0.85rem',
  marginTop: '8px',
  display: 'block',
  width: '100%',
  textAlign: "center"
});

export default function TrainingPlanSelector({ formData, setFormData }) {
  
  const isProgressive = formData?.progressive ?? false;

  const togglePlan = () => {
    setFormData({
      ...formData,
      progressive: !isProgressive,
    });
  };

  const onDragEnd = (event, info) => {
    if (info.offset.x > 50 && !isProgressive) togglePlan();
    if (info.offset.x < -50 && isProgressive) togglePlan();
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ width: '100%', mt: 2, mb: 2 }}>
        
        {/* Container com Drag habilitado */}
        <ToggleContainer onClick={togglePlan}>
          <Slider
            animate={{ x: isProgressive ? '100%' : '0%' }}
            transition={{ type: "spring", stiffness: 250, damping: 30 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={onDragEnd}
          />
          
          <Option selected={!isProgressive}>
            Fixed Plan
          </Option>
          
          <Option selected={isProgressive}>
            Progressive Plan
          </Option>
        </ToggleContainer>

        {/* As Descrições */}
        <Box sx={{ display: 'flex', width: '100%', px: 1 }}>
          <Box sx={{ flex: 1, pr: 2 }}>
            <DescriptionText>
              Maintains the same exercises and volume throughout the period of the plan.
            </DescriptionText>
          </Box>
          <Box sx={{ flex: 1, pl: 2 }}>
            <DescriptionText>
              Allows adding exercises or volume week by week.
            </DescriptionText>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}