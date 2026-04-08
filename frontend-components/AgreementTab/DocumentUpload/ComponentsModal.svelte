<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import Button from 'Components/shared/Button/Button.svelte';
  import {ButtonColorScheme, ButtonVariant} from 'Types/shared/Button';
  import Documents from 'Components/AgreementTab/ComponentLibrary/Documents.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import CustomComponentUpload from './CustomComponentUpload.svelte';

  const dispatchEvent = createEventDispatcher();

  export let isOpen = false;

  const closeModal = () => dispatchEvent('close');
</script>

<Modal
  centered
  {isOpen}
  large
  showDivider={false}
  showClose={false}
  close={closeModal}
>
  <div slot="title" class="title-wrapper">
    <div class="title">Customize Components</div>
  </div>
  <div slot="content">
    <div class="px-4">
      <Documents refresh={isOpen} />
      <CustomComponentUpload />
    </div>
    <div class="footer-container">
      <Button
        variant={ButtonVariant.OUTLINE}
        colorScheme={ButtonColorScheme.GRAY}
        on:click={closeModal}>Cancel</Button
      >
      <Button>Save</Button>
    </div>
  </div>
</Modal>

<style lang="scss">
  .title {
    font-size: 1.125rem;
    font-weight: 600;
    line-height: 1.5555555;
    text-align: left;
    padding: 1.5rem 1.5rem 0 1.5rem;
  }

  .footer-container {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 2rem 0 1rem 0;

    & > :global(*) + :global(*) {
      margin-left: 1rem;
    }
  }
</style>
