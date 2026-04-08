<script lang="ts">
  import {TextInput} from 'Catalyst/components/TextInput';
  import {InputButton} from 'Catalyst/components/InputButton';
  import {Tooltip} from 'Catalyst/components/Tooltip';
  import type {ReadonlyCopyInputProps} from '.';

  type $$Props = ReadonlyCopyInputProps;

  export let value: ReadonlyCopyInputProps['value'] = '';
  export let id: ReadonlyCopyInputProps['id'];
  export let name: ReadonlyCopyInputProps['name'] = '';

  let tooltipText = 'Click to copy';
  const copyButtonId = `copy-button-${id}`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(value);

      tooltipText = 'Copied';
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };
</script>

<TextInput {...$$restProps} {id} {name} {value} readonly>
  <div slot="suffix" id={copyButtonId} class="inline-block">
    <InputButton
      label="Copy"
      leadingIcon="content_copy"
      on:click={copyToClipboard}
    />
  </div>
</TextInput>

<Tooltip
  label={tooltipText}
  placement="top"
  trigger="click"
  triggeredBy={`#${copyButtonId}`}
  data-testid="readonly-copy-tooltip"
/>
