<script lang="ts">
  import {newStyleStore} from 'Store/newStyleStore';
  import type {TabItem} from 'Types/shared/Tabs';

  export let items: TabItem[] = [];
  export let activeTabIndex = 0;

  const handleClick = (tabIndex: number) => () => {
    activeTabIndex = tabIndex;
  };
</script>

{#if !$newStyleStore}
  <ul class="tabs" data-testid="tabs-container">
    {#each items as item, i}
      <li data-testid={`${item.label}-tab`}>
        <div
          class={`label ${activeTabIndex === i ? 'active' : ''}`}
          on:click={handleClick(i)}
          on:keydown={handleClick(i)}
          role="button"
          tabindex="0"
        >
          <div>{item.label}</div>
          {#if typeof item.alertCount !== 'undefined'}
            <div class="alert-count" data-testid="alert-count">
              {item.alertCount}
            </div>
          {/if}
        </div>
      </li>
    {/each}
  </ul>
{/if}
{#each items as item, i}
  {#if activeTabIndex === i}
    <svelte:component this={item.content} {$newStyleStore}>
      <div slot="tab-buttons">
        {#if $newStyleStore}
          <div class="tabs-buttons-container">
            {#each items as item, i}
              <div
                class="tab-button"
                class:active-new-style={activeTabIndex === i}
                on:click={handleClick(i)}
                on:keydown={handleClick(i)}
                role="button"
                tabindex="0"
              >
                <div>{item.label}</div>
                {#if typeof item.alertCount !== 'undefined'}
                  <div class="alert-count-new" data-testid="alert-count">
                    {item.alertCount}
                  </div>
                {/if}
              </div>
            {/each}
          </div>
        {/if}
      </div>
    </svelte:component>
  {/if}
{/each}

<style lang="postcss">
  .tabs-buttons-container {
    display: flex;
    padding: 0.25rem;
    align-items: center;
    border-radius: 2rem;
    border: 1px solid var(--Gray-100, #f2f4f7);
    background: var(--Gray-50, #f9fafb);
    width: fit-content;
    gap: 0.5rem;
  }

  .tab-button {
    display: flex;
    color: var(--Gray-500, #667085);
    font-family: 'Inter';
    font-size: 0.875rem;
    font-weight: 400;
    cursor: pointer;
    justify-content: center;
    align-items: center;
    padding: 0.5rem 0.75rem;
    gap: 0.5rem;
  }

  .active-new-style {
    display: flex;
    padding: 0.5rem 0.75rem;
    justify-content: center;
    align-items: center;
    border-radius: 2.75rem;
    background: var(--Base-White, #fff);
    box-shadow:
      0px 1px 3px 0px rgba(16, 24, 40, 0.1),
      0px 1px 2px 0px rgba(16, 24, 40, 0.06);
    color: var(--Gray-700, #344054);
  }

  .alert-count-new {
    display: flex;
    padding: 0.125rem 0.5rem;
    justify-content: center;
    align-items: center;
    border-radius: 1.75rem;
    background: var(--Gray-100, #f2f4f7);
    color: var(--Gray-700, #344054);
    text-align: center;
    font-family: 'Inter';
    font-size: 0.75rem;
    line-height: 1.125rem;
  }

  .tabs {
    box-shadow: inset 0 -10px 0px -9px #eaecf0; /* 9px instead of 10px to account for the border which is 1px tall */
    display: flex;
    flex-wrap: wrap;
    list-style: none;
    margin: 24px 0 32px;
    padding: 0;

    & > * + * {
      margin-left: 8px !important;
    }
  }

  .alert-count {
    align-items: center;
    border-radius: 999999999px;
    display: flex;
    font-size: 0.75rem; /* 12px */
    font-weight: 500;
    justify-content: center;
    line-height: 1.5; /* 24 / 16 */
    padding: 2px 8px;
  }

  .label {
    border-bottom: 2px solid transparent;
    color: #667085;
    cursor: pointer;
    display: flex;
    font-size: 0.875rem; /* 14px */
    font-weight: 500;
    line-height: 1.5714285; /* 22 / 14 - 22 instead of 20 so a tab without alert is 22px tall still */
    padding: 0 4px 20px;
    transition: 0.2s;

    & > .alert-count {
      background: #f2f4f7;
      color: #344054;
    }

    &.active {
      border-color: #0e9384;
      color: #0e9384;

      & > .alert-count {
        background: #eaf5f4;
        color: #0e9384;
      }
    }

    & > * + * {
      margin-left: 8px !important;
    }
  }
</style>
