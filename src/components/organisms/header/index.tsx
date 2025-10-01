import { ReactNode } from 'react';

import { HeaderWrapper } from '@/components/organisms/header/styled';

type PageHeaderType = {
  children: ReactNode;
};

const Header = ({ children }: PageHeaderType) => {
  return <HeaderWrapper>{children}</HeaderWrapper>;
};

export default Header;
