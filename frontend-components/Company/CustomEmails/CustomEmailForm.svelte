<script lang="ts">
  import Checkbox from 'Components/Common/Form/Checkbox.svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import MultiSelect from 'Components/Common/MultiSelect/MultiSelect.svelte';
  import Editor from 'Components/Common/TextEditor/Editor.svelte';
  import type {Shareholder} from 'Store/companiesStore';
  import {selectedShareholder} from 'Store/engage/issuer/CompanyCommunicationsStore';
  import {currentCustomEmail} from 'Store/engage/issuer/CustomEmailsStore';
  import {alerts} from 'Store/globalStore';
  import {truncateText} from 'Utility/commons/truncateText';

  export let members: Shareholder[] = [];
  export let membersTags: string[] = [];

  let selectedValues: Array<string> = [];
  let showMembersSelect: boolean = false;
  let validShareholder: boolean = false;

  const validateSubjectLength = (event: Event) => {
    const target = event.target as HTMLInputElement;
    if (target.value.length >= 254) {
      alerts.add('danger', 'Subject maximum length was reached.');
    }
  };

  const updateMembersAttributes = (): void => {
    $currentCustomEmail.memberIds = selectedValues.filter(
      info => !isNaN(parseInt(info))
    );
    $currentCustomEmail.memberTags = selectedValues.filter(info =>
      isNaN(parseInt(info))
    );
  };

  const membersOptions = (shareholder: Shareholder) => {
    return `${truncateText(shareholder.fullName)}:${shareholder.email}`;
  };

  // Reactive validations and setters calls
  $: selectedValues && updateMembersAttributes();
  $: validShareholder = !(selectedValues.length === 0 && !showMembersSelect);
</script>

<Form>
  <div class="form-field">
    <label for="custom_email.subject">Email Subject</label>
    <input
      class="subject-input"
      name="custom_email.subject"
      type="text"
      bind:value={$currentCustomEmail.subject}
      placeholder="Default subject"
      maxlength="254"
      on:input={validateSubjectLength}
      data-testid="custom_email.subject"
    />
    <span class="help-text"
      >Recipients will see this subject in their email inboxes</span
    >
  </div>
  <div class="form-field">
    <Editor
      id="custom_email.body"
      placeholder="Default copy"
      bind:content={$currentCustomEmail.body}
      maxCapacity={2 ** 20}
      maxCapacityAlert={'Body maximum length was reached.'}
    />
    <span class="help-text"
      >To include member name in the email, type “[member_name]”</span
    >
  </div>
  <div class="recipients-container" data-testid="select-shareholder">
    <label for="share_with_all">Recipients</label>
    <div class="share-box">
      <Checkbox
        name="share_with_all"
        label="Share with all members"
        bind:isChecked={showMembersSelect}
      />
      {#if !showMembersSelect}
        <MultiSelect
          placeholder="Search members and tags"
          selectedOptions={$selectedShareholder}
          selectName="shareholder_ids"
          bind:values={selectedValues}
          splitContent={true}
          newLayout={true}
        >
          {#each members as shareholder}
            <option value={shareholder.id}>
              {membersOptions(shareholder)}
            </option>
          {/each}
          {#each membersTags as tag}
            <option value={tag}>
              Tag: [{tag}]
            </option>
          {/each}
        </MultiSelect>
      {/if}
      {#if !validShareholder}
        <div class="invalid-shareholder">
          <small>At least one Shareholder is required</small>
        </div>
      {/if}
    </div>
  </div>
</Form>

<style lang="postcss">
  .subject-input {
    padding: 0.625rem 0.875rem;
    gap: 0.5rem;
    height: 2.75rem;
    background: #ffffff;
    border: 0.065rem solid #d0d5dd;
    box-shadow: 0 0.065rem 0.125rem rgba(16, 24, 40, 0.05);
    border-radius: 0.25rem;
    margin-bottom: 0.5rem;

    &:focus {
      outline: none;
    }
  }
  .form-field {
    display: flex;
    flex-direction: column;
    margin-bottom: 1rem;

    & :global(.form-group) {
      margin-bottom: 0.375rem;
    }

    & :global(.editor-wrapper) {
      margin-bottom: 1rem;
    }

    & label {
      font-weight: 500;
      font-size: 0.875rem;
      line-height: 1.25rem;
      color: #344054;
    }
  }

  .help-text {
    font-weight: 400;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: #667085;
  }

  .recipients-container {
    border: 0.065rem solid #d9d9d9;
    border-radius: 0.25rem;
    padding: 1rem 1.5rem;

    & label {
      font-weight: 500;
      font-size: 0.875rem;
      line-height: 1.25rem;
      color: #344054;
    }
  }

  .invalid-shareholder {
    color: #cc5c33;
    font-size: 0.8rem;
    line-height: 1.2rem;
  }
</style>
