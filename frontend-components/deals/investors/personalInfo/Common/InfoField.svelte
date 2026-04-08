<script lang="ts">
  import AddressIcon from 'Components/Common/icons/HomeWork.svelte';
  import MailIcon from 'Components/Common/icons/MailIcon.svelte';
  import PhoneIcon from 'Components/Common/icons/PhoneIcon.svelte';
  import BirthdayCakeIcon from 'Components/Common/icons/BirthdayCakeIcon.svelte';
  import TaxpayerIdIcon from 'Components/Common/icons/Pin.svelte';

  export let sensitive: boolean = false;
  export let address: boolean = false;
  export let text: string = '';
  export let icon: string = '';
  export let fullWidth: boolean = false;

  let showContent = false;

  const icons = {
    MailIcon,
    PhoneIcon,
    BirthdayCakeIcon,
    TaxpayerIdIcon,
    AddressIcon,
  };

  const onChange = () => {
    if (sensitive) {
      showContent = !showContent;
    }
  };
</script>

{#if text}
  <div class="field-container" class:full-width={fullWidth}>
    <div data-testid="{icon}-icon-container">
      <svelte:component this={icons[icon]} />
    </div>
    <div
      role="button"
      tabindex="0"
      class="info-field"
      class:tin={sensitive && !showContent}
      class:address
      on:focus={onChange}
      on:blur={onChange}
      on:click={onChange}
      on:mouseover={onChange}
      on:mouseout={onChange}
    >
      {text}
    </div>
  </div>
{/if}

<style lang="scss">
  .field-container {
    position: relative;
    display: flex;
    padding-right: 0.938rem;
    padding-left: 0.938rem;
    flex-direction: row;
    padding-top: 0.5rem;
    color: #475467;
    gap: 0.5rem;
    flex-basis: 100%;
    width: 100%;

    @media screen and (min-width: 768px) {
      flex-basis: 50%;
    }

    @media screen and (min-width: 992px) {
      flex-basis: 100%;
    }

    @media screen and (min-width: 1200px) {
      flex-basis: 50%;
    }

    &.full-width {
      padding-left: 0;
      padding-right: 0;
    }
  }

  .info-field {
    font-size: 0.938rem;
    font-weight: 500;
    line-height: 1.25rem;
  }
  .tin {
    text-shadow: 0 0 5px rgba(0, 0, 0, 0.2);
    color: transparent;
  }

  .address {
    text-wrap: wrap;
  }
</style>
