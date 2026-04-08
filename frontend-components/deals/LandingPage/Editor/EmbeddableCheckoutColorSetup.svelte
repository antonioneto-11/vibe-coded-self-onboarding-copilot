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

  export let dealmakerEmbeddableTargetId: string;

  let open = false;
  let brandColor: string = $whiteLabeling.primary_color;
  let backgroundColor: Background = 'light';
  let editorResolve: ContentResolve = undefined;
  let editorReject = () => {};

  export const openEmbeddableCheckoutColorDialog: OpenDialog = (
    resolve: ContentResolve,
    reject: () => void,
    args: IAddOnResponseHTMLFixed
  ) => {
    [editorResolve, editorReject] = [resolve, reject];
    open = true;
    brandColor =
      args.value.customFields?.brandColorCheckout ||
      $whiteLabeling.primary_color;
    backgroundColor =
      (args.value.customFields?.backgroundColorCheckout as Background) ||
      'light';
  };

  const addBrandColor = () => {
    editorResolve({
      type: 'html',
      value: {
        html: getBlockPreviewTemplate({
          header: 'Embeddable Checkout',
          body: 'This is where the embeddable checkout will show up.',
          icon: 'checkout',
          slug: 'embeddableCheckout',
          id: dealmakerEmbeddableTargetId,
        }),
        customFields: {
          brandColorCheckout: brandColor,
          backgroundColorCheckout: backgroundColor,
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
  data-testid="embeddable-checkout-color-setup-modal"
  title="Save embeddable checkout color"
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
      </Form>
    </div>
  </svelte:fragment>
  <svelte:fragment slot="footer">
    <Button label="Cancel" style="outlined" on:click={() => (open = false)} />
    <Button
      label="Save"
      on:click={() => {
        open = false;
        addBrandColor();
      }}
      {disabled}
    />
  </svelte:fragment>
</Modal>
