import {derived, writable} from 'svelte/store';
import api from 'Utility/api';
import {ApiTarget} from './api';
import {alerts} from 'Store/globalStore';
import {camelizeKeys} from 'Utility/commons/transformKeys';
import type {BeeContentDialogsFixed} from '@beefree.io/sdk/types';
import {
  type IMergeTag,
  type IMergeContent,
  type ISpecialLink,
} from '@beefree.io/sdk/types';
import {specialLinks} from 'Store/engage/issuer/CompanyCommunicationsStore';
import {currentCompany} from 'Store/companiesStore';

export enum PageableType {
  TTW_CAMPAIGN = 'TtwCampaign',
  TTW_CAMPAIGN_EMAIL = 'TtwCampaign::Email',
  INVITATION = 'Invitation',
  PLATFORM_EMAIL = 'PlatformEmail',
}

export const isEmptyContent = writable<boolean>(true);

type DataVariables = {
  merge_tags: IMergeTag[];
  special_links: ISpecialLink[];
};

const createMergeTagsStore = () => {
  const mergeTags = writable<IMergeTag[]>([]);

  const {subscribe, set, update} = mergeTags;

  const load = async (
    pageable_type: PageableType,
    kind: string = null
  ): Promise<void> => {
    try {
      let url = `editor/data_variables?pageable_type=${pageable_type}`;

      if (kind) {
        url += `&kind=${kind}`;
      }

      const result = await api.getJson<DataVariables>(ApiTarget.V1, url);

      set(camelizeKeys(result['merge_tags']));
      specialLinks.set(camelizeKeys(result['special_links']));
    } catch (error) {
      alerts.add('danger', error.message, true, true);
    }
  };

  return {
    subscribe,
    set,
    update,
    load,
  };
};

const createMergeContentStore = () => {
  const {subscribe, set, update} = writable<IMergeContent[]>([]);

  const load = async (pageable_type: PageableType): Promise<void> => {
    try {
      const url = `editor/merge_contents?pageable_type=${pageable_type}`;

      const result = await api.getJson<IMergeContent[]>(ApiTarget.V1, url);

      set(result['merge_contents']);
    } catch (error) {
      alerts.add('danger', error.message, true, true);
    }
  };

  return {
    subscribe,
    set,
    update,
    load,
  };
};

export const contentDefaultsStore = derived(
  currentCompany,
  $currentCompany => ({
    general: {
      linkColor: $currentCompany?.primaryColor,
    },
    button: {
      styles: {
        backgroundColor: $currentCompany?.primaryColor,
      },
    },
  })
);

export const mergeTagsStore = createMergeTagsStore();
export const mergeContentsStore = createMergeContentStore();
export const contentDialogsStore = writable<BeeContentDialogsFixed>({});
