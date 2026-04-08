<script lang="ts">
  import {SectionNotice} from 'Catalyst/components/SectionNotice';
  import {RadioButton} from 'Catalyst/components/RadioButton';
  import {MaskedInput} from 'Catalyst/components/MaskedInput';
  import {FormControl} from 'Catalyst/components/FormControl';
  import {w9FormData} from 'Store/engage/w9FormStore';
  import type {TinType} from 'Store/engage/w9FormStore';

  let tinTypeGroup: TinType = $w9FormData.tinType;

  $: {
    if (tinTypeGroup !== $w9FormData.tinType) {
      w9FormData.update(d => ({
        ...d,
        tinType: tinTypeGroup,
        ssn: tinTypeGroup === 'ssn' ? d.ssn : '',
        ein: tinTypeGroup === 'ein' ? d.ein : '',
      }));
    }
  }

  $: iMaskOptions =
    $w9FormData.tinType === 'ssn'
      ? {mask: '000-00-0000'}
      : {mask: '00-0000000'};

  $: placeholder =
    $w9FormData.tinType === 'ssn'
      ? 'Type your Social Security Number (SSN)'
      : 'Type your Employer Identification Number (EIN)';

  const handleTinChange = (e: CustomEvent) => {
    const raw = e.detail?.value?.replace(/\D/g, '') ?? '';
    w9FormData.update(d => ({
      ...d,
      [d.tinType]: raw,
    }));
  };
</script>

<div class="flex flex-col gap-5">
  <SectionNotice
    semantic="info"
    message="Enter your Taxpayer Identification Number (TIN) in the appropriate box. For individuals, this is your Social Security Number (SSN). For entities, use your Employer Identification Number (EIN)."
  />

  <div class="flex gap-6">
    <RadioButton
      id="w9-tin-ssn"
      name="w9-tin-type"
      value="ssn"
      label="Social Security Number (SSN)"
      bind:group={tinTypeGroup}
    />
    <RadioButton
      id="w9-tin-ein"
      name="w9-tin-type"
      value="ein"
      label="Employer Identification Number (EIN)"
      bind:group={tinTypeGroup}
    />
  </div>

  <FormControl forName="w9-tin-input">
    <MaskedInput
      id="w9-tin-input"
      {iMaskOptions}
      {placeholder}
      unmask={true}
      value={$w9FormData.tinType === 'ssn' ? $w9FormData.ssn : $w9FormData.ein}
      on:accept={handleTinChange}
    />
  </FormControl>
</div>
