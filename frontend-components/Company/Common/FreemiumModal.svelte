<script lang="ts">
  import Button from 'Components/Common/Form/Button.svelte';
  import InformationModal from 'Components/Company/Common/InformationModal.svelte';
  import {currentCompany} from 'Store/companiesStore';

  const maxNumberOfMembers: number = $currentCompany.maxNumberOfMembers;
  let show = false;
  const type: string = 'warning';
  const title: string = `You have added ${maxNumberOfMembers} users!`;
  const body: string = `Thank you for being a super user! You have reached a limit of ${maxNumberOfMembers} new contacts. Please reach out to our sales team at sales@dealmaker.tech to unlock more capacity`;

  export let buttonText: string = 'Limit Reached';
  export let icon: string;

  const closeModal = () => {
    show = false;
  };
</script>

<Button
  class="btn btn-primary btn-m"
  id="freemium-alert"
  on:click={() => {
    show = true;
  }}
>
  {#if icon}
    <div class="button-add-members">
      <div class="mx-2">
        <slot name="icon">
          <i class={icon} />
        </slot>
      </div>
      <div>{buttonText}</div>
    </div>
  {:else}
    {buttonText}
  {/if}
</Button>

<InformationModal bind:show {title} {body} {type} on:action={closeModal} />

<style>
  .button-add-members {
    display: flex;
    align-items: center;
  }
</style>
