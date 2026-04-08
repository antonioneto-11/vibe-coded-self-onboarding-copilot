import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import type {ITheme} from 'survey-core';

export const theme: ITheme = {
  themeName: 'plain',
  colorPalette: 'light',
  isPanelless: true,
  backgroundImage: '',
  backgroundImageFit: 'cover',
  backgroundImageAttachment: 'scroll',
  backgroundOpacity: 1,
  cssVariables: {
    '--sjs-font-size': '16px',
    '--sjs-corner-radius': '8px',
    '--sjs-base-unit': '8px',
    '--sjs-shadow-small': '0px 2px 12px rgba(0, 0, 0, 0.08)',
    '--sjs-shadow-inner': '0px 0px 0px 1px rgba(0, 0, 0, 0.15)',
    '--sjs-border-default': '#E1E1E1',
    '--sjs-border-light': '#E1E1E1',
    '--sjs-general-backcolor': '#ffffff',
    '--sjs-general-backcolor-dark': '#f8f8f8',
    '--sjs-general-backcolor-dim-light': '#ffffff',
    '--sjs-general-backcolor-dim-dark': '#f3f3f3',
    '--sjs-general-forecolor': '#333333',
    '--sjs-general-forecolor-light': '#6B6B6B',
    '--sjs-general-dim-forecolor': '#333333',
    '--sjs-general-dim-forecolor-light': '#6B6B6B',
    '--sjs-secondary-backcolor':
      'var(--dm-primary-color, var(--key-colors-brand-color))',
    '--sjs-secondary-backcolor-light': 'rgba(37, 137, 229, 0.1)',
    '--sjs-secondary-backcolor-semi-light': 'rgba(37, 137, 229, 0.25)',
    '--sjs-secondary-forecolor': '#ffffff',
    '--sjs-secondary-forecolor-light': 'rgba(255, 255, 255, 0.25)',
    '--sjs-shadow-small-reset': '0px 0px 0px 0px rgba(0, 0, 0, 0.15)',
    '--sjs-shadow-medium': '0px 0px 0px 1px rgba(0, 0, 0, 0.1)',
    '--sjs-shadow-large': '0px 8px 16px 0px rgba(0, 0, 0, 0.05)',
    '--sjs-shadow-inner-reset': '0px 0px 0px 0px rgba(0, 0, 0, 0.15)',
    '--sjs-border-inside': 'rgba(0, 0, 0, 0.16)',
    '--sjs-special-red': '#DC2626',
    '--sjs-special-red-light': 'rgba(220, 38, 38, 0.1)',
    '--sjs-special-red-forecolor': '#ffffff',
    '--sjs-special-green': '#19B394',
    '--sjs-special-green-light': 'rgba(25, 179, 148, 0.1)',
    '--sjs-special-green-forecolor': '#ffffff',
    '--sjs-special-blue': '#437FD9',
    '--sjs-special-blue-light': 'rgba(67, 127, 217, 0.1)',
    '--sjs-special-blue-forecolor': '#ffffff',
    '--sjs-special-yellow': '#FF9814',
    '--sjs-special-yellow-light': 'rgba(255, 152, 20, 0.1)',
    '--sjs-special-yellow-forecolor': '#ffffff',
    '--sjs-article-font-xx-large-textDecoration': 'none',
    '--sjs-article-font-xx-large-fontWeight': '700',
    '--sjs-article-font-xx-large-fontStyle': 'normal',
    '--sjs-article-font-xx-large-fontStretch': 'normal',
    '--sjs-article-font-xx-large-letterSpacing': '0',
    '--sjs-article-font-xx-large-lineHeight': '64px',
    '--sjs-article-font-xx-large-paragraphIndent': '0px',
    '--sjs-article-font-xx-large-textCase': 'none',
    '--sjs-article-font-x-large-textDecoration': 'none',
    '--sjs-article-font-x-large-fontWeight': '700',
    '--sjs-article-font-x-large-fontStyle': 'normal',
    '--sjs-article-font-x-large-fontStretch': 'normal',
    '--sjs-article-font-x-large-letterSpacing': '0',
    '--sjs-article-font-x-large-lineHeight': '56px',
    '--sjs-article-font-x-large-paragraphIndent': '0px',
    '--sjs-article-font-x-large-textCase': 'none',
    '--sjs-article-font-large-textDecoration': 'none',
    '--sjs-article-font-large-fontWeight': '700',
    '--sjs-article-font-large-fontStyle': 'normal',
    '--sjs-article-font-large-fontStretch': 'normal',
    '--sjs-article-font-large-letterSpacing': '0',
    '--sjs-article-font-large-lineHeight': '40px',
    '--sjs-article-font-large-paragraphIndent': '0px',
    '--sjs-article-font-large-textCase': 'none',
    '--sjs-article-font-medium-textDecoration': 'none',
    '--sjs-article-font-medium-fontWeight': '600',
    '--sjs-article-font-medium-fontStyle': 'normal',
    '--sjs-article-font-medium-fontStretch': 'normal',
    '--sjs-article-font-medium-letterSpacing': '0',
    '--sjs-article-font-medium-lineHeight': '32px',
    '--sjs-article-font-medium-paragraphIndent': '0px',
    '--sjs-article-font-medium-textCase': 'none',
    '--sjs-article-font-default-textDecoration': 'none',
    '--sjs-article-font-default-fontWeight': '400',
    '--sjs-article-font-default-fontStyle': 'normal',
    '--sjs-article-font-default-fontStretch': 'normal',
    '--sjs-article-font-default-letterSpacing': '0',
    '--sjs-article-font-default-lineHeight': '28px',
    '--sjs-article-font-default-paragraphIndent': '0px',
    '--sjs-article-font-default-textCase': 'none',
    '--sjs-general-backcolor-dim': '#ffffff',
    '--sjs-primary-backcolor':
      'var(--dm-primary-color, var(--key-colors-brand-color))',
    '--sjs-primary-backcolor-dark':
      'var(--dm-primary-color-dark, var(--key-colors-brand-color))',
    '--sjs-primary-backcolor-light': 'rgba(37, 137, 229, 0.1)',
    '--sjs-primary-forecolor': 'var(--dm-text-cta-color, #ffffff)',
    '--sjs-primary-forecolor-light': 'rgba(255, 255, 255, 0.25)',
    '--sjs-questiontitle-color': '#6B6B6B',
    '--sjs-questiontitle-font-size': '14px',
    '--sjs-questiontitle-font-weight': '600',
    '--sjs-editor-background': '#ffffff',
    '--sjs-editor-border-color': '#E1E1E1',
    '--sjs-editor-border-color-hover': '#BFBFBF',
    '--sjs-editor-border-color-focus':
      'var(--dm-primary-color, var(--key-colors-brand-color))',
    '--sjs-editor-placeholder-color': '#BFBFBF',
  },
  header: {
    height: 0,
    mobileHeight: 0,
    inheritWidthFrom: 'survey',
    textAreaWidth: 0,
    backgroundImageFit: 'cover',
    backgroundImageOpacity: 100,
    overlapEnabled: false,
    logoPositionX: 'center',
    logoPositionY: 'middle',
    titlePositionX: 'center',
    titlePositionY: 'middle',
    descriptionPositionX: 'center',
    descriptionPositionY: 'middle',
  },
  headerView: 'advanced',
};

