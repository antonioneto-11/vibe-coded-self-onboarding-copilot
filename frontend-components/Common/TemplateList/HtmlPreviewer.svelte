<script lang="ts">
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import {getIcon} from 'Catalyst/utility/getIcon';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import {applyPreviewRenderMode} from 'Utility/htmlEditor/addOns';

  export let htmlContent: string = '';
  export let toggleResolution: boolean = true;
  export let renderMode: string = 'production';
  export let showPreviewHeader: boolean = false;

  let iframe: HTMLIFrameElement;

  const DESKTOP_RESOLUTION = '1200';
  const MOBILE_RESOLUTION = '375';

  const desktopIcon = getIcon('desktop_mac');
  const mobileIcon = getIcon('phone_iphone');

  const toggleItems = [
    {key: 'desktop', icon: desktopIcon, testId: 'desktop-toggle'},
    {
      key: 'mobile',
      icon: mobileIcon,
      testId: 'mobile-toggle',
      borderClass: 'left-border',
    },
  ];

  let selectedResolution = 'desktop';
  let maxWidthContainer: string = DESKTOP_RESOLUTION;

  const handleSwitchResolution = (resolution: string) => (): void => {
    selectedResolution = resolution;
    maxWidthContainer =
      resolution === 'desktop' ? DESKTOP_RESOLUTION : MOBILE_RESOLUTION;
  };

  const handleIframeLoad = (event: Event) => {
    applyPreviewRenderMode(event.target as HTMLIFrameElement);
  };

  $: {
    if (renderMode === 'preview' && iframe) {
      iframe.removeEventListener('load', handleIframeLoad);
      iframe.addEventListener('load', handleIframeLoad);
    }
  }
</script>

<div class="html-previewer-container" data-testid="html-previewer-container">
  {#if showPreviewHeader && toggleResolution}
    <div class="preview-header" data-testid="preview-header">
      <span class="preview-mode-label">Preview mode</span>
      <div class="header-toggle-resize" data-testid="header-toggle-resize">
        {#each toggleItems as item}
          <div
            class="toggle-item {item.borderClass || ''}"
            class:selected={selectedResolution === item.key}
            use:accessibilityClick={handleSwitchResolution(item.key)}
            data-testid={item.testId}
          >
            <Icon
              name={item.icon}
              class="toggle-icon"
              density={'compact'}
              size={'24dp'}
            />
          </div>
        {/each}
      </div>
    </div>
  {:else if toggleResolution}
    <div class="toggle-resize" data-testid="toggle-resize">
      {#each toggleItems as item}
        <div
          class="toggle-item {item.borderClass || ''}"
          class:selected={selectedResolution === item.key}
          use:accessibilityClick={handleSwitchResolution(item.key)}
          data-testid={item.testId}
        >
          <Icon
            name={item.icon}
            class="toggle-icon"
            density={'compact'}
            size={'24dp'}
          />
        </div>
      {/each}
    </div>
  {/if}
  <div
    class="preview-wrapper-container"
    class:with-header={showPreviewHeader}
    style="max-width:{maxWidthContainer}px"
    data-testid="preview-wrapper-container"
  >
    <iframe
      id="previewFrame"
      title="HTML content preview"
      width="100%"
      height="100%"
      frameborder="0"
      sandbox="allow-same-origin"
      srcdoc={htmlContent}
      data-testid="preview-frame"
      bind:this={iframe}
    />
  </div>
</div>

<style lang="scss">
  .html-previewer-container {
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
  }

  .preview-header {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    padding: var(--spacing-2) var(--spacing-4);
    border-bottom: var(--spacing-px) solid var(--palettes-neutral-100);
  }

  .preview-mode-label {
    position: absolute;
    left: var(--spacing-4);
    margin: 0;
    font-size: var(--font-size-text-xl);
    font-weight: var(--font-weight-medium);
    color: var(--palettes-slate-blue-575);
  }

  .header-toggle-resize {
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--spacing-2);
    border: var(--spacing-px) solid var(--palettes-neutral-100);
    background: var(--palettes-neutral-0);
    overflow: hidden;
  }

  .toggle-resize {
    position: absolute;
    display: flex;
    cursor: pointer;
    align-items: center;
    justify-content: center;
    top: 0;
    right: 0;
    border-radius: var(--spacing-2);
    border: var(--spacing-px) solid var(--palettes-neutral-100);
    z-index: 1;
    background: var(--palettes-neutral-0);
    overflow: hidden;
  }

  .toggle-item {
    padding: var(--spacing-2);
    transition: background-color 0.2s ease-in-out;
    display: flex;
    align-items: center;
    justify-content: center;
    background: none;
    border: none;
    cursor: pointer;

    &.left-border {
      border-left: var(--spacing-px) solid var(--palettes-neutral-100);
    }

    &:hover {
      background-color: var(--palettes-neutral-100);
    }

    & :global(.toggle-icon) {
      color: var(--palettes-neutral-400);
      transition: color 0.2s ease-in-out;
    }
  }

  .toggle-item.selected {
    background-color: var(--palettes-brand-color-75);

    & :global(.toggle-icon) {
      color: var(--palettes-brand-color-425);
    }
  }

  .preview-wrapper-container {
    width: 100%;
    margin: 0px auto;
    height: 600px;
    overflow-y: auto;
    transition: max-width 0.2s ease-in-out;

    &.with-header {
      flex: 1;
      height: auto;
    }
  }
</style>
