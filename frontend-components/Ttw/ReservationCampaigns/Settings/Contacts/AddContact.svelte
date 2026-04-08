<script lang="ts">
  import {onMount} from 'svelte';
  import Spinner from 'Components/Common/Spinner.svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import Checkbox from 'Components/Common/Form/Checkbox.svelte';
  import AddIndividualMembers from 'Components/Ttw/ReservationCampaigns/Settings/Contacts/AddIndividualMembers.svelte';
  import TaggedShareholderSelect from 'Components/Company/Common/TaggedShareholderSelect.svelte';
  import ShareholderStatusSelect from 'Components/Company/Common/ShareholderStatusSelect.svelte';
  import type {Shareholder, ShareholdersTags} from 'Store/companiesStore';
  import {shareholdersStore} from 'Store/companiesStore';
  import {
    currentCompanyId,
    invitedContactsStore,
  } from 'Store/ttw/campaignStore';
  import {
    selectedShareholder,
    selectedShareholderTags,
    shareholderTags,
  } from 'Store/engage/issuer/CompanyCommunicationsStore';
  import {truncateText} from 'Utility/commons/truncateText';

  const inputValue: string = '';
  let shareholders: Shareholder[] = [];
  let tags: ShareholdersTags[] = [];
  let shareholdersFiltered: Shareholder[] = [];
  let displayableTags: ShareholdersTags[] = [];
  let isLoading: boolean = true;
  let selectedValues: string[] = [];
  let selectedTags: string[] = [];
  let selectedStatus: string = '';
  let inviteAll: boolean = false;

  const setSelectedShareholders = shareholders.map(shareholder => {
    return {
      value: shareholder.id.toString(),
      name: shareholder.fullName,
    };
  });

  const updateSelectedShareholderTags = tags.map(tag => {
    return {
      value: tag.tagName,
      name: tag.tagName,
    };
  });

  const updateTags = (tags: string[]) => {
    selectedTags = tags;
  };

  onMount(async () => {
    isLoading = true;
    shareholders = await shareholdersStore.get($currentCompanyId);
    shareholdersStore.set(shareholders);
    tags = await shareholdersStore.getTags($currentCompanyId);
    shareholderTags.set(tags);

    shareholdersFiltered = sliceShareholders(shareholders);
    selectedShareholder.set(setSelectedShareholders);
    selectedShareholderTags.set(updateSelectedShareholderTags);

    shareholders = shareholders.filter(shareholder => {
      return !$selectedShareholder
        .map(item => parseInt(item.value))
        .includes(shareholder.id);
    });

    if ($selectedShareholderTags.length > 0) {
      displayableTags = tags.filter(tag => {
        return !$selectedShareholderTags
          .map(item => item.value)
          .includes(tag.tagName);
      });
    } else {
      displayableTags = tags;
    }
    isLoading = false;
  });

  $: {
    if (inputValue) {
      shareholdersFiltered = shareholders.filter(shareholder => {
        return (
          shareholder.email.toLowerCase().includes(inputValue.toLowerCase()) ||
          shareholder.fullName.toLowerCase().includes(inputValue.toLowerCase())
        );
      });
    } else {
      shareholdersFiltered = sliceShareholders(shareholders);
    }
  }

  const shareholderOptions = (shareholder: Shareholder) => {
    return `${truncateText(shareholder.fullName)} ${shareholder.email}`;
  };

  const sliceShareholders = (shareholders: Shareholder[]): Shareholder[] => {
    return shareholders.slice(0, 1000);
  };

  $: invitedContactsStore.set({
    shareholdersIds: selectedValues,
    tags: selectedTags,
    status: selectedStatus,
    inviteAll,
  });
</script>

{#if isLoading}
  <div class="loading">
    <Spinner size={'sm'} />
  </div>
{:else}
  <div class="add-contact" data-testId="add-contact-component">
    <div class="header" data-testid="add-contact-header">
      <h6 class="header-title" data-testid="add-contact-header-title">
        Add members to your reservation campaign
      </h6>
      <p class="header-subtitle" data-testid="add-contact-header-subtitle">
        Members added to the reservation campaign will receive the introduction
        email once the campaign is launched. You can always add new members
        later or skip this step and launch now
      </p>
    </div>

    <div class="divider" />

    <div class="total-members-added">
      <h6 class="header-title">Total members added</h6>
      <h6>{selectedValues.length}</h6>
      <a
        href={`/companies/${$currentCompanyId}`}
        target="_blank"
        class="manage-contact-button"
      >
        Manage contacts
      </a>
    </div>

    <div class="select-contact">
      <Form>
        <Checkbox
          name="select-all-members"
          label="Select all members"
          bind:isChecked={inviteAll}
        />

        <div class="items">
          <AddIndividualMembers
            bind:selectedValues
            {inputValue}
            {shareholdersFiltered}
            {shareholders}
            {sliceShareholders}
            {shareholderOptions}
          />
        </div>

        <div class="items">
          <TaggedShareholderSelect
            showLabel
            bind:tags
            bind:selectedTags
            bind:displayableTags
            {updateTags}
            labelText="Add members by tags"
            placeholder="Search by tags"
          />
        </div>

        <div class="items">
          <ShareholderStatusSelect
            showLabel
            labelText="Add members by status"
            placeholder="Search by status"
            bind:selectedStatus
          />
        </div>
      </Form>
    </div>
  </div>
{/if}

<style>
  .add-contact {
    padding: 1.5rem;
    border: 0.1rem solid #eaecf0;
    border-radius: 1rem;
    margin-top: 1rem;
    display: flex;
    flex-direction: column;
    max-width: 45rem;
  }

  .divider {
    border-top: 0.1rem solid #eaecf0;
    margin-top: 1rem;
    margin-bottom: 1rem;
  }

  .header-title {
    color: #101828;
    font-size: 1.125rem;
    font-style: normal;
    font-weight: 600;
    line-height: 1.75rem;
  }

  .header-subtitle {
    color: #667085;
    font-size: 0.85rem;
    font-weight: 400;
    line-height: 1.2rem;
    word-wrap: break-word;
    padding-bottom: 0.5rem;
  }

  .manage-contact-button {
    text-align: center;
    font-weight: 500;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.8rem;
    line-height: 1rem;
    color: #29a197;
    border-radius: 9999px;
    outline: none;
    border: none;

    &:hover {
      color: #008571;
    }
  }

  .total-members-added {
    padding-top: 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: center;
    border-radius: 0.5rem;
    background-color: #fafaf9;
    padding: 1rem;
  }

  .select-contact {
    padding-top: 1rem;
  }

  .items {
    padding-top: 1rem;
  }
</style>
