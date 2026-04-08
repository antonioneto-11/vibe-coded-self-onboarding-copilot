<script lang="ts">
  import {createEventDispatcher, onMount} from 'svelte';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import TextArea from 'Components/Common/FormManager/TextArea.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import Circles from 'Components/Common/Modal/GreenCircles.svelte';
  import Button from 'Components/shared/Button/Button.svelte';
  import {ButtonColorScheme, ButtonVariant} from 'Types/shared/Button';
  import Icon from './icons/MessageIcon.svelte';
  import {createRequest} from 'Utility/assistance/createRequest';
  import {alerts} from 'Store/globalStore';
  import * as yup from 'yup';

  const schema = yup.object().shape({
    description: yup
      .string()
      .required('Description is required')
      .max(300, 'Description is too long'),
  });

  export let isOpen = false;

  const dispatchEvent = createEventDispatcher();
  const formId: string = 'get-in-touch-modal-form';

  let description: string = '';
  let isValid: boolean;
  let isLoading: boolean = false;

  onMount(() => {
    isValid = false;
  });

  $: isValid = description.length !== 0;

  const closeModal = () => {
    dispatchEvent('close');
    description = '';
  };

  const sendRequest = async () => {
    isLoading = true;

    try {
      await createRequest({description: description});

      alerts.add(
        'success',
        'Onboarding request successfully sent.',
        true,
        true
      );
    } catch (error) {
      alerts.add('danger', error, true, true);
    }

    isLoading = false;
    closeModal();
  };
</script>

<Modal centered close={closeModal} {isOpen}>
  <div slot="title" class="title">
    <Circles>
      <Icon />
    </Circles>
    Get assistance
  </div>
  <div slot="content">
    <p class="text">
      Please fill out a request for assistance in the field below
    </p>
    <div class="form">
      <Form
        id={formId}
        {schema}
        bind:valid={isValid}
        initialValues={{
          description: '',
        }}
      >
        <TextArea
          name="description"
          bind:value={description}
          maxlength={300}
          rows={6}
          placeholder="Enter a description..."
          isFocused={false}
        />
        <p class="text characters">{description.length}/300</p>
      </Form>
    </div>
    <div class="button-group">
      <Button
        colorScheme={ButtonColorScheme.GRAY}
        variant={ButtonVariant.OUTLINE}
        fullWidth
        on:click={closeModal}
      >
        Cancel
      </Button>
      <Button
        fullWidth
        form={formId}
        disabled={!isValid || isLoading}
        on:click={sendRequest}>Send request</Button
      >
    </div>
  </div>
</Modal>

<style lang="scss">
  .title {
    font-size: 1.125rem;
    font-weight: 500;
  }

  .text {
    font-size: 0.875rem;
    margin-bottom: 1.25rem;
    color: #667085;
  }

  .characters {
    margin-bottom: 2rem;
  }

  .button-group {
    display: flex;

    & > :global(*) + :global(*) {
      margin-left: 0.75rem;
    }
  }

  :global(.form-group) {
    margin-bottom: 0.375rem;
  }

  :global(.form-control) {
    resize: none;
    border: 1px solid #d0d5dd;
    box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
  }
</style>
