<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
  import {Modal} from 'Catalyst/components/Modal';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import Input from 'Components/Common/FormManager/Input.svelte';
  import {createEventDispatcher} from 'svelte';
  import {templateNameSchema} from 'Utility/ttw/campaignUtility';

  const dispatch = createEventDispatcher();

  export let open: boolean = false;
  export let loading: boolean = false;
  export let templateName: string = '';

  let isValid: boolean = false;

  const onHandleSave = () => {
    if (isValid) {
      dispatch('savetemplate', {templateName});
    }
  };
</script>

<Modal
  bind:open
  size="xs"
  on:close={() => (open = false)}
  title="Save template"
  data-testid="save-template-modal"
>
  <div
    slot="body"
    class="p-6 flex justify-center items-center text-base font-medium leading-6 body-text-color"
  >
    <div class="form-wrapper">
      <Form bind:valid={isValid} schema={templateNameSchema}>
        <label class="input-label" for="campaign-tags">Template name</label>
        <Input
          id="templateName"
          name="templateName"
          placeholder="Template name"
          bind:value={templateName}
        />
      </Form>
    </div>
  </div>
  <div slot="footer" data-testid="save-template-modal-footer">
    <Button
      size="md"
      label="Save template"
      data-testid="save-template-button"
      disabled={loading || !isValid}
      on:click={onHandleSave}
    />
  </div>
</Modal>

<style lang="scss">
  .form-wrapper {
    display: flex;
    width: 100%;

    & :global(form) {
      width: 100%;
    }

    & :global(input) {
      margin-top: 6px;
      width: fit-content;
    }
  }

  .body-text-color {
    color: #475467;
  }

  .input-label {
    font-size: 14px;
    font-weight: 500;
    color: #344054;
    line-height: 20px;
  }
</style>
