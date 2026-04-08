<script lang="ts">
  import isMobile from 'is-mobile';
  import {tick} from 'svelte';

  import type {TinInputData} from 'Utility/checkoutFlow/contactInformation/tinMask';

  import MaskedInputV2 from 'Catalyst/components/MaskedInput/MaskedInputV2.svelte';
  import TextInput from 'Catalyst/components/TextInput/TextInput.svelte';
  import InputButton from 'Catalyst/components/InputButton/InputButton.svelte';
  import FormControl from 'Catalyst/components/FormControl/FormControl.svelte';

  export let name: string = 'tin';
  export let value: string = '';
  export let tinInputData: TinInputData;
  export let isEditingTin = !value || (value && !value.includes('*'));
  export let prefix: string = '';
  export let error: string | boolean | undefined;

  let tinRef: HTMLInputElement;

  const toggleEditTin = () => {
    isEditingTin = !isEditingTin;
    value = '';
    tick().then(() => {
      tinRef?.focus();
    });
  };

  $: showMobileStyles = isMobile();
</script>

<FormControl forName={name}>
  {#if isEditingTin}
    <MaskedInputV2
      id={name}
      {name}
      bind:ref={tinRef}
      iMaskOptions={{mask: tinInputData.mask}}
      showPlaceholder={true}
      {...showMobileStyles
        ? {label: tinInputData.tinLabel}
        : {placeholder: tinInputData.tinLabel}}
      bind:value
      invalid={!!error}
      inputmode="text"
      dangerousUnmask={false}
      disabled={!isEditingTin}
    />
    <input type="hidden" name="{prefix}validate-tin" value="true" />
  {:else}
    <TextInput
      {name}
      id={name}
      bind:value
      {...showMobileStyles
        ? {label: tinInputData.tinLabel}
        : {placeholder: tinInputData.tinLabel}}
      disabled
    >
      <InputButton
        slot="suffix"
        label={'Edit'}
        testId="edit-tin"
        leadingIcon="edit"
        on:click={toggleEditTin}
      />
    </TextInput>
    <input type="hidden" name="{prefix}validate-tin" value="false" />
  {/if}
</FormControl>
