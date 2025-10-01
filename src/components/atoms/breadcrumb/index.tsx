import { BreadcrumbWrapper, StyledNavLink } from '@/components/atoms/breadcrumb/styled';
import { PageTitleType } from '@/components/molecules/pageTitle/type';

import { BreadcrumbSeparateIcon } from '@/assets/icons';

const Breadcrumb = ({ breadcrumbs }: Pick<PageTitleType, 'breadcrumbs'>) => {
  return (
    <BreadcrumbWrapper separator={<BreadcrumbSeparateIcon />}>
      <StyledNavLink to={'/dashboard'}>Home</StyledNavLink>
      {breadcrumbs.map((breadcrumbItem, idx) => {
        const isLastItem = idx === breadcrumbs.length - 1;

        if (isLastItem) {
          return <div key={idx}>{breadcrumbItem.title}</div>;
        }

        return (
          <StyledNavLink
            key={idx}
            to={breadcrumbItem.path.startsWith('/') ? breadcrumbItem.path : '/' + breadcrumbItem.path}
          >
            {breadcrumbItem.title}
          </StyledNavLink>
        );
      })}
    </BreadcrumbWrapper>
  );
};

export default Breadcrumb;
