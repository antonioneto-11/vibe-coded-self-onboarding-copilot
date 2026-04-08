<script lang="ts">
  export let dropdownLinks: Array<DropdownLink> = [];

  let isOpen: boolean = false;
  const toggle = () => (isOpen = !isOpen);

  type DropdownLink = {
    label: string;
    path: string;
  };
</script>

<div class="kebab-dropdown-component" data-testid="kebab-drop-down-component">
  <button
    on:click={toggle}
    aria-expanded={isOpen}
    class="kebab-dropdown-btn"
    data-testid="kebab-drop-down-btn"
  >
    <svg
      width="15"
      height="15"
      viewBox="-3 -3 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12.5 8.98438C14.4434 8.98438 16.0156 10.5566 16.0156 12.5C16.0156 14.4434 14.4434 16.0156 12.5 16.0156C10.5566 16.0156 8.98438 14.4434 8.98438 12.5C8.98438 10.5566 10.5566 8.98438 12.5 8.98438ZM8.98438 3.90625C8.98438 5.84961 10.5566 7.42188 12.5 7.42188C14.4434 7.42188 16.0156 5.84961 16.0156 3.90625C16.0156 1.96289 14.4434 0.390625 12.5 0.390625C10.5566 0.390625 8.98438 1.96289 8.98438 3.90625ZM8.98438 21.0938C8.98438 23.0371 10.5566 24.6094 12.5 24.6094C14.4434 24.6094 16.0156 23.0371 16.0156 21.0938C16.0156 19.1504 14.4434 17.5781 12.5 17.5781C10.5566 17.5781 8.98438 19.1504 8.98438 21.0938Z"
        fill="black"
      />
    </svg>
  </button>
  {#if isOpen}
    <div class="kebab-dropdown-menu" data-testid="kebab-drop-down-menu">
      {#each dropdownLinks as link}
        <a href={link.path} data-testid="kebab-drop-down-menu-link"
          >{link.label}</a
        >
      {/each}
    </div>
  {/if}
</div>

<style type="text/postcss">
  .kebab-dropdown-component {
    float: right;
    position: relative;
    display: inline-block;
    margin-top: 1rem;
  }

  .kebab-dropdown-btn {
    background: none;
    border: none;
    color: #8c8c8c;
    font-size: 1rem;
    margin: 0.3rem auto;
  }

  .kebab-dropdown-btn:hover,
  .kebab-dropdown-btn:focus {
    background: #f0f0f1;
    border-radius: 50%;
    align-items: center;
    text-align: center;
  }

  .kebab-dropdown-menu {
    background: #ffffff;
    min-width: 16rem;
    position: absolute;
    right: 0;
    overflow: auto;
    padding: 0.25rem 0;
    box-shadow: 0 0.063rem 0.25rem rgba(0, 0, 0, 0.4);
    border-radius: 0.25rem;
  }

  .kebab-dropdown-menu a {
    padding: 0.75rem 1rem;
    text-decoration: none;
    display: block;
    color: #262626;
    font-style: normal;
    font-weight: 500;
    font-size: 1rem;
    line-height: 1.5;
  }

  .kebab-dropdown-menu a:hover {
    background: #fafafa;
  }
</style>
