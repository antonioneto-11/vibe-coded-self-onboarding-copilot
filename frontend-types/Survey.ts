interface SurveyQuestion {
  type: string;
  name: string;
  title?: string;
  choices?: string[];
  validators?: Validator[];
}

interface SurveyPage {
  name: string;
  elements: SurveyQuestion[];
}

export interface SurveySchema {
  title?: string;
  description?: string;
  pages?: SurveyPage[];
}

interface SurveyValidator {
  type: string;
  text?: string;
  [key: string]: unknown;
}

interface NumericValidator extends SurveyValidator {
  type: 'numeric';
  minValue?: number;
  maxValue?: number;
}

interface TextValidator extends SurveyValidator {
  type: 'text';
  minLength?: number;
  maxLength?: number;
  allowDigits?: boolean;
}

interface ExpressionValidator extends SurveyValidator {
  type: 'expression';
  expression: string;
}

type Validator = NumericValidator | TextValidator | ExpressionValidator;
