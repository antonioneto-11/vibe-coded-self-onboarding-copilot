<script lang="ts">
  import type {IAddOnResponseHTMLFixed} from '@beefree.io/sdk/types';
  import {Button} from 'Catalyst/components/Button';
  import Modal from 'Catalyst/components/Modal/Modal.svelte';
  import TextInput from 'Catalyst/components/TextInput/TextInput.svelte';
  import type {ContentResolve, OpenDialog} from 'Types/Editor/addOns';
  import {getBlockPreviewTemplate} from 'Utility/htmlEditor/addOns';

  let open = false;
  let shortname: string;
  let editorResolve: ContentResolve = undefined;
  let editorReject = () => {};

  export const openCommentsDialog: OpenDialog = (
    resolve: ContentResolve,
    reject: () => void,
    args: IAddOnResponseHTMLFixed
  ) => {
    [editorResolve, editorReject] = [resolve, reject];
    // load current shortname
    shortname = args.value.customFields?.dmPageCommentsShortname || '';
    open = true;
  };

  const addComments = () => {
    editorResolve({
      type: 'html',
      value: {
        html: getBlockPreviewTemplate({
          header: 'Embeddable comments',
          body: 'This is where the Disqus comment section will show up.',
          icon: 'comments',
          slug: 'embeddableComments',
        }),
        customFields: {
          dmPageCommentsShortname: shortname,
        },
      },
    });
  };

  const handleClose = () => {
    editorReject();
  };

  $: disabled = !shortname;
</script>

<Modal
  data-testid="comments-setup-modal"
  title="Save Disqus thread shortname"
  bind:open
  on:close={handleClose}
>
  <svelte:fragment slot="body">
    <TextInput
      class="m-3.5"
      id="disqus-shortname"
      label="Disqus Shortname"
      bind:value={shortname}
    />
  </svelte:fragment>
  <svelte:fragment slot="footer">
    <Button label="Cancel" style="outlined" on:click={() => (open = false)} />
    <Button
      label="Save"
      on:click={() => {
        open = false;
        addComments();
      }}
      {disabled}
    />
  </svelte:fragment>
</Modal>
