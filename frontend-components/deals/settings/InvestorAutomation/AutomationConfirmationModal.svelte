<script lang="ts">
  import {Modal} from 'Catalyst/components/Modal';
  import {Button} from 'Catalyst/components/Button';
  import {SectionNotice} from 'Catalyst/components/SectionNotice';

  export let open: boolean = false;
  export let modalType: 'enable' | 'disable' = 'enable';
  export let automationType: 'review' | 'acceptance';

  export let onCancel: () => void;
  export let onConfirm: () => void;

  const handleCancel = () => {
    onCancel();
  };

  const handleConfirm = () => {
    onConfirm();
  };

  const configMap = {
    review: {
      enable: {
        title: 'Enable automated reviews',
        description:
          "Automate the investor review process to move investors to 'ready for countersignature'",
        notice: {
          title: 'Important Notice',
          message:
            'Once enabled, investors who pass background checks will automatically advance to the next stage. You can disable this feature at any time.',
        },
        cancelLabel: 'Cancel',
        confirmLabel: 'Enable',
      },
      disable: {
        title: 'Disable automated reviews',
        description: 'Turn off the automated investor review process',
        notice: {
          title: 'Warning',
          message:
            'All future investors will require manual review and approval before they can proceed to the next stage. This may significantly increase processing time and require additional manual oversight.',
        },
        cancelLabel: 'Keep enabled',
        confirmLabel: 'Disable automation',
      },
    },
    acceptance: {
      enable: {
        title: 'Enable automated acceptance',
        description:
          'Automate the countersignature process to accept eligible investors',
        notice: {
          title: 'Important Notice',
          message:
            'By enabling, you acknowledge this will automate the application of your electronic signature to eligible investments. You confirm that this process is being facilitated at your direction.',
        },
        cancelLabel: 'Cancel',
        confirmLabel: 'Enable',
      },
      disable: {
        title: 'Disable automated acceptance',
        description:
          "This will stop the automation in the investor review process to move 'cleared' investors to 'ready for countersignature'",
        notice: {
          title: 'Warning',
          message:
            'All future investor acceptances will require manual review and approval. This may cause delays in final investor approval and require additional manual processing.',
        },
        cancelLabel: 'Keep enabled',
        confirmLabel: 'Disable automation',
      },
    },
  };

  $: content = configMap[automationType][modalType];
</script>

<Modal bind:open on:close={handleCancel} size="xs" title={content.title}>
  <div class="p-[20px]" slot="body">
    <div class="mb-4 text-xs font-medium text-[var(--palettes-slate-blue-575)]">
      {content.description}
    </div>
    <SectionNotice
      semantic="warning"
      title={content.notice.title}
      message={content.notice.message}
    />
  </div>
  <svelte:fragment slot="footer">
    <Button
      label={content.cancelLabel}
      style="outlined"
      on:click={handleCancel}
    />
    <Button
      label={content.confirmLabel}
      style="filled"
      on:click={handleConfirm}
    />
  </svelte:fragment>
</Modal>
