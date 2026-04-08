<script lang="ts">
  import PersonalizedEmail from 'Components/deals/settings/PlatformEmails/InvestorEmailCommunication/Components/PersonalizedEmail.svelte';
  import ResendReminderEmail from 'Components/deals/settings/PlatformEmails/InvestorEmailCommunication/Components/ResendReminderEmail.svelte';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import Notifications from 'Components/Common/Notifications.svelte';
  import type {Company} from 'Store/companiesStore';
  import {currentCompany} from 'Store/companiesStore';
  import {camelizeKeys} from 'Utility/commons/transformKeys';

  export let dealId: number;
  export let company: Company;
  export let investorId: number;
  export let reminderEmailKind: string;
  export let showPersonalizedEmail: boolean;
  export let canSendReminderEmail = false;

  const companyId = company.id;

  currentCompany.set(camelizeKeys(company));
</script>

<CatalystApp>
  <div
    class="w-full p-[1.25rem] bg-white rounded shadow flex-col justify-start items-start gap-5 inline-flex"
  >
    <div class="flex-col justify-start items-start gap-3 flex">
      <div class="justify-start items-start inline-flex">
        <div class="justify-start items-center flex">
          <div class="text-[#504c49] text-xl font-medium leading-normal">
            Email communication
          </div>
        </div>
      </div>
    </div>
    {#if showPersonalizedEmail}
      <PersonalizedEmail {dealId} {companyId} {investorId} />
    {/if}
    {#if reminderEmailKind && canSendReminderEmail}
      <ResendReminderEmail {dealId} {investorId} {reminderEmailKind} />
    {/if}
  </div>
  <Notifications />
</CatalystApp>
