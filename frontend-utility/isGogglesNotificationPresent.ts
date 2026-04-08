import {getElementById} from 'Utility/document';

export const isGogglesNotificationPresent = () =>
  !!getElementById('goggles-notification');
