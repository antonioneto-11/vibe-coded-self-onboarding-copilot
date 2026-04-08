<script lang="ts">
  import type {SvelteComponentTyped} from 'svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import TextArea from 'Components/Common/Form/TextArea.svelte';
  import {alerts} from 'Store/globalStore';
  import {sendAssistanceEmail} from 'Utility/deals/SelfOnboarding/Setup';
  import {currentUserId} from 'Store/deals/SelfOnboarding/SetupsStore';
  import type {ValidationSchema} from 'Utility/validations/types';

  const validationSchema: ValidationSchema = {
    contactMessage: 'required|label:[message]',
  };

  let isLoading: boolean = false;
  let isOpen: boolean = false;
  let formEl: SvelteComponentTyped;
  let modalEl: SvelteComponentTyped;

  const toggleModal = (state: boolean): void => {
    formEl.resetErrors();
    isOpen = state;
    modalEl.toggleNoScroll();
  };

  const onSubmit = async (event: CustomEvent): Promise<void> => {
    isLoading = true;

    if (event?.detail?.isValid) {
      const body = {
        user_id: $currentUserId,
        contact_message: event?.detail?.data?.['contactMessage'],
      };

      try {
        const response = await sendAssistanceEmail(body);
        alerts.add('success', response.message);
      } catch (error) {
        alerts.add('danger', error.message);
      }

      toggleModal(false);
    }

    isLoading = false;
  };
</script>

<button class="btn btn-info" on:click={() => toggleModal(true)}
  >Get in touch</button
>

<Form {validationSchema} on:submit={onSubmit} bind:this={formEl}>
  <Modal
    centered
    {isOpen}
    close={() => toggleModal(false)}
    id="contactModal"
    class="text-left text-black"
    bind:this={modalEl}
  >
    <div slot="title">
      <h4 class="modal-title text-black" id="modalTitle">
        Contact a Representative
      </h4>
    </div>
    <div slot="content">
      <TextArea
        label="Please enter a message below"
        name="contactMessage"
        rows={5}
      />
    </div>
    <div slot="footer">
      <button
        type="button"
        class="btn btn-link text-neutral"
        on:click={() => toggleModal(false)}>Close</button
      >
      <Button label="Contact Us" class="btn-info" {isLoading} />
    </div>
  </Modal>
</Form>
