import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import type {
  Conversation,
  ConversationDetail,
  ExportDates,
  ExportStatus,
  Message,
} from 'Types/ai/chat';

const BASE_PATH = 'ai/conversations';

export const listConversations = async (
  dealId?: number
): Promise<Conversation[]> => {
  const params = dealId !== undefined ? `?deal_id=${dealId}` : '';
  return api.getJson<Conversation[]>(ApiTarget.V1, `${BASE_PATH}${params}`);
};

export const createConversation = async (
  dealId?: number
): Promise<Conversation> => {
  return api.postJson<Conversation>(ApiTarget.V1, BASE_PATH, {
    ...(dealId !== undefined && {deal_id: dealId}),
  });
};

export const getConversation = async (
  id: number
): Promise<ConversationDetail> => {
  return api.getJson<ConversationDetail>(ApiTarget.V1, `${BASE_PATH}/${id}`);
};

export const deleteConversation = async (id: number): Promise<void> => {
  await api.delete(ApiTarget.V1, `${BASE_PATH}/${id}`, {method: 'DELETE'});
};

export const sendMessage = async (
  conversationId: number,
  message: string
): Promise<Message> => {
  return api.postJson<Message>(
    ApiTarget.V1,
    `${BASE_PATH}/${conversationId}/messages`,
    {message}
  );
};

export const rateMessage = async (
  conversationId: number,
  messageId: number,
  rating: 1 | -1
): Promise<Message> => {
  return api.postJson<Message>(
    ApiTarget.V1,
    `${BASE_PATH}/${conversationId}/messages/rate`,
    {
      message_id: messageId,
      rating,
    }
  );
};

export const startExport = async (
  conversationId: number,
  dates?: ExportDates
): Promise<ExportStatus> => {
  return api.postJson<ExportStatus>(
    ApiTarget.V1,
    `${BASE_PATH}/${conversationId}/export`,
    dates ?? {}
  );
};

export const checkExportStatus = async (
  conversationId: number,
  exportId: number
): Promise<ExportStatus> => {
  return api.getJson<ExportStatus>(
    ApiTarget.V1,
    `${BASE_PATH}/${conversationId}/export/${exportId}`
  );
};

export const downloadExportFile = (url: string, filename?: string): void => {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename ?? 'payout_activity_report.xlsx';
  document.body.appendChild(link);
  link.click();
  link.remove();
};
