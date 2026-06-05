import { createTheme } from "@mui/material/styles";
import { alpha } from '@mui/material/styles';

function createGradient(color1, color2) {
    return `linear-gradient(to bottom, ${color1}, ${color2})`;
}
const GREY = {
    0: '#FFFFFF',
    100: '#F9FAFB',
    200: '#F4F6F8',
    300: '#DFE3E8',
    400: '#C4CDD5',
    500: '#919EAB',
    600: '#637381',
    700: '#454F5B',
    800: '#212B36',
    900: '#28282A',
    500_8: alpha('#919EAB', 0.08),
    500_12: alpha('#919EAB', 0.12),
    500_16: alpha('#919EAB', 0.16),
    500_24: alpha('#919EAB', 0.24),
    500_32: alpha('#919EAB', 0.32),
    500_48: alpha('#919EAB', 0.48),
    500_56: alpha('#919EAB', 0.56),
    500_80: alpha('#919EAB', 0.8)
};

const PRIMARY = {
    lighter: '#D6E4EC',
    light: '#9ed8db',
    main: '#438FA7',
    dark: '#215B81',
    darker: '#0F4068',
    contrastText: '#fff'
};
const SECONDARY = {
    lighter: '#D6E9F9',
    light: '#66c3f5',
    main: '#606D9F',
    dark: '#3f4c75',
    darker: '#2a3552',
    contrastText: '#fff'
};
const INFO = {
    lighter: '#D0F2FF',
    light: '#74CAFF',
    main: '#1890FF',
    dark: '#0C53B7',
    darker: '#04297A',
    contrastText: '#fff'
};
const SUCCESS = {
    lighter: '#E9FCD4',
    light: '#AAF27F',
    main: '#54D62C',
    dark: '#229A16',
    darker: '#08660D',
    contrastText: GREY[800]
};
const WARNING = {
    lighter: '#FFF7CD',
    light: '#FFE16A',
    main: '#FFC107',
    dark: '#B78103',
    darker: '#7A4F01',
    contrastText: GREY[800]
};
const ERROR = {
    lighter: '#FFE7D9',
    light: '#FFA48D',
    main: '#FF4842',
    dark: '#B72136',
    darker: '#7A0C2E',
    contrastText: '#fff'
};

const GRADIENTS = {
    primary: createGradient(PRIMARY.light, PRIMARY.main),
    info: createGradient(INFO.light, INFO.main),
    success: createGradient(SUCCESS.light, SUCCESS.main),
    warning: createGradient(WARNING.light, WARNING.main),
    error: createGradient(ERROR.light, ERROR.main)
};

