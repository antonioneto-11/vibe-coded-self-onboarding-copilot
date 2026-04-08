import * as yup from 'yup';

export const codeSchema = yup.object().shape({
  codeInput0: yup.string().required(),
  codeInput1: yup.string().required(),
  codeInput2: yup.string().required(),
  codeInput3: yup.string().required(),
  codeInput4: yup.string().required(),
  codeInput5: yup.string().required(),
});
