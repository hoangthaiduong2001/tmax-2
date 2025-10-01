import { Id, toast, ToastOptions } from 'react-toastify';

import theme from '@/theme';

const notiOptions: ToastOptions = {
  theme: 'colored',
  type: 'default',
  autoClose: 5000,
  position: 'bottom-center',
  style: {
    backgroundColor: theme.palette.neutralDark[800],
    color: theme.palette.neutralLight[0],
    borderRadius: '4px',
  },
};

export const notify = (message: string): Id => {
  try {
    return toast(message, { ...notiOptions });
  } catch (e) {
    console.error('notify.show.fail', e);
    return '';
  }
};
