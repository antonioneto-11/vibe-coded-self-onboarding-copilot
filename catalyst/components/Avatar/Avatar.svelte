<script lang="ts">
  import {Avatar} from 'flowbite-svelte';
  import {cn} from 'Catalyst/cn';
  import {type AvatarProps, avatarTvProps} from '.';
  import RoundedAvatarPlaceholderIcon from './icons/RoundedAvatarPlaceholderIcon.svelte';
  import SquaredAvatarPlaceholderIcon from './icons/SquaredAvatarPlaceholderIcon.svelte';

  type $$Props = AvatarProps;

  export let alt: AvatarProps['alt'] = '';
  export let rounded: AvatarProps['rounded'] =
    avatarTvProps.defaultVariants.rounded;
  export let size: AvatarProps['size'] = avatarTvProps.defaultVariants.size;
  export let src: AvatarProps['src'] = '';

  const avatarTvSlots = avatarTvProps({rounded, size});

  const klass = $$restProps.class;
</script>

<div class={cn(avatarTvSlots.base(), klass)} data-testid="avatar-base">
  {#if src}
    <Avatar
      {alt}
      class={avatarTvSlots.base()}
      {src}
      data-testid="avatar-image"
    />
  {:else if rounded}
    <RoundedAvatarPlaceholderIcon />
  {:else}
    <SquaredAvatarPlaceholderIcon />
  {/if}
</div>
