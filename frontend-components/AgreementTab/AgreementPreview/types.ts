export type HTMLDocument = {
  document_id: number;
  file_name: string;
  html_content: string;
  type: 'HTML';
};

export type PDFDocument = {
  document_id: number;
  file_name: string;
  visitor_name: string;
  href: string;
  type: 'PDF';
};
