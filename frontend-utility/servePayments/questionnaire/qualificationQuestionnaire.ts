import type {Question} from 'Store/servePaymentsStore';
import {answers} from 'Store/servePaymentsStore';

import {ApiTarget} from 'Types/api';

import api from 'Utility/api';

export const newQuestions = (store: Array<Question>) => {
  const questions = store.filter(question => !question.answered);
  return questions.filter(question => {
    if (!question.condition) {
      return true;
    }
    return question.condition && answers.getAnswerByParams(question.condition);
  });
};

export const getInitialQuestions = async (): Promise<Array<Question>> => {
  try {
    const response = await api.get(
      ApiTarget.V1,
      'deals/payment_onboarding/questionnaire/initial_questions'
    );

    if (!response.ok)
      return Promise.reject(
        new Error('Something went wrong. Please try again later.')
      );

    return response.json();
  } catch (_error) {
    return Promise.reject(
      new Error('Something went wrong. Please try again later.')
    );
  }
};
