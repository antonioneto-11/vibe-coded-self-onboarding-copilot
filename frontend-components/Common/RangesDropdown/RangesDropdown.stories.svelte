<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {RangesDropdown} from '.';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Button} from 'Catalyst/components/Button';
  import {
    datesRanges,
    defaultRange,
  } from 'Utility/campaignPerformanceTracker/index';

  export const meta = {
    title: 'Components/Common/RangesDropdown',
    component: RangesDropdown,
  };
</script>

<script lang="ts">
  import type {ButtonProps} from 'Catalyst/components/Button';

  let buttonLabel1: string = defaultRange.label;
  let buttonLabel2: string = defaultRange.label;
  let menu1Open: boolean = false;
  let menu2Open: boolean = false;
  let icon1: ButtonProps['trailingIcon'] = 'expand_more';
  let icon2: ButtonProps['trailingIcon'] = 'expand_more';

  $: icon1 = menu1Open ? 'expand_less' : 'expand_more';
  $: icon2 = menu2Open ? 'expand_less' : 'expand_more';
</script>

<CatalystApp>
  <Template>
    <div class="flex justify-between min-h-[400px]">
      <RangesDropdown
        {datesRanges}
        {defaultRange}
        bind:menuOpen={menu1Open}
        bind:buttonLabel={buttonLabel1}
        placement="bottom-start"
      >
        <div slot="trigger" class="h-8" data-testid="dates-range-button">
          <Button
            size="xs"
            style="text"
            trailingIcon={icon1}
            label={buttonLabel1}
          />
        </div>
      </RangesDropdown>

      <RangesDropdown
        {datesRanges}
        {defaultRange}
        bind:menuOpen={menu2Open}
        bind:buttonLabel={buttonLabel2}
        placement="bottom-end"
      >
        <div slot="trigger" class="h-8" data-testid="dates-range-button">
          <Button
            size="xs"
            style="text"
            trailingIcon={icon2}
            label={buttonLabel2}
          />
        </div>
      </RangesDropdown>
    </div>
  </Template>
</CatalystApp>

<Story name="Default" />
