<script lang="ts">
  import Accordion from 'Components/Common/Accordion/Accordion.svelte';
  import HeaderField from 'Components/deals/investors/personalInfo/Common/HeaderField.svelte';
  import InfoField from 'Components/deals/investors/personalInfo/Common/InfoField.svelte';
  import type {HolderInfo} from 'Utility/deals/investors/personalInfo';
  import {maskTin} from 'Utility/maskTin';

  export let maskPiiEnabled: boolean = false;
  export let entityHolders: HolderInfo[] = [];

  let openedEntity: number = 0;

  const toggleOpen = (accordionId: number) => {
    openedEntity = accordionId;
  };
</script>

<div class="holders-list" data-testId="holders-list">
  {#each entityHolders as holder, idx}
    <div class="accordion-container">
      <Accordion
        on:open={() => toggleOpen(idx)}
        isOpen={openedEntity === idx}
        filled
      >
        <div slot="header" class="bulk-upload flex-container">
          <HeaderField
            fullName={holder.fullName}
            profileType={holder.type}
            badgeColor="white"
          />
        </div>
        <div slot="content">
          <div class="row holder-fields">
            <InfoField text={holder.email} icon="MailIcon" />
            <InfoField text={holder.phoneNumber} icon="PhoneIcon" />
            <InfoField text={holder.dateOfBirth} icon="BirthdayCakeIcon" />
            <InfoField
              sensitive={!maskPiiEnabled}
              text={maskPiiEnabled && holder.tin
                ? maskTin(holder.tin, holder.country)
                : holder.tin || ''}
              icon="TaxpayerIdIcon"
            />
            <InfoField text={holder.addressLine} icon="AddressIcon" />
          </div>
        </div>
      </Accordion>
    </div>
  {/each}
</div>

<style lang="scss">
  .holders-list {
    padding-top: 1.5rem;
    margin-top: 1.5rem;
    border-top: 1px solid #f2f4f7;
  }

  .holder-fields {
    overflow-wrap: anywhere;
  }
</style>
