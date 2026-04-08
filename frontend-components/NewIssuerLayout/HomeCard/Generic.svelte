<script lang="ts">
  import {Card} from 'Catalyst/components/Card';
  import {Button} from 'Catalyst/components/Button';
  import type {HomeCardResponse} from 'Types/UnifiedNav/homeCards';
  import {createEventDispatcher} from 'svelte';

  export let card: HomeCardResponse;

  const dispatchEvent = createEventDispatcher();
  const {kickText, title, content, link, openInNewTab} = card;

  const openLink = () => {
    dispatchEvent('action', {link, openInNewTab});
  };
</script>

<Card class="bg-[--palettes-info-25] outline-0 flex items-center gap-8">
  <div>
    <h6
      class="text-[--palettes-brand-color-525] text-xs font-medium leading-[18px]"
    >
      {kickText}
    </h6>
    <h2
      class="text-[--palettes-slate-blue-700] text-base font-semibold leading-6 mt-2"
    >
      {title}
    </h2>
    <p class="text-[--palettes-slate-blue-525] text-sm font-normal leading-6">
      {content}
    </p>
  </div>
  <div class="ml-auto">
    <Button
      style="tonal"
      size="lg"
      leadingIcon="arrow_forward"
      label=""
      on:click={openLink}
    />
  </div>
</Card>
