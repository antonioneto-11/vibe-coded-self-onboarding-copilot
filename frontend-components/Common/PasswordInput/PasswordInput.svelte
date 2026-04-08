<script lang="ts">
  import {onDestroy, onMount} from 'svelte';
  import IconButton from 'Catalyst/components/IconButton/IconButton.svelte';
  import TextInput from 'Catalyst/components/TextInput/TextInput.svelte';

  export let value: string = '';
  export let id: string;
  export let name: string;
  export let label: string = 'Password';
  export let invalid: boolean = false;
  export let autocomplete: string = 'off';

  /** Optional callback when visibility toggle is clicked (e.g. to clear form alerts) */
  export let onVisibilityToggle: (() => void) | undefined = undefined;

  /** Optional suffix for data-testid attributes (e.g. 'password', 'confirm') */
  export let testIdSuffix: string = '';

  /** Optional data-testid for the visibility toggle button */
  export let visibilityButtonTestId: string = 'password-visibility-button';

  let revealPassword = false;
  let showCapsLockWarning = false;
  let lastKnownCapsLockState = false;

  $: if (revealPassword) showCapsLockWarning = false;

  const capsLockContainerTestId = testIdSuffix
    ? `caps-lock-warning-${testIdSuffix}-container`
    : 'caps-lock-warning-container';
  const capsLockWarningTestId = testIdSuffix
    ? `caps-lock-warning-${testIdSuffix}`
    : 'caps-lock-warning';

  const updateCapsLockState = (event: KeyboardEvent | MouseEvent): void => {
    lastKnownCapsLockState = event.getModifierState('CapsLock');
  };

  const handleMousedown = (event: Event): void => {
    const e = event instanceof CustomEvent ? event.detail : event;
    if (e && typeof (e as MouseEvent).getModifierState === 'function') {
      lastKnownCapsLockState = (e as MouseEvent).getModifierState('CapsLock');
    }
  };

  const handleCapsLock = (event: Event): void => {
    const e = event instanceof CustomEvent ? event.detail : event;
    if (!(e instanceof KeyboardEvent)) return;
    const target = e.target;
    if (
      target instanceof HTMLInputElement &&
      target.type === 'password' &&
      target.name === name
    ) {
      lastKnownCapsLockState = e.getModifierState('CapsLock');
      showCapsLockWarning = lastKnownCapsLockState;
    }
  };

  const handleFocus = (): void => {
    showCapsLockWarning = lastKnownCapsLockState && !revealPassword;
  };

  const handleVisibilityToggle = (): void => {
    revealPassword = !revealPassword;
    onVisibilityToggle?.();
  };

  onMount(() => {
    document.addEventListener('keydown', updateCapsLockState);
  });

  onDestroy(() => {
    document.removeEventListener('keydown', updateCapsLockState);
  });
</script>

<div class="flex flex-col">
  <TextInput
    bind:value
    {id}
    {name}
    type={!revealPassword ? 'password' : 'text'}
    {label}
    {invalid}
    {autocomplete}
    on:blur={() => (showCapsLockWarning = false)}
    on:focus={handleFocus}
    on:keydown={handleCapsLock}
    on:keyup={handleCapsLock}
    on:mousedown={handleMousedown}
  >
    <IconButton
      data-testid={visibilityButtonTestId}
      iconFilled={revealPassword}
      slot="suffix"
      icon={revealPassword ? 'visibility' : 'visibility_off'}
      class="mr-[0.375rem] w-[1.75rem] h-[1.75rem] focus-visible:shadow-none focus-visible:bg-[--icon-button-variants-style-standard-surface-hover]"
      on:click={handleVisibilityToggle}
    />
  </TextInput>
  {#if showCapsLockWarning && !revealPassword}
    <div
      class="min-h-[1.25rem] mt-1 flex items-center justify-end"
      data-testid={capsLockContainerTestId}
    >
      <span class="text-xs text-[#475467]" data-testid={capsLockWarningTestId}>
        Caps Lock is active.
      </span>
    </div>
  {/if}
</div>
