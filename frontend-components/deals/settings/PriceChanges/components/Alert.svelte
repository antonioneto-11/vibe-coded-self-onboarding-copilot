<script lang="ts">
  import {DateTime} from 'luxon';
  import {createEventDispatcher} from 'svelte';

  const dispatch = createEventDispatcher();

  const FORMAT = 'MMM dd, yyyy, hh:mm a ZZZZ';
  const ZONE = 'America/New_York';

  export let scheduledDate: string = new Date().toISOString();
  export let oldPrice = 0;
  export let newPrice = 0;
  export let currencySymbol = '$';

  const TextOldPrice = `${currencySymbol}${oldPrice.toFixed(3)}`;
  const TextNewPrice = `${currencySymbol}${newPrice.toFixed(3)}`;
</script>

<div class="alert-container" data-testid="alert">
  <svg
    class="icon"
    fill="none"
    stroke-width="2"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
  <div class="content">
    <div class="text-container">
      <p class="heading">
        Price change scheduled for <span data-testid="scheduled-date">
          {DateTime.fromISO(scheduledDate).setZone(ZONE).toFormat(FORMAT)}
        </span>
      </p>
      <p class="description">
        Price will update from <span data-testid="old-price">
          {TextOldPrice}
        </span>
        to
        <span data-testid="new-price">
          {TextNewPrice}
        </span>
        .
      </p>
    </div>
    <button class="action-button" on:click={() => dispatch('cancel')}>
      Cancel price change
    </button>
  </div>
</div>

<style lang="postcss">
  .alert-container {
    background: #fafcfc;
    border: 1px solid #abd6d3;
    border-radius: 4px;
    display: flex;
    padding: 1rem;

    & > * + * {
      margin-left: 0.75rem !important;
    }
  }

  .icon {
    color: #2e9990;
    width: 1.125rem;
    height: 1.125rem;
  }

  .content > * + * {
    margin-top: 0.75rem !important;
  }

  .text-container > * + * {
    margin-top: 0.25rem !important;
  }

  .heading {
    color: #257a73;
    font-size: 0.875rem; /* 14px */
    font-weight: 500;
    line-height: 1.4285714; /* 20 / 14 */
    margin: 0;
  }

  .description {
    color: #2e9990;
    font-size: 0.875rem; /* 14px */
    font-weight: 400;
    line-height: 1.4285714; /* 20 / 14 */
    margin: 0;
  }

  .action-button {
    background: transparent;
    border: 0;
    color: #257a73;
    cursor: pointer;
    font-size: 0.875rem; /* 14px */
    font-weight: 500;
    line-height: 1.4285714; /* 20 / 14 */
    padding: 0;

    &:focus,
    &:hover {
      outline: 0;
      text-decoration: underline;
    }
  }
</style>
