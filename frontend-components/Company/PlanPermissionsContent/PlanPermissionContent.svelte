<script lang="ts">
  import {getContext} from 'svelte';
  import type {GetContextModal} from 'Types/event';
  import Dialog from './PlanPermissionDialog.svelte';
  export let modalTitle = '';
  export let favicon = '';
  export let btnTitle = '';
  export let btnClasses = '';

  const {open} = getContext('simple-modal') as GetContextModal;

  const showDialog = () => {
    open(
      Dialog,
      {
        modalTitle: modalTitle,
      },
      {
        closeButton: false,
        closeOnEsc: true,
        closeOnOuterClick: false,
      }
    );
  };
</script>

<button class={btnClasses} on:click={showDialog}
  ><i class="fas fa-fw fa-sm {favicon}" /> {btnTitle}
</button>
