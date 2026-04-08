<script lang="ts">
  import Form from 'Components/Common/FormManager/Form.svelte';
  import {Button} from 'Catalyst/components/Button';
  import {TextInput} from 'Catalyst/components/TextInput';
  import PhoneInputV2 from 'Catalyst/components/PhoneInput/PhoneInputV2.svelte';
  import {FormControl} from 'Catalyst/components/FormControl';

  import {InputFieldOption} from 'Types/leadCapture/leadCaptureTypes';
  import {validationSchema} from 'Store/leadCapture/leadCaptureStore';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {writable} from 'svelte/store';
  import type {Writable} from 'svelte/store';
  import type {CssColor, Background} from 'Catalyst/utility/theme';
  import {getPostLead, type EmailService} from './utils/postLead';
  import {intlTelInputCssLoaded} from 'Store/embedded/embeddedFlowStore';

  export let dealId: string;
  export let buttonText: string;
  export let nameField: InputFieldOption = InputFieldOption.None;
  export let phoneField: InputFieldOption = InputFieldOption.None;
  export let brandColor: CssColor;
  export let backgroundColor: Background = 'light';
  export let emailService: EmailService;
  export let publicKey: string;
  export let listId: string;

  let valid: boolean = false;
  let isLoading: boolean = false;
  let isSuccess: boolean = false;
  let isError: boolean = false;

  const formData = {
    email: '',
    name: '',
    phone: '',
  };

  const postLead = getPostLead(emailService, {
    key: publicKey,
    listId: listId,
  });

  const handleSubmit = async (): Promise<void> => {
    try {
      isError = false;
      isSuccess = false;
      isLoading = true;
      await postLead(formData);
      isSuccess = true;
    } catch (error) {
      console.error(error);
      isError = true;
    } finally {
      isLoading = false;
    }
  };
  let errorList: Writable<Object> = writable({});

  const background = backgroundColor as CssColor;
</script>

<Form
  id="lead-capture"
  schema={validationSchema(nameField, phoneField)}
  bind:errorList
  bind:valid
  on:submit={handleSubmit}
>
  <CatalystApp {brandColor} backgroundColor={background}>
    <div class="input-container bg-[var(--palettes-background-0)]">
      <div class="input-field">
        {#if nameField !== InputFieldOption.None}
          <FormControl forName="name">
            <TextInput
              name="name"
              invalid={!!$errorList['name']}
              id="lead-capture-name"
              placeholder="Your Full Name"
              bind:value={formData.name}
              required={nameField === InputFieldOption.Required}
            />
          </FormControl>
        {/if}
        {#if phoneField !== InputFieldOption.None && $intlTelInputCssLoaded}
          <FormControl forName="phone">
            <PhoneInputV2
              id="lead-capture-phone"
              name="phone"
              invalid={!!$errorList['phone']}
              placeholder="Phone number"
              bind:value={formData.phone}
              required={phoneField === InputFieldOption.Required}
            />
          </FormControl>
        {/if}
        <FormControl forName="email">
          <TextInput
            name="email"
            invalid={!!$errorList['email']}
            id="lead-capture-email"
            placeholder="Your Email"
            bind:value={formData.email}
            required
          />
        </FormControl>
      </div>
      <div class="submit-button-container">
        {#if !isSuccess}
          <Button
            id="submit-lead-capture"
            data-testid="button-submit-lead-capture"
            type="submit"
            disabled={!valid || isLoading}
            size="md"
          >
            {buttonText}
          </Button>
        {/if}
        {#if isSuccess}
          <p class="text-center text-[--palettes-neutral-900] text-sm py-2">
            Thank you for subscribing!
          </p>
        {:else if isError}
          <p class="text-center text-[--palettes-error-800] text-sm py-2">
            There was an error submitting your form. Please try again.
          </p>
        {/if}
      </div>
    </div>
  </CatalystApp>
</Form>

<style lang="scss">
  .input-container {
    padding: 1rem;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    font-family: var(--dm-font-family, Inter, sans-serif);
    gap: 1rem;
    text-align: left;
  }

  .input-field {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    flex-grow: 1;

    & > :global(div) {
      flex-grow: 1;
    }
  }

  .submit-button-container {
    flex-grow: 1;
    padding-top: var(--spacing-3);

    & :global(button) {
      width: 100%;
    }
  }
</style>
