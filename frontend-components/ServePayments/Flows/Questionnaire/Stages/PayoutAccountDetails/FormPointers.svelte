<ol data-testid="form-pointers">
  <li>Chequing account only</li>
  <li>Should <b>not</b> be an intermediary account</li>
  <li>Account must be in issuer's name</li>
  <li>Issuer must have control over it</li>
</ol>

<style lang="scss">
  ol {
    counter-reset: item;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    padding: 1rem;
    margin-top: 1.5rem;

    border-radius: 0.25rem;
    border: 1px solid var(--Primary-300, #abd6d3);
    background: var(--Primary-25, #fafcfc);

    & > li {
      display: flex;
      counter-increment: item;
      align-items: center;
      gap: 0.5rem;
      color: #2e9990;

      &::before {
        content: counter(item);
        font-weight: 500;
        margin-right: 10px;
        border: #2e9990 2px solid;
        color: #2e9990;
        border-radius: 50%;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
  }
</style>
