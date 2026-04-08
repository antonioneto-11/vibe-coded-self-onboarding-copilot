<script lang="ts">
  import CopyClipBoard from 'Components/Common/CopyClipBoard.svelte';
  import CustomTooltip from 'Components/Common/CustomTooltip.svelte';
  import {getElementById} from 'Utility/document';

  export let value = '';

  const copyToClipboard = () => {
    const app = new CopyClipBoard({
      target: getElementById('clipboard'),
      props: {value},
    });
    app.$destroy();
  };

  const clickedButton = async (): Promise<void> => {
    copyToClipboard();
  };

  let icon = '<i class="fas fa-fw fa-clipboard" />';

  const changeIcon = (): void => {
    setTimeout(() => {
      icon = '<i class="fas fa-fw fa-clipboard" />';
    }, 1000);
    icon = '<i class="fas fa-fw fa-check" />';
  };
</script>

<div class="mb-3">
  <span class="form-label"><slot /></span>
  <div class="input-group">
    <input class="form-control" readonly={true} {value} />
    <div
      class="input-group-append"
      on:click={clickedButton}
      on:keydown={clickedButton}
      role="button"
      tabindex="0"
    >
      <button type="button" class="btn btn-sm btn-neutral">
        <div
          data-testid="issuer-copy-button"
          on:click={changeIcon}
          on:keydown={changeIcon}
          role="button"
          tabindex="0"
        >
          <CustomTooltip>
            <div slot="source">{@html icon}</div>
            <div slot="htmlMarkup">Copy to clipboard</div>
          </CustomTooltip>
        </div>
      </button>
    </div>
  </div>
  <div id="clipboard" />
</div>
