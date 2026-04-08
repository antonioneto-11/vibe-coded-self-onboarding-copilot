<script lang="ts">
  import type {
    IAddOnResponseHTMLFixed,
    BeePluginContentDialogArgs,
  } from '@beefree.io/sdk/types';
  import {Button} from 'Catalyst/components/Button';
  import Modal from 'Catalyst/components/Modal/Modal.svelte';
  import TextInput from 'Catalyst/components/TextInput/TextInput.svelte';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import type {ContentResolve, OpenDialog} from 'Types/Editor/addOns';
  import * as yup from 'yup';
  import {writable} from 'svelte/store';
  import type {Writable} from 'svelte/store';
  import {CustomAddOnId} from 'Types/Editor/addOns';

  let open = false;
  let url: string;
  let editorResolve: ContentResolve = undefined;
  let editorReject = () => {};
  let isFormC = false;

  let errorList: Writable<Object> = writable({});
  let valid: boolean = false;

  const validationSchema = yup.object().shape({
    link: yup.string().url().required().label('Link'),
  });

  export const openLinksDialog: OpenDialog = (
    resolve: ContentResolve,
    reject: () => void,
    args: BeePluginContentDialogArgs<IAddOnResponseHTMLFixed>
  ) => {
    [editorResolve, editorReject] = [resolve, reject];
    url = args.value.customFields?.dmUrl || '';

    isFormC = args.contentDialogId === CustomAddOnId.FORM_C_LINK;

    open = true;
  };

  $: label = isFormC ? 'Form C' : 'Offering Circular';

  const handleSubmit = () => {
    editorResolve({
      type: 'html',
      value: {
        html: `<${'style'}>
                .regulatory-link {
                  color: #1D2939;
                  text-decoration: underline;
                }
              </style>
              <a class="regulatory-link" href="${url}" target="_blank">${label}</a>`,
        customFields: {
          dmUrl: url,
        },
      },
    });
    open = false;
  };

  const handleClose = () => {
    editorReject();
  };

  $: inputLabel = isFormC ? 'Form C Link' : 'Offering Circular Link';
</script>

<Form
  id={'link-setup-form'}
  schema={validationSchema}
  on:submit={handleSubmit}
  validateOnBlur
  initialValues={{
    link: url,
  }}
  bind:errorList
  bind:valid
>
  <Modal
    data-testid="link-setup-modal"
    title="Save link"
    bind:open
    on:close={handleClose}
  >
    <svelte:fragment slot="body">
      <TextInput
        class="m-3.5"
        id="link"
        name="link"
        label={inputLabel}
        invalid={$errorList['link']}
        bind:value={url}
      />
    </svelte:fragment>
    <svelte:fragment slot="footer">
      <Button label="Cancel" style="outlined" on:click={() => (open = false)} />
      <Button label="Save" type="submit" disabled={!valid} />
    </svelte:fragment>
  </Modal>
</Form>
