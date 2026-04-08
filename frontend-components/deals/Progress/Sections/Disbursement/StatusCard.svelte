<script lang="ts">
  import {Card} from 'Catalyst/components/Card';

  export let title: string;
  export let amount: string = '';
</script>

<div class="w-full h-full" data-testid={$$restProps['data-testid']}>
  <Card fullWidthContent={true} class="px-4 py-3 w-full h-full">
    <div class="w-full flex flex-col gap-2">
      <h3 class="text-sm font-semibold text-[var(--palettes-slate-blue-700)]">
        {title}
      </h3>
      <div
        class="text-gray-700 text-lg font-medium w-full flex justify-between items-start"
      >
        <div class="flex flex-1 flex-col justify-center items-start">
          {amount}
          <div class="flex items-center">
            <slot name="lastDisbursement" />
          </div>
        </div>
        <div class="flex items-center ml-4">
          <slot name="actionButton" />
        </div>
      </div>
    </div>
  </Card>
</div>
