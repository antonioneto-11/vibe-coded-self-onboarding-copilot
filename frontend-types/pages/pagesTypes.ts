export type Page = {
  id?: number;
  name?: string;
  draftJsonContent?: string;
  jsonContent?: string;
  htmlContent?: string;
  pageableType?: string;
  pageableId?: number;
  pageTemplateId?: number;
  customizedFromEditor?: boolean;
  createdAt?: string;
  updatedAt?: string;
  validationErrors?: string;
  isDefault?: boolean;
};

export type PageResponse = {
  id: number;
  name: string;
  draft_json_content: string;
  json_content: string;
  html_content: string;
  pageable_type: string;
  pageable_id: number;
  page_template_id: number;
  created_at: string;
  updated_at: string;
};
