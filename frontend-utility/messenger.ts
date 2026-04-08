import type {MessengerElement, MessengerBubble} from 'Types/ai/messenger';

type MessengerResponse = {
  status: boolean;
  message: string;
  attributes?: {
    messengerElement?: MessengerElement;
    messengerBubble?: MessengerBubble;
  };
};

export const sentEvent = async (
  eventName: string
): Promise<MessengerResponse> => {
  try {
    const {status, message, attributes} = messenger();
    if (!status) return {status, message};

    const {messengerElement, messengerBubble} = attributes;

    messengerBubble.openChat();
    await messengerElement.sendRequest('event', eventName);

    return {status: true, message: 'Event sent'};
  } catch (e) {
    return {status: false, message: e};
  }
};

export const messenger = (): MessengerResponse => {
  const messengerElement: MessengerElement =
    document.querySelector('df-messenger');
  const messengerBubble: MessengerBubble = document.querySelector(
    'df-messenger-chat-bubble'
  );

  if (!messengerElement || !messengerBubble)
    return {status: false, message: 'Messenger not found'};

  return {
    status: true,
    message: 'Messenger found',
    attributes: {messengerElement, messengerBubble},
  };
};
