import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import type {Incident, TimelineEvent} from './types';

const BASE_PATH = 'api/engines/incident_dashboard';

export const listIncidents = (params?: {
  status?: string;
  start_date?: string;
  end_date?: string;
}) => {
  const query = new URLSearchParams();
  if (params?.status) query.set('status', params.status);
  if (params?.start_date) query.set('start_date', params.start_date);
  if (params?.end_date) query.set('end_date', params.end_date);
  const queryString = query.toString();
  return api.getJson<Incident[]>(
    ApiTarget.V1,
    `${BASE_PATH}/incidents${queryString ? `?${queryString}` : ''}`
  );
};

export const getIncident = (uuid: string) =>
  api.getJson<Incident>(ApiTarget.V1, `${BASE_PATH}/incidents/${uuid}`);

export const createIncident = (fields: {summary: string; severity?: string}) =>
  api.postJson<Incident>(ApiTarget.V1, `${BASE_PATH}/incidents`, fields);

export const updateIncident = (uuid: string, fields: object) =>
  api.patchJson<Incident>(
    ApiTarget.V1,
    `${BASE_PATH}/incidents/${uuid}`,
    fields
  );

export const closeIncident = (uuid: string) =>
  api.putJson<Incident>(
    ApiTarget.V1,
    `${BASE_PATH}/incidents/${uuid}/close`,
    {}
  );

export const createTimelineEvent = (uuid: string, fields: object) =>
  api.postJson<TimelineEvent>(
    ApiTarget.V1,
    `${BASE_PATH}/incidents/${uuid}/timeline_events`,
    fields
  );
