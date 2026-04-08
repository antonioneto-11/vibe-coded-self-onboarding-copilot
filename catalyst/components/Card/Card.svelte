<script lang="ts">
  import {type CardProps, cardTvProps} from '.';
  import {cn} from 'Catalyst/cn';

  export let elevation: CardProps['elevation'] =
    cardTvProps.defaultVariants.elevation;

  export let background: CardProps['background'] =
    cardTvProps.defaultVariants.background;

  export let fullWidthContent: CardProps['fullWidthContent'] =
    cardTvProps.defaultVariants.fullWidthContent;

  export let onClick: CardProps['onClick'] = undefined;
  export let href: CardProps['href'] = undefined;

  $: elementTag = href ? 'a' : onClick ? 'button' : 'div';
  $: elementProps = {
    a: {
      href,
    },
    button: {
      type: 'button',
    },
    div: {
      role: 'complementary',
    },
  }[elementTag];

  $: interactive = !!onClick || !!href;

  $: cardTvSlots = cardTvProps({
    elevation,
    fullWidthContent,
    interactive,
    background,
  });

  $: klass = $$restProps.class;
</script>

<svelte:element
  this={elementTag}
  {...$$restProps}
  {...elementProps}
  class={cn(cardTvSlots.base(), klass)}
  data-testid={$$restProps['data-testid'] || 'card-base'}
  on:click={onClick}
  on:mouseenter
  on:mouseleave
>
  <slot />
</svelte:element>
