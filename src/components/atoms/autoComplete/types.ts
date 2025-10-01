export type AutoCompleteProps = {
  options: AutoCompleteOptionType[];
  onValueChange: (value: string) => void;
};

export type AutoCompleteOptionType = {
  title: string;
  value: string;
};
