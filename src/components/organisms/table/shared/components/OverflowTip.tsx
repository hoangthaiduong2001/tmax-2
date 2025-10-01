import { isValidElement, MutableRefObject, ReactNode, useEffect, useRef, useState } from 'react';

import { Tooltip } from '@mui/material';

import { TableBodyCellWrapper } from '@/components/organisms/table/shared/styled';

type OverflowTipProps = {
  children: ReactNode;
  tooltipTitle?: string;
  hiddenTooltip?: boolean;
};

const OverflowTip = ({ children, tooltipTitle, hiddenTooltip }: OverflowTipProps) => {
  const [width, setWidth] = useState(0);
  const [isOverflowed, setIsOverflowed] = useState<boolean>(false);
  const elementRef = useRef<HTMLDivElement | null>(null) as MutableRefObject<HTMLDivElement>;

  useEffect(() => {
    setIsOverflowed(elementRef.current.scrollWidth > elementRef.current.clientWidth);
  }, [width]);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      setWidth(entries[0].contentRect.width);
    });
    observer.observe(elementRef.current);
    return () => {
      elementRef.current && observer.unobserve(elementRef.current);
    };
  }, []);

  const renderData =
    typeof children !== 'object' ? children : isValidElement(children) ? children : JSON.stringify(children);

  const tooltipTitleDisplay = tooltipTitle || renderData;

  return (
    <Tooltip
      title={tooltipTitleDisplay}
      disableHoverListener={!tooltipTitleDisplay || hiddenTooltip || !isOverflowed}
      disableFocusListener
      disableTouchListener
      followCursor
      placement="bottom-start"
    >
      <TableBodyCellWrapper ref={elementRef}>{renderData}</TableBodyCellWrapper>
    </Tooltip>
  );
};

export default OverflowTip;
