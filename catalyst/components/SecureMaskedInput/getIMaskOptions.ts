import type {FactoryOpts} from 'imask';

const REPLACEABLE_CHARACTERS = ['0', 'a', '*'];
const SECURITY_CHARACTER = '•';

// This function is used to generate the imask options for the SecureMaskedInput component.
// We need to update the mask and replace it with a custom unmasking character depending on the value
// and the caret position and detect if the user is erasing the value.

export const useSecureMask = (displayValue: string) => {
  let previousLength = displayValue?.length;

  const getIMaskOptions = (
    mask: string,
    displayValue: string,
    isSecure: boolean,
    hideLastChar: boolean,
    caretPosition: number
  ): FactoryOpts => {
    const isErasing = displayValue?.length < previousLength;
    previousLength = displayValue?.length;
    const indices = REPLACEABLE_CHARACTERS.map(char =>
      mask.indexOf(char)
    ).filter(index => index !== -1);

    // Get the character that appears first
    const earliestIndex = Math.min(...indices);
    let replacementCharMask = mask[earliestIndex];

    const updatedMask = mask
      .split('')
      .map((char, i) => {
        if (
          i === caretPosition - 1 &&
          REPLACEABLE_CHARACTERS.includes(char) &&
          !isErasing &&
          !hideLastChar
        ) {
          replacementCharMask = char;
          return 'X';
        }
        return char;
      })
      .join('');

    return {
      mask: updatedMask,
      definitions: {
        X: {
          displayChar: null,
          mask: replacementCharMask,
        },
      },
      displayChar: isSecure ? SECURITY_CHARACTER : null,
      eager: 'remove',
      overwrite: true,
    };
  };

  return getIMaskOptions;
};
