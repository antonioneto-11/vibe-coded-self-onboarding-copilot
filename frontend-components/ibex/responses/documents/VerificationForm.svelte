<script lang="ts">
  import isMobile from 'is-mobile';
  import {createEventDispatcher} from 'svelte';
  import type {Writable} from 'svelte/store';
  import Form from 'Components/Common/Form/Form.svelte';
  import {rerunAlloySearchValidationSchema} from 'Utility/validations/schemas';
  import RerunAlloyTitle from 'Components/ibex/responses/documents/RerunAlloyTitle.svelte';
  import errors from 'Store/FormValidationStore';
  import type {BaseEntity} from 'Store/investorProfile/entityStore';
  import type {ValidationSchema} from 'Utility/validations/types';
  import type {SearchEntity} from 'Types/searchEntity/searchEntitiesType';
  import Badge from 'Components/Common/Badge/Badge.svelte';
  import {SearchEntityStatus} from 'Store/deals/investors/BackgroundChecksStore';
  import {
    needFieldsUpdate,
    getSearchEntityFields,
    isDocumentUploadPending,
    isDocumentReviewPending,
    isManuallyReviewed,
  } from 'Store/rerunAlloySearchStore';
  import {placeholdersByEntityType} from 'Utility/commons/placeholders/placeholdersByEntityType';
  import {searchEntityType as getSearchEntityType} from 'Utility/commons/searchEntityUtility';
  import {fetchWithAuth} from 'Utility/fetchAuth';
  import Accordion from 'Components/Common/Accordion/Accordion.svelte';
  import Attachment from 'Components/Common/Attachment/Attachment.svelte';
  import DocumentUploadForm from 'Components/deals/investors/attachments/DocumentUploadForm.svelte';

  import TextInput from 'Catalyst/components/TextInput/TextInput.svelte';
  import AddressAutoComplete from 'Components/Common/Form/AddressAutoComplete.svelte';
  import MaskedInput from 'Catalyst/components/MaskedInput/MaskedInput.svelte';
  import {writable} from 'svelte/store';
  import {getGapClass, getPaddingClass} from 'Catalyst/components/ThemeContext';
  import {tinMask, businessNumberMask} from 'Utility/commons/tinMask';

  export let profileHolderStore: Writable<BaseEntity> = null;
  export let searchEntity: SearchEntity;
  export let validationSchema: ValidationSchema = {};
  export let showTitle: boolean = true;
  export let subscriptionId: number;
  export let dealId: number;
  export let investorId: number;

  const fieldsMap = searchEntity => {
    if (searchEntity) {
      return [
        {
          required: searchEntity.nameRequired,
          text: 'name',
        },
        {
          required: searchEntity.addressRequired,
          text: 'address',
        },
        {
          required: searchEntity.dobRequired,
          text: 'date of birth',
        },
        {
          required: searchEntity.tinRequired,
          text: 'tax identification number',
        },
      ];
    }
    return [];
  };

  $: requiredFieldsMap = fieldsMap(searchEntity)?.filter(
    field => field.required
  );

  $: requiredFieldsString = requiredFieldsMap?.reduce((text, field, index) => {
    if (index === 0) {
      return field.text;
    } else if (index < requiredFieldsMap.length - 1) {
      return `${text}, ${field.text}`;
    } else {
      return `${text} and ${field.text}`;
    }
  }, '');

  const dispatchEvent = createEventDispatcher();

  $: ({
    nameRequired,
    addressRequired,
    dobRequired,
    tinRequired,
    message,
    color,
    title,
    icon,
    iconColor,
  } = getSearchEntityFields(
    searchEntity,
    requiredFieldsString,
    $profileHolderStore?.countryCode
  ));

  $: validationSchema = rerunAlloySearchValidationSchema(
    nameRequired,
    addressRequired,
    dobRequired,
    tinRequired,
    $profileHolderStore?.countryCode
  );

  $: searchEntityType = getSearchEntityType(searchEntity);
  $: placeholders = placeholdersByEntityType(searchEntityType);

  $: if ($profileHolderStore || isDocumentReviewPending(searchEntity)) {
    errors.resetErrors();
    dispatchEvent('entityUpdate');
  }

  $: docPending =
    isDocumentUploadPending(searchEntity) ||
    isDocumentReviewPending(searchEntity);
  $: canUpdateFields =
    needFieldsUpdate(searchEntity) && !isManuallyReviewed(searchEntity);

  const handleDelete = async (
    attachmentId: number,
    index: number
  ): Promise<void> => {
    try {
      const url = `/deals/${dealId}/investors/${investorId}/attachments/${attachmentId}`;
      const response = await fetchWithAuth(`${url}`, {method: 'DELETE'});
      if (response.ok) {
        const {attachments} = searchEntity;
        searchEntity.attachments = [
          ...attachments.slice(0, index),
          ...attachments.slice(index + 1),
        ];
        if (
          searchEntity.attachments.length === 0 &&
          searchEntity.status === SearchEntityStatus.DOCUMENT_REVIEW_PENDING
        ) {
          searchEntity.status = SearchEntityStatus.DOCUMENT_UPLOAD_PENDING;
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  const isMultipleFileSelectionEnabled = !!searchEntity?.id;
  $: defaultUploadUrl = searchEntity?.id
    ? `/ibex/members/${subscriptionId}/new_attachment?entity=${searchEntity.id}`
    : undefined;

  const errorList: Writable<Object> = writable({});

  $: countryCode = $profileHolderStore?.countryCode || '';
  $: tinInputMask = searchEntityType.isCorporation
    ? businessNumberMask(countryCode)
    : tinMask(countryCode);
  $: gapClass = getGapClass();
  $: paddingClass = getPaddingClass();
  $: showMobileStyles = isMobile();
</script>

<div class="title">
  {#if showTitle}
    <RerunAlloyTitle title="Identity Verification" statusTxt={title} {color} />
  {/if}

  <Badge
    capitalize={false}
    padding={true}
    inline={false}
    small={false}
    text={message}
    type={color}
    fillSpace={true}
    displayIcon="true"
  >
    <div slot="icon">
      <svelte:component this={icon} bind:color={iconColor} />
    </div>
  </Badge>
</div>

{#if docPending}
  {#if canUpdateFields && $profileHolderStore}
    <Form
      id="rerun-alloy-search-form"
      {validationSchema}
      validateOnBlur
      validateOnInput={false}
      class="investor-rerun-alloy-search-form"
    >
      <div class="flex flex-col w-full {gapClass} {paddingClass}">
        {#if nameRequired}
          <slot name="name-form">
            <div
              class="flex flex-col {gapClass}"
              data-testId="name-inputs-section"
            >
              <TextInput
                name="firstName"
                placeholder={placeholders.firstName}
                autocomplete="given-name"
                {...showMobileStyles
                  ? {label: placeholders.firstName}
                  : {label: ''}}
                bind:value={$profileHolderStore.firstName}
                inputTestId="input-firstName"
              />
              {#if !searchEntityType.isCorporation}
                <TextInput
                  name="lastName"
                  placeholder={placeholders.lastName}
                  autocomplete="family-name"
                  {...showMobileStyles
                    ? {label: placeholders.lastName}
                    : {label: ''}}
                  bind:value={$profileHolderStore.lastName}
                />
              {/if}
            </div>
          </slot>
        {/if}
        {#if addressRequired}
          <div data-testId="address-inputs-section">
            <AddressAutoComplete store={profileHolderStore} {errorList} />
          </div>
        {/if}
        {#if dobRequired}
          <div data-testId="dob-inputs-section">
            <TextInput
              class={!showMobileStyles ? 'mt-2' : ''}
              name="dateOfBirth"
              label="Date of birth *"
              bind:value={$profileHolderStore.dateOfBirth}
              floating
              type="date"
              placeholder="YYYY-MM-DD"
            />
          </div>
        {/if}
        {#if tinRequired}
          <div data-testId="tin-inputs-section">
            <slot name="tin-form">
              <MaskedInput
                name="tin"
                placeholder="Tax Identification Number (SIN or SSN) *"
                showPlaceholder={!showMobileStyles}
                {...showMobileStyles
                  ? {label: 'Tax Identification Number (SIN or SSN) *'}
                  : {label: ''}}
                bind:value={$profileHolderStore.tin}
                iMaskOptions={{mask: tinInputMask, overwrite: true}}
              />
            </slot>
          </div>
        {/if}
      </div>
    </Form>
  {/if}

  {#if canUpdateFields}
    <Accordion borderless>
      <span slot="header" class="text-muted text-smaller mr-1">
        Upload documents instead
      </span>
      <DocumentUploadForm
        slot="content"
        url={defaultUploadUrl}
        searchEntityId={searchEntity.id}
        {isMultipleFileSelectionEnabled}
      />
    </Accordion>
  {:else}
    <DocumentUploadForm
      url={defaultUploadUrl}
      searchEntityId={searchEntity.id}
      {isMultipleFileSelectionEnabled}
    />
  {/if}
{/if}

{#if searchEntity}
  {#each searchEntity.attachments as attachment, index}
    <Attachment
      {attachment}
      onDelete={() => handleDelete(attachment.id, index)}
      allowDelete={docPending}
      testId="search-entity-{attachment.id}"
    />
  {/each}
{/if}

<style lang="postcss">
  .custom-input-group {
    & > :global(.input-group) {
      & :global(input) {
        box-sizing: border-box;
        padding: 0.625rem 0.875rem;
        gap: 0.5rem;
        height: 2.75rem;
        background: #ffffff;
        border: 0.065rem solid #d0d5dd;
        box-shadow: 0 0.065rem 0.125rem rgba(16, 24, 40, 0.05);
        border-radius: 0.25rem;
        align-self: stretch;
      }
      & :global(.input-group-prepend) {
        border: 1px solid #d0d5dd;
        box-shadow: 0 0.065rem 0.125rem rgb(16 24 40 / 5%);
        border: 1px solid #d9d9d9;
        color: #667085;
        font-size: 1rem;
        border-radius: 0.25rem 0 0 0.25rem;
      }
      & :global(.input-date-birth) {
        border: 1px solid #d0d5dd;
        box-shadow: 0 0.065rem 0.125rem rgb(16 24 40 / 5%);
        border: 1px solid #d9d9d9;
        font-size: 1rem;
        border-radius: 0 0.25rem 0.25rem 0;
      }
    }
  }

  .title {
    & > :global(.rerun-alloy-title) {
      margin-bottom: 0.5rem;
    }

    & :global(.custom-badge) {
      margin-bottom: 1rem;
    }
  }

  :global(.investor-rerun-alloy-search-form) {
    padding-bottom: 1rem;
    border-bottom: 1px solid #eaecf0;
  }
</style>
