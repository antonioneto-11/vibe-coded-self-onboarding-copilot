<script lang="ts">
  import type {Company, Shareholder} from 'Store/companiesStore';
  import {shareholdersStore} from 'Store/companiesStore';
  import {selectedShareholder} from 'Store/engage/issuer/CompanyCommunicationsStore';
  import {onMount} from 'svelte';
  import CustomEmailForm from 'Components/Company/CustomEmails/CustomEmailForm.svelte';
  import {originURL} from 'Utility/fetchAuth';

  export let company: Company;
  export let members: Shareholder[] = [];

  let membersTags: string[] = [];

  onMount(() => {
    shareholdersStore.set(members);
    members = members.filter(member => {
      return !$selectedShareholder
        .map(s => parseInt(s.value))
        .includes(member.id);
    });
  });
</script>

<div data-testid="create-email-container">
  <div>
    <a
      class="btn btn-link mb-2"
      href="{originURL}/companies/{company.id}"
      data-testId="go-back-button"
      ><i class="fal fa-fw fa-sm fa-arrow-circle-left" />
      {company.name}
    </a>
    <hr />
  </div>
  <div class="email-container">
    <div class="email-header">
      <div class="title">Custom Email</div>
      <span class="text"
        >Customize the messaging and recepients of the email</span
      >
    </div>
    <div class="form-container">
      <CustomEmailForm bind:members bind:membersTags />
    </div>
  </div>
</div>

<style lang="postcss">
  .email-container {
    display: flex;
    flex-direction: column;
    margin: 1.685rem auto 5rem;
    max-width: 53.5rem;
    padding: 1.25rem 0 1rem;
    box-shadow:
      0 0.25rem 0.5rem -0.125rem rgba(16, 24, 40, 0.1),
      0 0.125rem 0.25rem -0.125rem rgba(16, 24, 40, 0.06);
    border-radius: 0.25rem;
  }

  .email-header {
    display: flex;
    flex-direction: column;
    padding: 0 1.5rem 1.25rem;

    & .title {
      font-weight: 500;
      font-size: 1.125rem;
      line-height: 1.75rem;
      margin-bottom: 0.25rem;
      color: #101828;
    }

    & .text {
      font-weight: 500;
      font-size: 0.875rem;
      line-height: 1.25rem;
      color: #667085;
      padding-right: 1.25rem;
      margin-bottom: 1rem;
    }
  }

  .form-container {
    padding: 0 1.5rem;
  }
</style>
