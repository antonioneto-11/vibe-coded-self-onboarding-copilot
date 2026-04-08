import {get} from 'svelte/store';
import {magicLinkStore} from 'Store/engage/issuer/ShareholdersStore';

export const deleteTag = async (id: number, tag: string): Promise<void> => {
  await magicLinkStore.deleteTag(id, tag);

  magicLinkStore.removeTagFromList(tag);
};

export const addTag = async (tags: string): Promise<void> => {
  const params = new FormData();

  params.append('tags', tags);
  params.append('authenticity_token', get(magicLinkStore).invitation.token);

  const response = await magicLinkStore.saveTags(
    params,
    get(magicLinkStore).invitation.id
  );

  magicLinkStore.addTagToList(response.data.tags);
};
