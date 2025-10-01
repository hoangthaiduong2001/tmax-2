import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const useClearLocationState = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    navigate(pathname, { replace: true }); //Clear state for prevent reload
  }, []);
};

export default useClearLocationState;
