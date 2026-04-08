<script lang="ts">
  import {Icon} from 'Catalyst/components/Icon';
  import {Button} from 'Catalyst/components/Button';
</script>

<div
  class="flex flex-col items-center justify-center gap-4 h-[calc(100vh-15rem)]"
  data-testid="no-incentives-banner"
>
  <Icon
    class="text-[#29A197]"
    name="percent"
    size="48dp"
    density="compact"
    filled
  />

  <div class="flex flex-col items-center gap-y-1">
    <p
      class="text-gray-800 text-center font-inter text-2xl font-medium leading-8"
    >
      No incentives added
    </p>
    <p
      class="text-gray-600 text-center font-inter text-base font-normal leading-6"
    >
      Incentives are a great way to encourage investors to invest more as well
      as faster.
    </p>
  </div>

  <Button label="Add new incentive" size="lg" on:click />
</div>
