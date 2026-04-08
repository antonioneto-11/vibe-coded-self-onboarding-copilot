<script lang="ts">
  import {newStyleStore} from 'Store/newStyleStore';
  import {createEventDispatcher} from 'svelte';

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let row: any = null;

  export let isChecked: boolean = false;

  const dispatch = createEventDispatcher();

  const onHandleChange = (): void => {
    dispatch('filter', {
      type: isChecked ? 'ADD' : 'REMOVE',
      row,
    });
  };
</script>

<td class:new-td-style={$newStyleStore}>
  <label class="checkbox-container">
    <input
      type="checkbox"
      value={row.id}
      bind:checked={isChecked}
      on:change={onHandleChange}
    />
    <span class={$newStyleStore ? 'checkmark-new-style' : 'checkmark'} />
  </label>
</td>

<style lang="postcss">
  .new-td-style {
    padding-right: 16px !important;
    padding-left: 16px !important;
    width: 32px !important;
  }

  .checkbox-container {
    display: block;
    position: relative;
    margin-bottom: 1.315rem;
    cursor: pointer;
    font-size: 0.875rem;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;

    /* Hide the browser's default checkbox */
    & input {
      position: absolute;
      opacity: 0;
      cursor: pointer;
      height: 0;
      width: 0;
      left: 5px;
      top: 5px;
    }
  }

  /* Custom checkbox */
  .checkmark {
    position: absolute;
    top: 0.155rem;
    left: 0;
    height: 20px;
    width: 20px;
    background-color: #ffffff;
    border: 0.065rem solid #d0d5dd;
    border-radius: 0.25rem;
  }

  .checkmark-new-style {
    display: flex;
    width: var(--4, 16px);
    height: var(--4, 16px);
    flex-direction: column;
    justify-content: center;
    align-items: center;
    position: absolute;
    top: 0.155rem;
    left: 0;
    border-radius: 0.25rem;
    border: 0.5px solid var(--gray-300, #d1d5db);
    background: var(--gray-50, #f9fafb);
  }

  /* When the checkbox is checked, add a green background */
  .checkbox-container input:checked ~ .checkmark {
    background-color: #eaf5f4;
    border: 0.065rem solid #2e9990;
  }

  /* Create the checkmark/indicator (hidden when not checked) */
  .checkmark:after {
    content: '';
    position: absolute;
    display: none;
  }

  /* Show the checkmark when checked */
  .checkbox-container input:checked ~ .checkmark:after {
    display: block;
  }

  /* Checkmark/indicator styles */
  .checkbox-container .checkmark:after {
    left: 0.375rem;
    top: 0.185rem;
    width: 0.375rem;
    height: 10px;
    border: solid #2e9990;
    border-radius: 0.065rem;
    border-width: 0 0.125rem 0.125rem 0;
    -webkit-transform: rotate(45deg);
    -ms-transform: rotate(45deg);
    transform: rotate(45deg);
  }

  /* When the checkbox is checked, add a green background */
  .checkbox-container input:checked ~ .checkmark-new-style {
    background-color: #eaf5f4;
    border: 0.065rem solid #2e9990;
  }

  /* Create the checkmark/indicator (hidden when not checked) */
  .checkmark-new-style:after {
    content: '';
    position: absolute;
    display: none;
  }

  /* Show the checkmark when checked */
  .checkbox-container input:checked ~ .checkmark-new-style:after {
    display: block;
  }

  .checkbox-container .checkmark-new-style:after {
    bottom: 0.185rem;
    width: 0.3rem;
    height: 0.6rem;
    border: solid #2e9990;
    border-radius: 0.065rem;
    border-width: 0 0.125rem 0.125rem 0;
    -webkit-transform: rotate(45deg);
    -ms-transform: rotate(45deg);
    transform: rotate(45deg);
  }
</style>
