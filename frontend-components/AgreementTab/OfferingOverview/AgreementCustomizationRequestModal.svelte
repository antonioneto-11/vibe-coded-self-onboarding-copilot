<script lang="ts">
  import InfoCircle from 'Components/Common/icons/InfoCircle.svelte';
  import RightArrow from 'Components/Common/icons/RightArrow.svelte';
  import Circles from 'Components/Common/Modal/GreenCircles.svelte';
  import Icon from 'Components/Common/icons/MessageIcon.svelte';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import TextArea from 'Components/Common/FormManager/TextArea.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import Button from 'Components/shared/Button/Button.svelte';
  import {ButtonColorScheme, ButtonVariant} from 'Types/shared/Button';
  import api from 'Utility/api';
  import {alerts} from 'Store/globalStore';
  import {ApiTarget} from 'Types/api';
  import * as yup from 'yup';
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';

  const validationSchema = yup.object().shape({
    text: yup.string().required('Message is required'),
  });

  const FORM_ID: string = 'agreement-change-request-modal-form';

  let isOpen: boolean = false;
  let text: string = '';
  let isValid: boolean = false;
  let isLoading: boolean = false;

  const toggleModal = () => {
    isOpen = !isOpen;
  };

  const handleSubmit = async () => {
    isLoading = true;

    const response = await api.post(
      ApiTarget.Internal,
      `deals/${$offeringDetailsStore.id}/agreements/customization_request`,
      {
        body: JSON.stringify({text}),
        headers: {'Content-Type': 'application/json'},
      }
    );

    if (response?.ok) {
      alerts.add(
        'success',
        'Customization request successfully sent.',
        true,
        true
      );
    } else {
      const parsedResponse = await response.json();
      alerts.add(
        'danger',
        `Customization request failed with error: ${parsedResponse.error}`,
        true,
        true
      );
    }

    isLoading = false;
    toggleModal();
  };
</script>

<Modal centered close={toggleModal} {isOpen} showDivider={false}>
  <div slot="title">
    <Circles>
      <Icon />
    </Circles>
  </div>
  <div slot="content">
    <div class="form customization-request-form">
      <Form
        id={FORM_ID}
        schema={validationSchema}
        bind:valid={isValid}
        on:submit={handleSubmit}
        initialValues={{
          text: '',
        }}
      >
        <h2 class="title" data-testid="customization-request-modal-title">
          Request customization
        </h2>
        <p class="text">
          Please fill out your specific request for customization in the field
          below
        </p>
        <TextArea
          name="text"
          labelStyle="font-weight: 500; font-size: 0.875rem; line-height: 1.25rem; color: #344054;"
          bind:value={text}
          rows={6}
          isFocused={false}
          data-testid="agreement-change-request-modal-textarea"
        />
      </Form>
    </div>
    <div class="button-group">
      <Button
        colorScheme={ButtonColorScheme.GRAY}
        variant={ButtonVariant.OUTLINE}
        fullWidth
        on:click={toggleModal}
      >
        Cancel
      </Button>
      <Button
        fullWidth
        form={FORM_ID}
        disabled={!isValid}
        {isLoading}
        data-testid="submit-button"
      >
        Send request
      </Button>
    </div>
  </div>
</Modal>

<div
  class="outer-container"
  data-testid="request-changes-banner"
  use:accessibilityClick={toggleModal}
>
  <InfoCircle />
  <div class="banner-text">
    <div>Request customization</div>
    <div class="message">
      Please use the button below to specify if you have any specific
      customizations that you would like us to put in.
    </div>
    <div class="get-in-touch-container">
      <div class="get-in-touch-text">Request now</div>
      <RightArrow />
    </div>
  </div>
</div>

<style lang="scss">
  .outer-container {
    padding: 1rem;
    margin-top: 1rem;
    display: flex;
    border-radius: 16px;
    border: 1px solid #abd6d3;
    background: #fafcfc;
    color: #257a73;
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
  }

  .banner-text {
    margin-left: 0.75rem;
  }

  .message {
    color: #2e9990;
    font-weight: 400;
    margin-bottom: 0.75rem;
  }

  .get-in-touch-container {
    display: flex;
    align-items: center;
    line-height: 0;
  }

  .get-in-touch-text {
    margin-right: 0.5rem;
  }

  .title {
    font-size: 1.125rem;
    font-weight: 500;
  }

  .text {
    font-size: 0.875rem;
    margin-bottom: 1.25rem;
    color: #667085;
  }

  .button-group {
    display: flex;

    & > :global(*) + :global(*) {
      margin-left: 0.75rem;
    }
  }

  .customization-request-form :global(.form-group) {
    margin-bottom: 0.375rem;
  }

  .customization-request-form :global(.form-control) {
    resize: none;
    border: 1px solid #d0d5dd;
    box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
  }
</style>
