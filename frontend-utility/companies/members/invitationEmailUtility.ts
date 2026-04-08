import {invitationEmailStore} from 'Store/engage/issuer/Member/InvitationEmailStore';
import {get} from 'svelte/store';
import type {ToolbarOptions} from 'Utility/editor/editor';

export const toolbarOptions: ToolbarOptions = [
  [{header: '1'}, {header: '2'}, 'blockquote', 'link'],
  [{list: 'ordered'}, {list: 'bullet'}, {indent: '-1'}, {indent: '+1'}],
  ['bold', 'italic', 'underline', 'strike'],
  [{align: []}],
  ['clean'],
];

export const createUpdate = (body: string): void => {
  invitationEmailStore.set({
    ...get(invitationEmailStore),
    body,
  });
};
