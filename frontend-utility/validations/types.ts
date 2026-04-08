export interface ValidatorError {
  [validatorName: string]: {
    error: boolean;
    message?: string;
  };
}

export interface ValidationErrorBody {
  error: boolean;
  fullErrorMessage?: string;
  messages?: Array<ValidatorError>;
}

export interface ValidationError {
  [field: string]: ValidationErrorBody;
}

export type ValidationSchema = {[key: string]: string};

export type Params = string | number;

export type AnyObject = {
  [key: string]: string | number | boolean | AnyObject | File;
};

export type CommonInput = string | number | boolean | object | File;

export type Message<Extra extends Record<string, unknown>> =
  | string
  | ((params: Extra) => unknown)
  | Record<PropertyKey, unknown>;
