export type TimelineEvent = {
  id: number;
  title: string;
  label: string | null;
  label_semantic: string | null;
  created_at: string;
};

export type IncidentUser = {
  id: number;
  full_name: string;
};

export type IncidentSeverity = 'p1' | 'p2' | 'p3' | 'p4';

export type Incident = {
  uuid: string;
  title: string;
  status: string;
  severity: IncidentSeverity | null;
  commander: IncidentUser | null;
  scribe: IncidentUser | null;
  stakeholders: IncidentUser[];
  responders: IncidentUser[];
  users_impacted: number | null;
  google_meet_url: string | null;
  incident_ticket_url: string | null;
  summary: string | null;
  goal: string | null;
  incident_timeline_events: TimelineEvent[];
  created_at: string;
  updated_at: string;
};
