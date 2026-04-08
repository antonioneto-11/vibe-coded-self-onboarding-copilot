export const ensureProperCheckmarkFormat = (line: string): string => {
  if (!line.trim()) return line;
  if (line.startsWith('✓ ')) return line;
  if (line.startsWith('✓')) return '✓ ' + line.substring(1);
  return '✓ ' + line;
};

export const dispatchInputEvent = (textareaElement: HTMLTextAreaElement) => {
  textareaElement.dispatchEvent(new Event('input'));
};

export const updateTextareaValue = (
  textareaElement: HTMLTextAreaElement,
  newValue: string,
  cursorPos: number
) => {
  textareaElement.value = newValue;
  textareaElement.selectionStart = textareaElement.selectionEnd = cursorPos;
  setTimeout(() => dispatchInputEvent(textareaElement), 0);
};

export const addNewCheckmarkLine = (textareaElement: HTMLTextAreaElement) => {
  const {selectionStart, value} = textareaElement;
  const newValue =
    value.slice(0, selectionStart) + '\n✓ ' + value.slice(selectionStart);
  updateTextareaValue(textareaElement, newValue, selectionStart + 3);
};

export const handleDescriptionKeydown = (
  event: KeyboardEvent,
  textareaElement: HTMLTextAreaElement,
  setLastKeyPressed: (key: string) => void
) => {
  setLastKeyPressed(event.key);

  if (event.key === 'Enter') {
    event.preventDefault();
    addNewCheckmarkLine(textareaElement);
  }
};

export const handleDescriptionFocus = (
  textareaElement: HTMLTextAreaElement
) => {
  if (!textareaElement.value.trim()) {
    updateTextareaValue(textareaElement, '✓ ', 2);
  }
};

export const handleDescriptionFocusOut = (
  textareaElement: HTMLTextAreaElement
) => {
  const cleanedLines = textareaElement.value
    .split('\n')
    .filter(line => line.trim() && line.trim() !== '✓' && line.trim() !== '✓ ')
    .join('\n');

  if (cleanedLines !== textareaElement.value) {
    textareaElement.value = cleanedLines;
    dispatchInputEvent(textareaElement);
  }
};

export const handleDescriptionInput = (
  textareaElement: HTMLTextAreaElement,
  lastKeyPressed: string
) => {
  if (lastKeyPressed === 'Backspace') return;

  const {selectionStart, value} = textareaElement;

  const textBeforeCursor = value.slice(0, selectionStart);
  const currentLineStart = textBeforeCursor.lastIndexOf('\n') + 1;
  const nextLineBreak = value.indexOf('\n', currentLineStart);
  const currentLine = value.slice(
    currentLineStart,
    nextLineBreak > -1 ? nextLineBreak : value.length
  );

  if (!currentLine.trim()) return;

  if (!currentLine.startsWith('✓ ')) {
    const formattedLine = ensureProperCheckmarkFormat(currentLine);
    if (formattedLine !== currentLine) {
      const addedChars = formattedLine.length - currentLine.length;
      const newValue =
        value.slice(0, currentLineStart) +
        formattedLine +
        value.slice(currentLineStart + currentLine.length);

      updateTextareaValue(
        textareaElement,
        newValue,
        selectionStart + addedChars
      );
    }
  }
};
