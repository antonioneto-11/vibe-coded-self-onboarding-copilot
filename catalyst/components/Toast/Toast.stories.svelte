<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {Toast} from '.';

  export const meta = {
    title: 'Molecules/Toast',
    component: Toast,
  };
</script>

<script lang="ts">
  import ToastNotification from 'Components/ToastNotification.svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import type {Alert} from 'Store/LocalAlertStore';
  import {alertStore} from 'Store/LocalAlertStore';

  let actionMessage: string = '';
  const onPrimaryAction = (): void => {
    actionMessage = 'Primary action';
  };
  const onSecondaryAction = (): void => {
    actionMessage = 'Secondary action';
  };
  const onClose = (): void => {
    actionMessage = 'Close';
  };

  let disableAutoClose: boolean = false;

  $: openToastNotification = (
    type: Alert['type'],
    message: string,
    autoClose: boolean = false
  ) => {
    disableAutoClose = autoClose;
    alertStore.setAlert({
      type: type,
      message: message,
    });
  };
</script>

<Template let:args>
  {#if args.message}
    <Toast
      title={args.title}
      style={args.style}
      semantic={args.semantic}
      leadingIcon={args.leadingIcon}
      enableClose={args.enableClose}
      primaryActionLabel={args.primaryActionLabel}
      secondaryActionLabel={args.secondaryActionLabel}
      on:primaryAction={onPrimaryAction}
      on:secondaryAction={onSecondaryAction}
      on:close={onClose}
    >
      {args.message}
    </Toast>
  {:else}
    <Toast
      title={args.title}
      style={args.style}
      semantic={args.semantic}
      leadingIcon={args.leadingIcon}
      enableClose={args.enableClose}
      primaryActionLabel={args.primaryActionLabel}
      secondaryActionLabel={args.secondaryActionLabel}
      on:primaryAction={onPrimaryAction}
      on:secondaryAction={onSecondaryAction}
      on:close={onClose}
    />
  {/if}
</Template>

<Story
  name="Interactive"
  args={{
    title: 'This is the toast title',
    leadingIcon: 'info',
    enableClose: true,
    primaryActionLabel: 'Primary Action',
    secondaryActionLabel: 'Secondary Action',
    message: 'This is the toast message',
  }}
/>

{#if actionMessage}
  <div class="mt-6 flex flex-col gap-4">
    <p>{actionMessage}</p>
  </div>
{/if}

<Story name="Default">
  <Toast title="This is the default toast" />
</Story>

<Story name="Styles/Semantic">
  <Toast title="This is the toast title" style="tonal" semantic="neutral">
    Tonal and neutral
  </Toast>
  <br />
  <Toast title="This is the toast title" style="tonal" semantic="info">
    Tonal and info
  </Toast>
  <br />
  <Toast title="This is the toast title" style="tonal" semantic="error">
    Tonal and error
  </Toast>
  <br />
  <Toast title="This is the toast title" style="tonal" semantic="warning">
    Tonal and warning
  </Toast>
  <br />
  <Toast title="This is the toast title" style="tonal" semantic="success">
    Tonal and success
  </Toast>
  <br />
  <Toast title="This is the toast title" style="tonal" semantic="brand">
    Tonal and brand
  </Toast>
  <br />
  <Toast title="This is the toast title" style="filled" semantic="neutral">
    Filled and neutral
  </Toast>
  <br />
  <Toast title="This is the toast title" style="filled" semantic="info">
    Filled and info
  </Toast>
  <br />
  <Toast title="This is the toast title" style="filled" semantic="error">
    Filled and error
  </Toast>
  <br />
  <Toast title="This is the toast title" style="filled" semantic="warning">
    Filled and warning
  </Toast>
  <br />
  <Toast title="This is the toast title" style="filled" semantic="success">
    Filled and success
  </Toast>
  <br />
  <Toast title="This is the toast title" style="filled" semantic="brand">
    Filled and brand
  </Toast>
</Story>

<Story name="Toast Notification">
  <div id="t" class="w-96 ml-32">
    <ToastNotification
      {disableAutoClose}
      wrapperClass="fixed bottom-0 w-full ml-32 max-w-[32rem]"
    />
  </div>
  <div class="flex flex-col gap-2 w-44">
    <Button
      label="Open Success"
      on:click={() =>
        openToastNotification('success', 'This is a success message!')}
    />
    <Button
      label="Open Error"
      on:click={() =>
        openToastNotification('danger', 'This is an error message!')}
    />
    <Button
      label="Open Warning"
      on:click={() =>
        openToastNotification('warning', 'This is a warning message!')}
    />
    <Button
      label="Disable auto-closing"
      on:click={() =>
        openToastNotification('success', "This message won't autoclose", true)}
    />
  </div>
</Story>
