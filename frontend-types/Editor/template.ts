type Template = {
  id?: string;
  name?: string;
  thumbnail?: string;
};

export type TemplateList = Template[];

type TemplateSection = {
  label: string;
  section: string;
};

export type TemplateSections = TemplateSection[];

export type TemplateListResponse = {
  private: TemplateList;
  public: TemplateList;
};

export type TemplateContent = {
  htmlContent?: string;
  jsonContent?: string;
};
