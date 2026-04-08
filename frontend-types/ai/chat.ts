export interface Conversation {
  id: number;
  title: string | null;
  deal_id: number | null;
  created_at: string;
  updated_at: string;
}

export interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  metadata: Record<string, unknown> | null;
  rating: number | null;
  created_at: string;
}

export interface ConversationDetail extends Conversation {
  messages: Message[];
}

export interface ExportDates {
  start_date: string;
  end_date: string;
}

export interface ExportStatus {
  id: number;
  state: 'processing' | 'complete' | 'failed';
  download_url?: string;
}
