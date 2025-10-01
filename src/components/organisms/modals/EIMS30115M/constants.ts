export enum ETabName {
  error = 0,
  warning = 1,
}
export const mappingTabProps = (index: number, tab: number) => {
  return {
    id: `mapping-message-tab-${index}`,
    'aria-controls': `mapping-message-tab-${index}`,
    disableRipple: true,
  };
};
