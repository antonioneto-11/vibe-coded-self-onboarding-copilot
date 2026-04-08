<script lang="ts">
  import {Modal} from 'Catalyst/components/Modal';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import {TextInput} from 'Catalyst/components/TextInput';
  import {Button} from 'Catalyst/components/Button';
  import * as yup from 'yup';
  import {writable, type Writable} from 'svelte/store';
  import {FormControl} from 'Catalyst/components/FormControl';
  import {createEventDispatcher} from 'svelte';

  export let open: boolean;
  export let isLoading: boolean = false;

  const dispatch = createEventDispatcher();
  let valid = false;

  export let templateName = '';
  let errorList: Writable<Object> = writable({});

  const save = async () => {
    dispatch('save', {templateName});
  };

  const validationSchema = yup.object().shape({
    templateName: yup.string().required().label('Template name'),
  });
</script>

<Form
  on:submit={save}
  id="save-as-new-template"
  schema={validationSchema}
  bind:errorList
  bind:valid
>
  <Modal
    bind:open
    size="xs"
    title="Save as new template"
    data-testid="save-as-new-template-modal"
  >
    <svelte:fragment slot="body">
      <div class="content">
        <div class="input-field">
          <FormControl forName="templateName">
            <span class="input-label">Template name</span>
            <TextInput
              bind:value={templateName}
              id="template-name"
              name="templateName"
              invalid={$errorList['templateName']}
            />
          </FormControl>
        </div>
      </div>
    </svelte:fragment>
    <svelte:fragment slot="footer">
      <Button
        label="Save"
        type="submit"
        size="md"
        disabled={isLoading || !valid}
        data-testid="save-as-new-template-save-button"
      />
    </svelte:fragment>
  </Modal>
</Form>

<style lang="scss">
  .content {
    display: flex;
    padding: 1.5rem;
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
    align-self: stretch;
  }

  .input-field {
    display: flex;
    flex-direction: column;
    gap: 0.375rem;
    align-self: stretch;
  }

  .input-label {
    color: #344054;
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.25rem;
  }
</style>
