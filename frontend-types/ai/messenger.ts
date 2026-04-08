export type MessagesResponse = {messages: Message[]};

export type Message = {
  type: MessageType;
  text: string;
};

export enum MessageType {
  TEXT = 'text',
  OPEN_CHAT = 'open_chat',
}

export interface MessengerElement extends HTMLElement {
  setQueryParameters: Function;
  renderCustomCard: Function;
  renderCustomText: (text: string, agentMessage: boolean) => void;
  sendRequest: (
    requestType: 'query' | 'event',
    message: string
  ) => Promise<void>;
}

export interface MessengerBubble extends HTMLElement {
  openChat: () => void;
}

export type MessengerContext = {
  type: 'engage' | 'deal';
  deal_id: number;
  company_id: number;
};
