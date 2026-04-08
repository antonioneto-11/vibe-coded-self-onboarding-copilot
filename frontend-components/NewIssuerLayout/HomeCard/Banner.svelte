<script lang="ts">
  import {Card} from 'Catalyst/components/Card';
  import {Button} from 'Catalyst/components/Button';
  import type {HomeCardResponse} from 'Types/UnifiedNav/homeCards';
  import {createEventDispatcher} from 'svelte';

  export let card: HomeCardResponse;

  const dispatchEvent = createEventDispatcher();

  const {
    title,
    content,
    link,
    openInNewTab,
    bannerUrl,
    linkLabel,
    secondaryLink,
    secondaryLinkLabel,
  } = card;

  const openLink = link => {
    dispatchEvent('action', {link, openInNewTab});
  };
</script>

<div data-testid="banner-base">
  <Card class="bg-[--palettes-info-25] outline-0 flex items-center gap-8">
    <div class="w-1/2">
      <div>
        <h2 class="title" data-testid="">{title}</h2>
        <p class="content">{content}</p>
      </div>
      <div class="mt-4">
        <div class="flex gap-4">
          <Button
            style="text"
            size="lg"
            label={secondaryLinkLabel}
            on:click={() => openLink(secondaryLink)}
            data-testid="secondary-link-label"
          />
          <Button
            style="filled"
            size="lg"
            label={linkLabel}
            on:click={() => openLink(link)}
            data-testid="link-label"
          />
        </div>
      </div>
    </div>
    <div class="w-1/2 flex justify-end">
      <img
        src={bannerUrl}
        alt="Banner"
        class="max-w-full max-h-[13.5rem] object-contain rounded-lg"
        data-testid="banner-image"
      />
    </div>
  </Card>
</div>

<style lang="scss">
  .title {
    color: #354764;
    font-weight: 600;
    line-height: 1.5rem;
  }

  .content {
    color: #60728e;
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.5rem;
  }
</style>
