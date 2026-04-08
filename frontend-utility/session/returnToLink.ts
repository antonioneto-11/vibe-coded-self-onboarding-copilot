const expiredSession = (): void => {
  window.top.postMessage('expired-session', '*');
};

const sendTo = (returnToUrl: string): void => {
  window.location.href = returnToUrl;
};

export const returnToLink = (iframed: boolean, returnToUrl: string): void => {
  if (iframed) {
    expiredSession();
  } else {
    sendTo(returnToUrl);
  }
};
