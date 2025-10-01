import { keyframes, Stack, styled } from '@mui/material';

import theme from '@/theme';

const primaryColor = theme.palette.primary;

const rotate = keyframes`
0%, 100% {
      box-shadow: 0em -2.6em 0em 0em ${primaryColor[900]}, 1.8em -1.8em 0 0em ${primaryColor[800]}, 2.5em 0em 0 0em ${primaryColor[700]},
        1.75em 1.75em 0 0em ${primaryColor[600]}, 0em 2.5em 0 0em ${primaryColor[400]},
        -1.8em 1.8em 0 0em ${primaryColor[300]}, -2.6em 0em 0 0em ${primaryColor[200]},
        -1.8em -1.8em 0 0em ${primaryColor[100]};
    }
    12.5% {
      box-shadow: 0em -2.6em 0em 0em ${primaryColor[100]}, 1.8em -1.8em 0 0em ${primaryColor[900]},
        2.5em 0em 0 0em ${primaryColor[800]}, 1.75em 1.75em 0 0em ${primaryColor[700]},
        0em 2.5em 0 0em ${primaryColor[600]}, -1.8em 1.8em 0 0em ${primaryColor[400]},
        -2.6em 0em 0 0em ${primaryColor[300]}, -1.8em -1.8em 0 0em ${primaryColor[200]};
    }
    25% {
      box-shadow: 0em -2.6em 0em 0em ${primaryColor[200]}, 1.8em -1.8em 0 0em ${primaryColor[100]},
        2.5em 0em 0 0em ${primaryColor[900]}, 1.75em 1.75em 0 0em ${primaryColor[800]}, 0em 2.5em 0 0em ${primaryColor[700]},
        -1.8em 1.8em 0 0em ${primaryColor[600]}, -2.6em 0em 0 0em ${primaryColor[400]},
        -1.8em -1.8em 0 0em ${primaryColor[300]};
    }
    37.5% {
      box-shadow: 0em -2.6em 0em 0em ${primaryColor[300]}, 1.8em -1.8em 0 0em ${primaryColor[200]},
        2.5em 0em 0 0em ${primaryColor[100]}, 1.75em 1.75em 0 0em ${primaryColor[900]}, 0em 2.5em 0 0em ${primaryColor[800]},
        -1.8em 1.8em 0 0em ${primaryColor[700]}, -2.6em 0em 0 0em ${primaryColor[600]},
        -1.8em -1.8em 0 0em ${primaryColor[400]};
    }
    50% {
      box-shadow: 0em -2.6em 0em 0em ${primaryColor[400]}, 1.8em -1.8em 0 0em ${primaryColor[300]},
        2.5em 0em 0 0em ${primaryColor[200]}, 1.75em 1.75em 0 0em ${primaryColor[100]}, 0em 2.5em 0 0em ${primaryColor[900]},
        -1.8em 1.8em 0 0em ${primaryColor[800]}, -2.6em 0em 0 0em ${primaryColor[700]},
        -1.8em -1.8em 0 0em ${primaryColor[600]};
    }
    62.5% {
      box-shadow: 0em -2.6em 0em 0em ${primaryColor[600]}, 1.8em -1.8em 0 0em ${primaryColor[400]},
        2.5em 0em 0 0em ${primaryColor[300]}, 1.75em 1.75em 0 0em ${primaryColor[200]},
        0em 2.5em 0 0em ${primaryColor[100]}, -1.8em 1.8em 0 0em ${primaryColor[900]}, -2.6em 0em 0 0em ${primaryColor[800]},
        -1.8em -1.8em 0 0em ${primaryColor[700]};
    }
    75% {
      box-shadow: 0em -2.6em 0em 0em ${primaryColor[700]}, 1.8em -1.8em 0 0em ${primaryColor[600]},
        2.5em 0em 0 0em ${primaryColor[400]}, 1.75em 1.75em 0 0em ${primaryColor[300]},
        0em 2.5em 0 0em ${primaryColor[200]}, -1.8em 1.8em 0 0em ${primaryColor[100]}, -2.6em 0em 0 0em ${primaryColor[900]},
        -1.8em -1.8em 0 0em ${primaryColor[800]};
    }
    87.5% {
      box-shadow: 0em -2.6em 0em 0em ${primaryColor[800]}, 1.8em -1.8em 0 0em ${primaryColor[700]},
        2.5em 0em 0 0em ${primaryColor[600]}, 1.75em 1.75em 0 0em ${primaryColor[400]},
        0em 2.5em 0 0em ${primaryColor[300]}, -1.8em 1.8em 0 0em ${primaryColor[200]},
        -2.6em 0em 0 0em ${primaryColor[100]}, -1.8em -1.8em 0 0em ${primaryColor[900]};
    }
`;

export const LoadingPage = styled(Stack)(({ theme }) => ({
  height: '100vh',
  width: '100%',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: theme.palette.neutralLight[25],
}));

export const SpinLoader = styled('div')({
  borderRadius: '50%',
  height: '1em',
  position: 'relative',
  width: '1em',
  animation: `${rotate} 1.1s infinite ease`,
});
