import {columnsArrangementStore} from 'Store/common/ColumnArrangementStore';
import {alerts} from 'Store/globalStore';

declare global {
  interface Navigator {
    msSaveBlob?: (blob: unknown, defaultName?: string) => boolean;
  }
}

export const handlerExport = async (
  event: CustomEvent,
  exportFunction: Function
): Promise<void> => {
  try {
    await exportFunction(
      event.detail.type,
      event.detail.filtered,
      columnsArrangementStore.getColumnLabels(),
      columnsArrangementStore.getColumnKeys()
    );
  } catch (_error) {
    alerts.add('danger', 'An error ocurred while generating the export.');
  }
};

export type TotalData = {
  id?: number;
  email?: string;
  first_name?: string;
  last_name?: string;
  tags?: string;
};

export type ErrorRow = {
  file_name: string;
  status: string;
};

type AnyExport = {
  [key: string]: unknown;
};

export const exportGenerator = (
  totalData: Array<TotalData | ErrorRow | AnyExport>,
  actualHeaderKey: string[],
  headerToShow: Array<string>,
  name: string,
  type: string
): void => {
  const data = totalData || null;
  if (data === null || !data.length) {
    return null;
  }
  const fileName = `${name}.${type}`;
  const columnDelimiter = ',';
  const lineDelimiter = type === 'csv' ? '\n' : '\r\n';
  const keys = headerToShow;
  let result = '';
  result += keys.join(columnDelimiter);
  result += lineDelimiter;

  data.forEach(item => {
    let ctr = 0;
    actualHeaderKey.forEach(key => {
      if (ctr > 0) result += columnDelimiter;
      if (Array.isArray(item[key])) {
        const arrayItem =
          item[key] && item[key].length > 0 ? `"${item[key].join(',')}"` : '-';
        result += arrayItem;
      } else if (typeof item[key] === 'string') {
        const strItem = item[key] ? `"${item[key]}"` : '-';
        result += strItem ? strItem.replace(/\s{2,}/g, ' ') : strItem;
      } else {
        const strItem = `${item[key]}`;
        result += strItem ? strItem.replace(/,/g, '') : strItem;
      }
      ctr++;
    });
    result += lineDelimiter;
  });

  if (result === null) return;

  const blob = new Blob([result]);
  if (navigator.msSaveBlob) {
    navigator.msSaveBlob(blob, fileName);
  } else {
    const link = document.createElement('a');
    if (/iPhone|iPad|iPod/i.exec(navigator.userAgent)) {
      link.href = `data:text/csv;charset=utf-8, ${encodeURI(result)}`;
      link.target = '_blank';
      link.rel = 'noopener';
      link.download = fileName;
    } else {
      if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', fileName);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
      }
    }
    link.click();
    document.body.removeChild(link);
  }
};
