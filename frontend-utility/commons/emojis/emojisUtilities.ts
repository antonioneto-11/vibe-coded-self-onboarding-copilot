import {SearchIndex} from 'emoji-mart';

export type EmojiPickerEvent = {
  id: string;
  keywords: string[];
  name: string;
  native: string;
  shortcodes: string;
};

export type Emoji = {
  id: string;
  keywords: string[];
  name: string;
  skins: Skin[];
};

export type Skin = {
  native: string;
  shortcodes: string;
};

export const getEmojis = async (text: string) => {
  const emojiIndex = await SearchIndex.search(text);
  return emojiIndex;
};
