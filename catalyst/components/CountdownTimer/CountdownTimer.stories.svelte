<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {CountdownTimer} from '.';

  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 2);
  futureDate.setHours(1, 45, 30, 0);
  const endAt = futureDate.toISOString();

  export const meta = {
    title: 'Molecules/Countdown Timer',
    component: CountdownTimer,
  };
</script>

<Template>
  <div class="space-y-8 p-6">
    <div>
      <p class="mb-2 text-sm text-[--palettes-neutral-500]">
        Default (light bg)
      </p>
      <div class="rounded-lg bg-[--palettes-neutral-0] p-4">
        <CountdownTimer {endAt} variant="default" />
      </div>
    </div>
    <div>
      <p class="mb-2 text-sm text-[--palettes-neutral-500]">
        Inverted (dark bg)
      </p>
      <div
        class="rounded-lg p-4"
        style="background: linear-gradient(92deg, #005246 0.22%, #008678 49.04%, #00736D 99.78%);"
      >
        <CountdownTimer {endAt} variant="inverted" />
      </div>
    </div>
    <div>
      <p class="mb-2 text-sm text-[--palettes-neutral-500]">Brand</p>
      <div class="rounded-lg p-4">
        <CountdownTimer {endAt} variant="brand" />
      </div>
    </div>
  </div>
</Template>

<Story name="Overview" />