export const createAppTheme = (mode) => createTheme({
    palette: {
        mode,
        common: { black: '#28282A', white: '#fff' },
        primary: { ...PRIMARY },
        secondary: { ...SECONDARY },
        info: { ...INFO },
        success: { ...SUCCESS },
        warning: { ...WARNING },
        error: { ...ERROR },
        grey: GREY,
        gradients: GRADIENTS,
        divider: GREY[500_24],
        text: mode === 'light' ? { primary: GREY[800], secondary: GREY[600], disabled: GREY[500] } : { primary: GREY[300], secondary: GREY[400], disabled: GREY[600] },
        background: mode === 'light' ? { paper: '#fff', default: '#fff', neutral: GREY[200] } : { paper: '#23232A', default: '#28282A', neutral: GREY[800] },
        action: {
            active: GREY[600],
            hover: GREY[500_8],
            selected: GREY[500_16],
            disabled: GREY[500_80],
            disabledBackground: GREY[500_24],
            focus: GREY[500_24],
            hoverOpacity: 0.08,
            disabledOpacity: 0.48
        }
    },
    typography: {
        fontFamily: 'Public Sans, sans-serif',
        fontWeightRegular: 400,
        fontWeightMedium: 600,
        fontWeightBold: 700,
        h1: {
            fontWeight: 700,
            lineHeight: 80 / 64,
            fontSize: pxToRem(40),
            ...responsiveFontSizes({ sm: 52, md: 58, lg: 64 })
        },
        h2: {
            fontWeight: 700,
            lineHeight: 64 / 48,
            fontSize: pxToRem(32),
            ...responsiveFontSizes({ sm: 40, md: 44, lg: 48 })
        },
        h3: {
            fontWeight: 700,
            lineHeight: 1.5,
            fontSize: pxToRem(24),
            ...responsiveFontSizes({ sm: 26, md: 30, lg: 32 })
        },
        h4: {
            fontWeight: 700,
            lineHeight: 1.5,
            fontSize: pxToRem(20),
            ...responsiveFontSizes({ sm: 20, md: 24, lg: 24 })
        },
        h5: {
            fontWeight: 700,
            lineHeight: 1.5,
            fontSize: pxToRem(18),
            ...responsiveFontSizes({ sm: 19, md: 20, lg: 20 })
        },
        h6: {
            fontWeight: 700,
            lineHeight: 28 / 18,
            fontSize: pxToRem(17),
            ...responsiveFontSizes({ sm: 18, md: 18, lg: 18 })
        },
        subtitle1: {
            fontWeight: 600,
            lineHeight: 1.5,
            fontSize: pxToRem(16)
        },
        subtitle2: {
            fontWeight: 600,
            lineHeight: 22 / 14,
            fontSize: pxToRem(14)
        },
        body1: {
            lineHeight: 1.5,
            fontSize: pxToRem(16)
        },
        body2: {
            lineHeight: 22 / 14,
            fontSize: pxToRem(14)
        },
        caption: {
            lineHeight: 1.5,
            fontSize: pxToRem(12)
        },
        overline: {
            fontWeight: 700,
            lineHeight: 1.5,
            fontSize: pxToRem(12),
            letterSpacing: 1.1,
            textTransform: 'uppercase'
        },
        button: {
            fontWeight: 700,
            lineHeight: 24 / 14,
            fontSize: pxToRem(14),
            textTransform: 'capitalize'
        }
    },
    components: {
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: '16px',
                    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.15)',
                    padding: '16px',
                    backgroundColor: mode === 'light' ? '#fff' : '#23232A',
                }
            }
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    borderRadius: '8px',
                    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
                    backgroundColor: mode === 'light' ? '#fff' : '#28282A',
                    colorScheme: mode,
                    '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'rgba(0, 0, 0, 0.12)',
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'rgba(0, 0, 0, 0.24)',
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'rgba(145, 158, 171, 0.3)',
                        borderWidth: '2px !important',
                    },
                }
            }
        },
        MuiInputBase: {
            defaultProps: {
                inputProps: {
                    spellCheck: false,
                }
            }
        },
        MuiPaper: {
            defaultProps: {
                elevation: 0
            },
            styleOverrides: {
                root: {
                    backgroundImage: 'none'
                }
            }
        },
        MuiBackdrop: {
            styleOverrides: {
                root: {
                    background: [
                        `rgb(22,28,36)`,
                        `-moz-linear-gradient(75deg, ${alpha(GREY[900], 0.48)} 0%, ${alpha(GREY[900], 1)} 100%)`,
                        `-webkit-linear-gradient(75deg, ${alpha(GREY[900], 0.48)} 0%, ${alpha(GREY[900], 1)} 100%)`,
                        `linear-gradient(75deg, ${alpha(GREY[900], 0.48)} 0%, ${alpha(GREY[900], 1)} 100%)`
                    ],
                    '&.MuiBackdrop-invisible': {
                        background: 'transparent'
                    }
                }
            }
        },
        MuiCssBaseline: {
            styleOverrides: {
                '.apexcharts-text': {
                    color: mode === 'light' ? 'red !important' : 'yellow !important',
                },
            },
        },
    }
})

function pxToRem(value) {
    return `${value / 16}rem`;
}

function responsiveFontSizes({ sm, md, lg }) {
    return {
        '@media (min-width:600px)': {
            fontSize: pxToRem(sm)
        },
        '@media (min-width:960px)': {
            fontSize: pxToRem(md)
        },
        '@media (min-width:1280px)': {
            fontSize: pxToRem(lg)
        }
    };
}

export default createAppTheme;
