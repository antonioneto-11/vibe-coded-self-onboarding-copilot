<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
  import {Modal} from 'Catalyst/components/Modal';
  import {createEventDispatcher} from 'svelte';

  export let open: boolean = false;

  const dispatch = createEventDispatcher();

  const submit = () => {
    dispatch('submit');
  };
</script>

<Modal
  bind:open
  size="xs"
  on:close={() => (open = false)}
  title="Switch template"
>
  <div
    slot="body"
    class="p-6 flex justify-center items-center text-base font-medium leading-6 body-text-color"
  >
    Any customizations you've made to the current template will be lost. Are you
    sure you want to switch to a new template?
  </div>
  <div slot="footer" data-testid="switch-template-modal-footer">
    <Button
      size="md"
      label="Switch template"
      data-testid="switch-template-button"
      on:click={submit}
    />
  </div>
</Modal>

<style lang="postcss">
  .body-text-color {
    color: #475467;
  }
</style>
