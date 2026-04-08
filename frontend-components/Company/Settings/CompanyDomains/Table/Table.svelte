<div
  class="configured-domains-table-wrapper"
  data-testid="configured-domains-common-table"
>
  <table class="configured-domains-table">
    <thead class="table-head">
      <slot name="header" />
    </thead>
    <tbody>
      <slot name="body" />
    </tbody>
  </table>
</div>

<style lang="postcss">
  .configured-domains-table-wrapper {
    max-width: 100%;
    overflow: auto;
  }

  .configured-domains-table {
    width: 100%;
    color: #4c4c4c;
    border-collapse: separate;
    border-spacing: 0;
    border: 1px solid #e9e9e9;
    border-radius: 0.5rem; /* 12px */

    & :global(th) {
      white-space: nowrap;
    }

    & :global(th),
    & :global(td) {
      padding: 1rem; /* 16px */
      border-top: 1px solid #e9e9e9;
    }

    & :global(th:first-of-type) {
      border-top-left-radius: 0.5rem; /* 12px */
    }
    & :global(th:last-of-type) {
      border-top-right-radius: 0.5rem; /* 12px */
    }
    & :global(tr:last-of-type) :global(td:first-of-type) {
      border-bottom-left-radius: 0.5rem; /* 12px */
    }
    & :global(tr:last-of-type) :global(td:last-of-type) {
      border-bottom-right-radius: 0.5rem; /* 12px */
    }

    & th.actions-column {
      width: 1rem;
    }
  }

  .table-head {
    background-color: #eaecf0;
  }
</style>
