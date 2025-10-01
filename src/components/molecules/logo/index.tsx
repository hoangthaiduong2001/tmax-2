import { NavLink } from 'react-router-dom';

import { LogoWrapper } from '@/components/organisms/sidebar/styled';

import logo from '@/assets/images/AnyMessageLogo.svg';

const Logo = () => {
  return (
    <LogoWrapper>
      <NavLink to="/dashboard">
        <img
          src={logo}
          alt="logo"
        />
      </NavLink>
    </LogoWrapper>
  );
};

export default Logo;
