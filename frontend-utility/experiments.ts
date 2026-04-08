import {
  experimentStore,
  type Experiments,
  type Alternatives,
  type ExperimentsKeys,
  type ExperimentPayload,
} from 'Store/experimentStore';
import {get} from 'svelte/store';
import {ApiTarget} from 'Types/api';
import api from 'Utility/api';
import {snakeCaseKeys} from 'Utility/commons/transformKeys';

export const getSessionId = () => {
  const savedSessionId = localStorage.getItem(
    'dealmaker:experiments:sessionId'
  );
  if (savedSessionId) {
    return savedSessionId;
  }

  const sessionId = crypto.randomUUID();
  localStorage.setItem('dealmaker:experiments:sessionId', sessionId);
  return sessionId;
};

export const experimentValue = (experiment: ExperimentsKeys): Alternatives => {
  return get(experimentStore)[experiment];
};

export const loadExperiments = async (
  experiments: ExperimentPayload[]
): Promise<void> => {
  try {
    const payload = {
      experiments: experiments.map(experiment => {
        return snakeCaseKeys(experiment);
      }),
    };

    const url = 'experiments';
    const response = (await api.postJson(ApiTarget.V1, url, payload, null, {
      anonymous: true,
    })) as Experiments[];

    experimentStore.set({...get(experimentStore), ...response});
  } catch (error) {
    experimentStore.set([]);
    throw new Error(`Error fetching Experiments: ${error}`);
  }
};
