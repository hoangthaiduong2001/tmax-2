import { utils, writeFile } from 'xlsx';

import { IPlainObject } from '@/types/common';

type TConfig = {
  fileName?: string;
  sheetName?: string;
  headerRowIndex?: number;
};

export const exportExcel = (data: IPlainObject[], headers: string[], configs?: TConfig) => {
  const { fileName = 'Data_Export.xlsx', sheetName = 'Sheet1', headerRowIndex = 0 } = configs || {};
  const workbook = utils.book_new();
  const worksheet = utils.json_to_sheet(data);

  utils.sheet_add_aoa<string>(worksheet, [headers], { origin: `A${headerRowIndex} + 1` });
  utils.book_append_sheet(workbook, worksheet, sheetName);

  // Write the workbook to a file
  writeFile(workbook, fileName);
};

export const handleDownloadFile = (content: Blob, filename: string, type = 'application/vnd.ms-excel') => {
  const blob = new Blob([content], { type });
  const a = document.createElement('a');
  a.href = window.URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};
