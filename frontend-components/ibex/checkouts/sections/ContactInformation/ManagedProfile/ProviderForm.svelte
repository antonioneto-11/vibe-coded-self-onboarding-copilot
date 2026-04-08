<script lang="ts">
  import isMobile from 'is-mobile';
  import {entity} from 'Store/ibex/checkouts/profileStore';
  import {writable} from 'svelte/store';

  import type {Writable} from 'svelte/store';

  import {getGapClass, getPaddingClass} from 'Catalyst/components/ThemeContext';

  import {businessNumberMask} from 'Utility/commons/tinMask';
  import {createCollapsingElement} from 'Utility/element/collapseElement';
  import {getFieldName, getField} from 'Utility/validations/utils';
  import {managedValidationSchema} from 'Utility/validations/schemas';
  import {Provider} from 'Utility/checkoutFlow/contactInformation/managedProfile/providerList';
  import {updateForm} from 'Utility/checkoutFlow/contactInformation/managedProfile/providerForm';

  import AddressAutoComplete from 'Components/Common/Form/AddressAutoComplete.svelte';
  import Checkbox from 'Catalyst/components/Checkbox/Checkbox.svelte';
  import EditState from 'Components/ibex/checkouts/sections/ContactInformation/Common/EditState.svelte';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import FormControl from 'Catalyst/components/FormControl/FormControl.svelte';
  import MaskedInput from 'Catalyst/components/MaskedInput/MaskedInputV2.svelte';
  import ProviderList from 'Components/ibex/checkouts/sections/ContactInformation/ManagedProfile/ProviderList.svelte';
  import TextInput from 'Catalyst/components/TextInput/TextInput.svelte';

  export let valid: boolean = false;
  export let selectedProvider: Provider;

  let dirty: boolean = false;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let setFormFields: any;
  let previousProvider: Provider = null;
  let formStore: Writable<Object>;
  let errorList: Writable<Object> = writable({});
  let touched: Writable<Object> = writable({});

  const namePrefix = 'provider.';
  const nameField = getFieldName(namePrefix, 'firstName');
  const emailField = getFieldName(namePrefix, 'emailAlternate');
  const accountNumberField = getFieldName(namePrefix, 'accountNumber');
  const tinField = getFieldName(namePrefix, 'tin');
  const confirmationField = getFieldName(namePrefix, 'confirmation');

  $: accountNumberError = getField(namePrefix, 'accountNumber', $errorList);
  $: confirmationError = getField(namePrefix, 'confirmation', $errorList);
  $: countryCode = $entity.countryCode;
  $: emailError = getField(namePrefix, 'emailAlternate', $errorList);
  $: gapClass = getGapClass();
  $: isOtherProvider = selectedProvider === Provider.OTHER;
  $: nameError = getField(namePrefix, 'firstName', $errorList);
  $: paddingClass = getPaddingClass();
  $: showMobileStyles = isMobile();
  $: tinError = getField(namePrefix, 'tin', $errorList);
  $: tinMask = businessNumberMask(countryCode);

  $: if (selectedProvider && selectedProvider !== previousProvider) {
    openElement();
    updateForm({setField: setFormFields}, selectedProvider);
    previousProvider = selectedProvider;
  }

  const callback = async () => {
    if (dirty) await entity.createProfile();
  };

  const {
    elementState: formState,
    collapseElement,
    openElement,
  } = createCollapsingElement(callback);
</script>

<ProviderList bind:selectedProvider />

{#if $formState.open}
  <div
    class="mt-6 mb-2"
    use:collapseElement={valid}
    data-testid="provider-form-wrapper"
  >
    <Form
      id="provider"
      schema={managedValidationSchema}
      bind:valid
      bind:dirty
      bind:setFormFields
      bind:dataStore={formStore}
      bind:errorList
      bind:touchedStore={touched}
      on:submit={callback}
      validateOnBlur
    >
      <div class="flex flex-col w-full {gapClass} {paddingClass}">
        <FormControl forName={nameField}>
          <TextInput
            id={nameField}
            name={nameField}
            {...showMobileStyles
              ? {label: 'IRA Name'}
              : {placeholder: 'IRA Name'}}
            disabled={!isOtherProvider}
            bind:value={$entity.firstName}
            invalid={nameError.error}
          />
        </FormControl>

        <FormControl forName={emailField}>
          <TextInput
            id={emailField}
            name={emailField}
            {...showMobileStyles
              ? {label: 'IRA email address'}
              : {placeholder: 'IRA email address'}}
            disabled={!isOtherProvider}
            bind:value={$entity.emailAlternate}
            invalid={emailError.error}
          />
        </FormControl>

        <AddressAutoComplete
          store={entity}
          {errorList}
          prefix={namePrefix}
          disableFields={!isOtherProvider}
        />

        <div class={showMobileStyles ? 'mb-1' : ''}>
          <FormControl forName={tinField}>
            <MaskedInput
              id={tinField}
              name={tinField}
              iMaskOptions={{mask: tinMask}}
              showPlaceholder={true}
              {...showMobileStyles
                ? {label: 'IRA Employer Identification Number'}
                : {placeholder: 'IRA Employer Identification Number'}}
              bind:value={$entity.tin}
              invalid={tinError.error}
              disabled={!isOtherProvider}
              inputmode="text"
              dangerousUnmask={false}
            />
          </FormControl>
        </div>

        <FormControl forName={accountNumberField}>
          <TextInput
            id={accountNumberField}
            name={accountNumberField}
            {...showMobileStyles
              ? {label: 'IRA Account number'}
              : {placeholder: 'IRA Account number'}}
            disabled={!selectedProvider}
            bind:value={$entity.accountNumber}
            invalid={accountNumberError.error}
          />
        </FormControl>

        {#if selectedProvider}
          <div class={showMobileStyles ? 'my-2' : ''}>
            <Checkbox
              id={confirmationField}
              name={confirmationField}
              invalid={confirmationError.error}
              checked={$entity.confirmation}
              on:change={e => {
                $entity.confirmation = e.detail.checked;
              }}
              label="Please confirm that your provider is able to custody the shares and release funds to complete the purchase."
              data-testid="provider-confirmation-checkbox"
            />
          </div>
        {/if}
      </div>
    </Form>
  </div>
{:else}
  <EditState
    store={entity}
    editCallback={openElement}
    cardLabel="IRA Information"
  />
{/if}
