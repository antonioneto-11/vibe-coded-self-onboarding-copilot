<!-- This element will be reusable only for number from 1 to 9 -->
<script lang="ts">
  export let items: string[];
</script>

<!-- Take icon from here https://fonts.google.com/icons?icon.query=counter+1 -->

<div data-testid="numbered-icons-list" class="item-container">
  <ul class="item-list">
    {#each items as item, index}
      <li class="item-item">
        <span class="material-symbols-outlined"> counter_{index + 1} </span>
        <div class="item-text">{item}</div>
      </li>
    {/each}
  </ul>
</div>

<style>
  ul,
  li {
    all: unset;
  }

  :root {
    --primary-color: #2e9990;
    --primary-border: #abd6d3;
    --primary-background: #fafcfc;
  }

  .item-container {
    width: 100%;
    padding: 1rem;
    gap: 0.75rem;
    border-radius: 0.25rem;
    border: 1px solid var(--primary-border);
    background: var(--primary-background);
  }

  .item-list {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }

  .item-item {
    display: flex;
    align-items: center;
    align-self: stretch;
    gap: 0.5rem;
  }

  .item-text {
    margin-top: 2px;
    color: var(--primary-color);
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.25rem;
  }

  .material-symbols-outlined {
    display: flex;
    align-items: center;
    color: var(--primary-color);
    font-size: 20px;
  }

  @font-face {
    font-family: 'Material Symbols Outlined';
    font-style: normal;
    font-weight: 300;
    src: url('/webfonts/MaterialSymbolsOutlined.woff2') format('woff2');
  }

  .material-symbols-outlined {
    font-family: 'Material Symbols Outlined';
    font-weight: normal;
    font-style: normal;
    font-size: 24px;
    line-height: 1;
    letter-spacing: normal;
    text-transform: none;
    display: inline-block;
    white-space: nowrap;
    word-wrap: normal;
    direction: ltr;
    -webkit-font-feature-settings: 'liga';
    -webkit-font-smoothing: antialiased;
  }
</style>
