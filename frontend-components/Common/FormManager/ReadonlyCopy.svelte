<script lang="ts">
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import CustomTooltip from 'Components/Common/CustomTooltip.svelte';
  import Input from 'Components/Common/FormManager/Input.svelte';
  import MaterialCopy from 'Components/Common/icons/MaterialCopy.svelte';

  let tooltipText = 'Click to copy';
  export let value: string;
  export let id: string;
  export let name: string = '';

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(value);

    tooltipText = 'Copied';

    setTimeout(() => {
      tooltipText = 'Click to copy';
    }, 1000);
  };
</script>

<div class="readonly-copy-input">
  <Input {id} {value} {name} readonly {...$$restProps} />
  <CustomTooltip size="small">
    <div
      class="copy-button"
      slot="source"
      use:accessibilityClick={copyToClipboard}
    >
      <span>
        <MaterialCopy />
        Copy
      </span>
    </div>
    <p slot="htmlMarkup" data-testid="readonly-copy-text">{tooltipText}</p>
  </CustomTooltip>
</div>

<style lang="scss">
  .readonly-copy-input {
    display: flex;
    align-items: baseline;

    & :global(.form-group) {
      flex-basis: 100%;
    }

    & :global(input):read-only {
      border-bottom-right-radius: 0;
      border-top-right-radius: 0;
      text-overflow: ellipsis;
    }

    & .copy-button {
      border-radius: 0.25rem;
      border-bottom-left-radius: 0;
      border-top-left-radius: 0;
      width: fit-content;
      text-wrap: nowrap;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.56rem 1.125rem;
      border: 0.065rem solid #d0d5dd;
      border-left: none;
      transition: background-color 0.2s ease-out;

      &:hover {
        cursor: pointer;
        background-color: #e9e9e9;
      }

      & span {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
      }
    }

    & p {
      text-wrap: nowrap;
      margin-bottom: unset;
    }
  }
</style>