export const fetchCustomForm = async (reservationId: string) => {
  const response = await api.getJson(
    ApiTarget.V1,
    `/ttw/reservations/${reservationId}/custom_form`
  );

  return response;
};

export function transformSurveyData(survey) {
  const resultByTitles = {};

  survey.getAllQuestions().forEach(question => {
    const questionType = question.getType();
    const questionName = question.name;
    const questionTitle = question.title;
    const questionValue = survey.data[questionName];

    if (questionValue === undefined || questionValue === null) {
      return;
    }

    if (questionType === 'multipletext') {
      const transformedItems = {};

      if (question.items && typeof questionValue === 'object') {
        question.items.forEach(item => {
          if (questionValue[item.name] !== undefined) {
            transformedItems[item.title] = questionValue[item.name];
          }
        });
      }

      resultByTitles[questionTitle] = transformedItems;
    } else if (
      ['tagbox', 'checkbox', 'radiogroup', 'dropdown'].includes(questionType)
    ) {
      const choices = question.choices || [];

      if (Array.isArray(questionValue)) {
        const transformedValues = questionValue.map(value => {
          const choice = choices.find(c => c.value === value);
          return choice ? choice.text : value;
        });
        resultByTitles[questionTitle] = transformedValues;
      } else if (questionValue !== undefined) {
        const choice = choices.find(c => c.value === questionValue);
        resultByTitles[questionTitle] = choice ? choice.text : questionValue;
      }
    } else if (questionType === 'matrix') {
      const transformedMatrix = {};
      const rows = question.rows || [];
      const columns = question.columns || [];

      if (typeof questionValue === 'object') {
        Object.keys(questionValue).forEach(rowName => {
          const rowValue = questionValue[rowName];
          const row = rows.find(r => r.value === rowName);

          if (row) {
            const rowText = row.text;

            if (typeof rowValue === 'string') {
              const column = columns.find(c => c.value === rowValue);
              transformedMatrix[rowText] = column ? column.text : rowValue;
            } else {
              transformedMatrix[rowText] = rowValue;
            }
          }
        });
      }

      resultByTitles[questionTitle] = transformedMatrix;
    } else if (
      questionType === 'matrixdropdown' ||
      questionType === 'matrixdynamic'
    ) {
      const transformedMatrix = [];

      if (Array.isArray(questionValue)) {
        questionValue.forEach(rowData => {
          const transformedRow = {};

          Object.keys(rowData).forEach(colName => {
            const cellValue = rowData[colName];
            const column = question.columns.find(c => c.name === colName);
            if (column) {
              transformedRow[column.title || colName] = cellValue;
            }
          });

          transformedMatrix.push(transformedRow);
        });
      }

      resultByTitles[questionTitle] = transformedMatrix;
    } else if (questionType === 'panel' || questionType === 'paneldynamic') {
      resultByTitles[questionTitle] = questionValue;
    } else {
      resultByTitles[questionTitle] = questionValue;
    }
  });

  return resultByTitles;
}
