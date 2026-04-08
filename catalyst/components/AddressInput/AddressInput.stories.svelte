<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {AddressInput} from '.';

  export const meta = {
    title: 'Molecules/AddressInput',
    component: AddressInput,
  };
</script>

<script>
  import {Button} from 'Catalyst/components/Button';
  import {BaseInput} from 'Catalyst/components/BaseInput';

  let googleMapsApiKey = '';
  let googleMapsApiLoaded = false;

  const loadGoogleMapsApi = () => {
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?v=3&libraries=places&key=${googleMapsApiKey}`;
    script.onload = () => (googleMapsApiLoaded = true);
    document.head.appendChild(script);
  };
</script>

<Template let:args>
  {#if googleMapsApiLoaded}
    <div dir="ltr" class="grid grid-cols-2 gap-8">
      <AddressInput label="Address Input" placeholder="" {...args} />
      <AddressInput
        placeholder="Enter an address"
        label="Address Input"
        {...args}
      />
      <AddressInput {...args} />
      <AddressInput
        value="141 Bathurst St, Toronto, ON M5V 2R2 Suite, 200, Canada"
        label="Address Input"
        {...args}
      />
      <AddressInput label="Address Input" invalid placeholder="" {...args} />
      <AddressInput label="Address Input" invalid {...args} />
      <AddressInput invalid {...args} />
      <AddressInput
        value="141 Bathurst St, Toronto, ON M5V 2R2 Suite, 200, Canada"
        label="Address Input"
        invalid
        {...args}
      />
      <AddressInput
        label="Address Input"
        disabled
        initialCountry="us"
        placeholder=""
        {...args}
      />
      <AddressInput
        placeholder="Enter an address"
        label="Address Input"
        disabled
        {...args}
      />
      <AddressInput disabled {...args} />
      <AddressInput
        value="141 Bathurst St, Toronto, ON M5V 2R2 Suite, 200, Canada"
        label="Address Input"
        disabled
        {...args}
      />
    </div>
  {:else}
    <div class="flex flex-col gap-3">
      <BaseInput
        label="Google Maps API Key"
        bind:value={googleMapsApiKey}
        {...args}
      />
      <div><Button label="Save" on:click={() => loadGoogleMapsApi()} /></div>
    </div>
  {/if}
</Template>

<Story name="Default" />
<Story name="Default Filled" args={{style: 'filled'}} />
<Story name="Filled 56dp" args={{size: '56dp', style: 'filled'}} />
