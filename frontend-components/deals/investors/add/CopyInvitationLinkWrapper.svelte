<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import type {CustomElementEvent} from 'Types/event';

  export let currentUrl: string;

  let updatedValue = currentUrl;
  let btnIcon: 'link' | 'check' = 'link';

  const updateText = (e: CustomElementEvent<HTMLInputElement>) => {
    e.preventDefault();
    updatedValue = e.target.value;
    copyToClipboard();
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(updatedValue);

      btnIcon = 'check';

      setTimeout(() => {
        btnIcon = 'link';
      }, 800);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };
</script>

<div style="display: none;" data-testid="invitation-url-wrapper">
  <!-- "js-invitation-url-with_tags" captures the latest tags added by the user -->
  <input
    class="form-control js-invitation-url-with_tags disabled"
    id="invitation-link"
    type="text"
    on:select={updateText}
  />
</div>

<CatalystApp>
  <!-- "data-copy-input" triggers a new update the value of the "invitation-link" -->
  <Button
    class="btn btn-primary"
    data-copy-input="true"
    data-value-target="invitation-link"
    size="md"
    label="Copy link"
    leadingIcon={btnIcon}
    on:click={() => copyToClipboard()}
  />
</CatalystApp>
