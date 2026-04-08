import {get, writable} from 'svelte/store';
import {
  shortContextsList,
  hasInvestments,
  wholeContext,
} from 'Store/userContextsStore';
import {selectedContext} from 'Store/selectedContextStore';
import {currentUser} from 'Store/currentUserStore';
import type {GetUserContextResponse} from 'Utility/newIssuerNavigation/getUserContext';
import {getUserContext} from 'Utility/newIssuerNavigation/getUserContext';
import {getCurrentUserId} from 'Utility/document';

export const getAllEntities = async (
  userId: number,
  options = {page: 1, shortList: false}
): Promise<void> => {
  const userContext = await getUserContext(userId, options);

  if (options.page === 1) {
    wholeContext.set(userContext);
  } else {
    wholeContext.update(context => ({
      ...userContext,
      contexts: context?.contexts?.concat(userContext.contexts),
    }));
  }
};

const getShortCompaniesList = (): GetUserContextResponse => {
  const fullContext = get(wholeContext);

  let filteredContexts = [...(fullContext?.contexts || [])];

  filteredContexts = filteredContexts.slice(0, 4);
  shortContextsList.set(filteredContexts);

  return {
    ...fullContext,
    contexts: filteredContexts,
  };
};

export async function initializeUserContexts() {
  try {
    if (!get(currentUser)) await currentUser.fetch();

    const user = get(currentUser);
    const context = get(selectedContext);

    await getAllEntities(user?.id, {page: 1, shortList: true});
    const shortCompaniesList = getShortCompaniesList();

    if (
      shortCompaniesList.default &&
      context?.id !== shortCompaniesList.default.id
    ) {
      selectedContext.set(shortCompaniesList.default);
    }

    hasInvestments.set(shortCompaniesList.hasInvestments);
  } catch (error) {
    console.error('Failed to initialize user contexts', error);
  }
}

export function loadFullContextsInBackground(): Promise<void> {
  return new Promise(resolve => {
    const loadFunction = async () => {
      isBackgroundContextsLoading.set(true);
      try {
        const result = await getAllEntities(getCurrentUserId());
        return result;
      } catch (error) {
        console.error('Failed to load full contexts in background', error);
        // Don't reject the promise to prevent unhandled rejections
        // The function should fail silently in the background
        return;
      } finally {
        isBackgroundContextsLoading.set(false);
      }
    };

    const executeLoadFunction = () => {
      loadFunction()
        .then(resolve)
        .catch(() => {
          resolve();
        });
    };

    if ('requestIdleCallback' in window) {
      requestIdleCallback(executeLoadFunction, {timeout: 5000});
    } else {
      // Fallback for browsers that don't support requestIdleCallback
      setTimeout(executeLoadFunction, 1000);
    }
  });
}

export const isBackgroundContextsLoading = writable(false);
