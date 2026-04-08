<button on:click data-testid="view-all-button">
  <span>View All</span>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path
      fill-rule="evenodd"
      d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
      clip-rule="evenodd"
    />
  </svg>
</button>

<style lang="scss">
  button {
    align-items: center;
    background: #ffffff;
    border-radius: 4px;
    border: 1px solid #d0d5dd;
    box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
    color: #344054;
    display: flex;
    font-size: 0.875rem;
    font-weight: 500;
    gap: 0.625rem;
    line-height: 1.375;
    padding: 0.1875rem 0.25rem 0.1875rem 0.5rem;
  }

  svg {
    width: 1rem;
    height: 1rem;
  }
</style>
