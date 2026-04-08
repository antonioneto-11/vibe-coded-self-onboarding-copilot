<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {Card} from '.';

  export const meta = {
    title: 'Molecules/Card',
    component: Card,
  };
</script>

<script lang="ts">
  const handleClick = () => {
    alert('Card clicked!');
  };
</script>

<Template>
  <div class="space-y-6 p-6 bg-slate-100">
    <h3 class="text-lg font-semibold text-slate-700">Default Card</h3>
    <div class="layout-col w-full mb-2">
      <Card data-testid="card-test-id-component">Card Content</Card>
    </div>

    <h3 class="text-lg font-semibold text-slate-700">Elevation</h3>
    <div class="layout-col w-full mb-2">
      <Card elevation={1}>Card Content with Elevation</Card>
    </div>

    <h3 class="text-lg font-semibold text-slate-700">Full Width Content</h3>
    <div class="layout-col w-full mb-2">
      <Card fullWidthContent={true}>Card Content Full Width</Card>
    </div>

    <h3 class="text-lg font-semibold text-slate-700">
      Interactive (with onClick)
    </h3>
    <div class="layout-col w-full mb-2">
      <Card onClick={handleClick}>Click me! (hover for shadow effect)</Card>
    </div>

    <h3 class="text-lg font-semibold text-slate-700">
      Interactive (with href)
    </h3>
    <div class="layout-col w-full mb-2">
      <Card href="#link">Link card (hover for shadow effect)</Card>
    </div>

    <h3 class="text-lg font-semibold text-slate-700">Promo Brand</h3>
    <div class="layout-col w-full mb-2">
      <Card background="promoBrand" class="text-[--palettes-brand-color-0]">
        Promo card with brand gradient (no border)
      </Card>
    </div>
  </div>
</Template>

<Story name="Overview" />
