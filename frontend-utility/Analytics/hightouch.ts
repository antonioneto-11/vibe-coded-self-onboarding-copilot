/**
 * Checks if Hightouch is loaded and available
 */
const isHightouchLoaded = (): boolean => {
  if (typeof window === 'undefined') {
    return false;
  }

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    typeof (window as any).htevents !== 'undefined' &&
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    typeof (window as any).htevents.track === 'function'
  );
};

/**
 * Tracks an event using Hightouch
 *
 * @param eventName - The name of the event to track
 * @param properties - Optional properties to attach to the event
 */
export const trackEvent = (
  eventName: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  properties?: Record<string, any>
): void => {
  try {
    if (!isHightouchLoaded()) {
      return;
    }

    window.htevents?.track(eventName, properties);
  } catch (error) {
    console.error('Error tracking Hightouch event:', error);
  }
};

/**
 * Identifies a user with Hightouch
 *
 * @param userId - The user ID to identify
 * @param traits - Optional user traits
 */
export const identifyUser = (
  userId: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  traits?: Record<string, any>
): void => {
  try {
    if (!isHightouchLoaded()) {
      return;
    }

    window.htevents?.identify(userId, traits);
  } catch (error) {
    console.error('Error identifying user with Hightouch:', error);
  }
};

let failedAnonIdLoad = false;

/**
 * Identifies a user with Hightouch
 */
export const anonymousId = async (): Promise<string> => {
  return new Promise(resolve => {
    const startTime = Date.now();
    const interval = 100;
    const timeout = 1000;

    const checkUser = () => {
      if (!isHightouchLoaded()) {
        resolve('');
      } else if (failedAnonIdLoad && !window.htevents.user) {
        resolve('');
      } else if (window.htevents.user) {
        resolve(window.htevents.user().anonymousId());
      } else if (Date.now() - startTime >= timeout) {
        failedAnonIdLoad = true;
        console.error(
          new Error(`Timeout waiting for Hightouch ID (after ${timeout}ms)`)
        );
        resolve('');
      } else {
        setTimeout(checkUser, interval);
      }
    };

    checkUser();
  });
};
