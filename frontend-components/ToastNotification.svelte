<script lang="ts">
  import type {ToastProps} from 'Catalyst/components/Toast';
  import Toast from 'Catalyst/components/Toast/Toast.svelte';
  import {alertStore, type Alert as AlertType} from 'Store/LocalAlertStore';
  import {slide} from 'svelte/transition';
  import {onMount} from 'svelte';

  export let wrapperClass: string = '';
  export let disableAutoClose: boolean = false;

  let showToast: boolean = false;
  let title: string = '';
  let semantic: ToastProps['semantic'] = 'neutral';
  let timeoutId: ReturnType<typeof setTimeout> | null = null;
  let wrapperEl: HTMLDivElement | null = null;
  let computedLeft: number = 0;

  const baseClass: string =
    'fixed bottom-0 -translate-x-1/2 z-[9999] w-full max-w-[--toast-slots-toast-max-width]';

  const updatePosition = () => {
    if (wrapperClass) return;

    if (wrapperEl && wrapperEl.parentElement) {
      const rect = wrapperEl.parentElement.getBoundingClientRect();
      const left = rect.left + rect.width / 2;
      const toastWidth = wrapperEl.offsetWidth || 0;
      const minLeft = toastWidth / 2;
      const maxLeft = window.innerWidth - toastWidth / 2;
      computedLeft = Math.min(Math.max(left, minLeft), maxLeft);
    }
  };

  onMount(() => {
    if (wrapperClass) return () => {};

    const onResize = () => updatePosition();
    const onScroll = () => updatePosition();
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, true);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll, true);
      clearTimer();
    };
  });

  const clearTimer = () => {
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
  };

  const onClose = () => {
    clearTimer();
    alertStore.clear();
  };

  const durationFor = (type: AlertType['type']) => {
    if (type === 'danger') return 15000;
    return 5000;
  };

  const semanticFor = (type: AlertType['type']) => {
    if (type === 'danger') return 'error' as const;
    if (type === 'warning') return 'warning' as const;
    if (type === 'success') return 'success' as const;
    if (type === 'info') return 'info' as const;
    if (type === 'brand') return 'brand' as const;
    return 'neutral' as const;
  };

  $: showAlert = (alert: AlertType) => {
    showToast = true;
    title = alert.message;
    semantic = semanticFor(alert.type);

    clearTimer();

    if (!disableAutoClose) {
      timeoutId = setTimeout(() => {
        alertStore.clear();
      }, durationFor(alert.type));
    }
  };

  const hideAlert = () => {
    showToast = false;
    clearTimer();
  };

  $: if (wrapperEl && showToast && !wrapperClass) {
    updatePosition();
  }

  $: {
    if ($alertStore) {
      showAlert($alertStore);
    } else {
      hideAlert();
    }
  }
</script>

{#if showToast}
  <div
    bind:this={wrapperEl}
    class={wrapperClass || baseClass}
    style={wrapperClass ? '' : `left:${computedLeft}px;`}
    data-testid="toast-notification-wrapper"
  >
    <div in:slide data-testid="toast-outer-wrapper" class="mx-6 pb-6">
      {#if $$slots.default}
        <Toast
          {title}
          {semantic}
          on:close={onClose}
          data-testid="toast-notification"
        >
          <slot />
        </Toast>
      {:else}
        <Toast
          {title}
          {semantic}
          on:close={onClose}
          data-testid="toast-notification"
        />
      {/if}
    </div>
  </div>
{/if}
