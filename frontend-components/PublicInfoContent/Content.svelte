<script lang="ts">
  import {getContext} from 'svelte';
  import Dialog from './Dialog.svelte';
  import type {GetContextModal} from 'Types/event';

  const {open} = getContext('simple-modal') as GetContextModal;

  const showDialog = () => {
    open(
      Dialog,
      {
        message: 'Public Info',
        hasForm: true,
      },
      {
        closeButton: false,
        closeOnEsc: true,
        closeOnOuterClick: false,
      }
    );
  };
</script>

<section>
  <button class="btn btn-sm btn-link font-weight-bold" on:click={showDialog}
    ><i class="fas fa-fw fa-sm fa-edit" /> Public Info
  </button>
</section>

<style>
  section {
    padding-top: 0.5rem;
  }
</style>
