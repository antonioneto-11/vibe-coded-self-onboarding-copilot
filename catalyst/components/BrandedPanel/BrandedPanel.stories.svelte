<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {BrandedPanel} from '.';
  import {Button} from 'Catalyst/components/Button';

  export const meta = {
    title: 'Molecules/BrandedPanel',
    component: BrandedPanel,
  };
</script>

<Template>
  <div class="w-full flex gap-4">
    <BrandedPanel>
      <p slot="header">Welcome back, Rhythem</p>
      <div class="flex flex-col gap-6 items-center">
        <Button label="Invest More" class="w-full" />
        <p
          class="text-sm font-medium text-center text-[--palettes-neutral-500]"
        >
          Your current investment in Azure is<br />$2,800 USD for 1,100 shares.
        </p>
      </div>
    </BrandedPanel>

    <BrandedPanel showPoweredByDealmaker={false}>
      <div class="flex flex-col gap-6 items-center">
        <p class="text-xl font-medium text-center">Welcome back, Rhythem</p>
        <Button label="Invest More" class="w-full" />
        <p
          class="text-sm font-medium text-center text-[--palettes-neutral-500]"
        >
          Your current investment in Azure is<br />
          $2,800 USD for 1,100 shares.
        </p>
      </div>
    </BrandedPanel>
  </div>
</Template>

<Story name="Overview" />
