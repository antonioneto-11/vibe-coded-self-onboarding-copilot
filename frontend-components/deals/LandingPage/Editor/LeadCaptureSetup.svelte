<script lang="ts">
  import type {IAddOnResponseHTMLFixed} from '@beefree.io/sdk/types';
  import type {ContentResolve, OpenDialog} from 'Types/Editor/addOns';
  import Modal from 'Catalyst/components/Modal/Modal.svelte';
  import {Button} from 'Catalyst/components/Button';
  import {getBlockPreviewTemplate} from 'Utility/htmlEditor/addOns';
  import ColorPicker from 'Components/Common/Form/ColorPicker.svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import {ToggleSelect} from 'Catalyst/components/ToggleSelect';
  import {whiteLabeling} from 'Store/WhiteLabelStore';
  import type {Background} from 'Catalyst/utility/theme';
  import Input from 'Components/Common/Form/Input.svelte';

  let open = false;
  let brandColor: string = $whiteLabeling.primary_color;
  let backgroundColor: Background = 'light';
  let publicKey: string;
  let listId: string;
  let editorResolve: ContentResolve = undefined;
  let editorReject = () => {};

  const emailService: string = 'klaviyo';

  export const openLeadCaptureDialog: OpenDialog = (
    resolve: ContentResolve,
    reject: () => void,
    args: IAddOnResponseHTMLFixed
  ) => {
    [editorResolve, editorReject] = [resolve, reject];
    open = true;
    brandColor =
      args.value.customFields?.brandColorLeadCapture ||
      $whiteLabeling.primary_color;
    backgroundColor =
      (args.value.customFields?.backgroundColorLeadCapture as Background) ||
      'light';
    publicKey = args.value.customFields?.publicKey;
    listId = args.value.customFields?.listId;
  };

  const addLeadCapture = () => {
    editorResolve({
      type: 'html',
      value: {
        html: getBlockPreviewTemplate({
          header: 'Lead Capture',
          body: 'This is where the lead capture block will show up.',
          icon: 'email',
          slug: 'dmLeadCapture',
        }),
        customFields: {
          brandColorLeadCapture: brandColor,
          backgroundColorLeadCapture: backgroundColor,
          emailService: emailService,
          publicKey: publicKey,
          listId: listId,
        },
      },
    });
  };

  const handleClose = () => {
    editorReject();
  };

  $: disabled = !brandColor;
</script>

<Modal
  data-testid="progress-text-brand-color-setup-modal"
  title="Save brand color"
  size="sm"
  bind:open
  on:close={handleClose}
>
  <svelte:fragment slot="body">
    <div class="p-4">
      <Form>
        <ColorPicker
          customPicker
          bind:value={brandColor}
          label="Brand Color"
          name="brand-color"
          labelClass="text-sm"
        />
        <p>Background Color</p>
        <ToggleSelect
          name="background-color"
          options={[
            {label: 'Light', value: 'light'},
            {label: 'Dark', value: 'dark'},
          ]}
          bind:value={backgroundColor}
        />
        <Input
          name="public-key"
          bind:value={publicKey}
          label="Klaviyo Public Key"
        />
        <Input name="list-id" bind:value={listId} label="Klaviyo List ID" />
      </Form>
    </div>
  </svelte:fragment>
  <svelte:fragment slot="footer">
    <Button label="Cancel" style="outlined" on:click={() => (open = false)} />
    <Button
      label="Save"
      on:click={() => {
        open = false;
        addLeadCapture();
      }}
      {disabled}
    />
  </svelte:fragment>
</Modal>
