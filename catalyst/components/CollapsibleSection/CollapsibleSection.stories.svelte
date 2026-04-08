<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {CollapsibleSection, CollapsibleSectionItem} from '.';

  export const meta = {
    title: 'Molecules/Collapsible Section',
    component: CollapsibleSection,
  };
</script>

<script lang="ts">
  let isOpen = false;
</script>

<Template>
  <CollapsibleSection bind:isOpen>
    <p slot="title">Your total benefits</p>

    <div class="flex flex-col gap-3">
      <div class="flex flex-col gap-3">
        <div class="flex flex-col gap-1">
          <div class="flex justify-between">
            <p class="text-[--palettes-neutral-700] font-medium">Shares</p>
            <div class="flex gap-2">
              <p class="text-[--palettes-neutral-400] font-normal line-through">
                1,000
              </p>
              <p class="text-[--palettes-brand-color-400] font-normal">1,150</p>
            </div>
          </div>
          {#if isOpen}
            <CollapsibleSectionItem>
              <div class="flex flex-col gap-1">
                <p class="text-[--palettes-neutral-500] font-normal">
                  1,000 issued now
                </p>
                <p class="text-[--palettes-neutral-500] font-normal">
                  +150 bonus shares when raise ends
                </p>
              </div>
            </CollapsibleSectionItem>
          {/if}
        </div>

        <div class="flex flex-col gap-1">
          <div class="flex justify-between">
            <p class="text-[--palettes-neutral-700] font-medium">Benefits</p>
            <div class="flex gap-2">
              <p class="text-[--palettes-brand-color-400] font-normal">
                {isOpen ? '15% Bonus' : '+4 perks'}
              </p>
            </div>
          </div>
          {#if isOpen}
            <CollapsibleSectionItem>
              <div class="flex flex-col gap-1">
                <p class="text-[--palettes-neutral-500] font-normal">
                  Early bird 5%
                </p>
                <p class="text-[--palettes-neutral-500] font-normal">
                  Silver tier 10%
                </p>
                <p class="text-[--palettes-neutral-500] font-normal">
                  Access to investor monthly emails
                </p>
                <p class="text-[--palettes-neutral-500] font-normal">
                  Investor hat (Merch)
                </p>
                <p class="text-[--palettes-neutral-500] font-normal">
                  Investor T-shirt (Merch)
                </p>
                <p class="text-[--palettes-neutral-500] font-normal">
                  Exclusive access to updates and behind the scene content.
                </p>
              </div>
            </CollapsibleSectionItem>
          {/if}
        </div>
      </div>
    </div>
  </CollapsibleSection>
</Template>

<Story name="Overview" />
