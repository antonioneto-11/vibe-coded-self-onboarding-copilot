<script lang="ts">
  import {
    Provider,
    providerLabel,
  } from 'Utility/checkoutFlow/contactInformation/managedProfile/providerList';
  import {managedProviderDetailsSchema} from 'Utility/validations/schemas';

  import Form from 'Components/Common/FormManager/Form.svelte';
  import FormControl from 'Catalyst/components/FormControl/FormControl.svelte';
  import Tooltip from 'Catalyst/components/Tooltip/Tooltip.svelte';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import SelectInput from 'Catalyst/components/SelectInput/SelectInput.svelte';

  export let selectedProvider: Provider;

  const selectOptions = Object.keys(Provider).map(provider => ({
    label: providerLabel[provider],
    value: provider,
  }));

  $: selectedOption = selectedProvider
    ? selectOptions.find(option => option.value === selectedProvider)
    : null;

  const handleProviderChange = event => {
    selectedProvider = event.detail.value;
  };

  let trigger;
</script>

<div data-testid="provider-selection-list">
  <div class="flex items-center gap-1">
    <span class="text-sm leading-5 text-gray-700">IRA details</span>
    <Icon
      class="cursor-pointer"
      name="help"
      density="default"
      bind:this={trigger}
    />
    <Tooltip
      class="inline-block relative"
      trigger="click"
      triggeredBy={trigger}
      data-testid="provider-popover-content"
    >
      <div
        class="font-inter font-normal text-sm leading-6 tracking-normal max-w-[15rem]"
        data-testid="popover-content"
      >
        <p class="font-weight-bold">Why use IRA profile for investing?</p>

        <p class="m-0">
          See the benefits of investing with an IRA as well as the steps to do
          this on DealMaker. <button
            class="text-[--toggle-slots-label-color]"
            type="button"
            on:mousedown={() => {
              window.open(
                'https://support.dealmaker.tech/hc/en-us/articles/26194318080660-IRA-Support',
                '_blank'
              );
            }}>Learn more here</button
          >
        </p>
      </div>
    </Tooltip>
  </div>

  <Form id="ira-details" schema={managedProviderDetailsSchema} class="mt-1">
    <FormControl forName="provider-selection">
      <SelectInput
        name="provider-selection"
        id="provider-selection"
        placeholder="Choose your IRA provider from the list below:"
        options={selectOptions}
        bind:value={selectedOption}
        on:select={handleProviderChange}
        labelTestId="provider-select-label"
      />
    </FormControl>
  </Form>
</div>
