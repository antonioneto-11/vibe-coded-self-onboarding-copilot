<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {FloatingFormActions} from '.';
  import {Button} from 'Catalyst/components/Button';

  export const meta = {
    title: 'Molecules/Floating Form Actions',
    component: FloatingFormActions,
  };
</script>

<Template>
  <div class="p-6 border border-gray">
    <div class="h-56 leading-9 border border-gray overflow-y-auto">
      <div class="text-lg m-2">Test content page</div>
      <div class="text-lg m-2">Test content page</div>
      <div class="text-lg m-2">Test content page</div>
      <div class="text-lg m-2">Test content page</div>
      <div class="text-lg m-2">Test content page</div>
      <div class="text-lg m-2">Test content page</div>
      <FloatingFormActions secondaryAction />
    </div>
  </div>
  <div class="font-medium m-10 text-sm leading-9">
    <FloatingFormActions
      secondaryAction
      primaryLabel="Primary"
      secondaryLabel="Secondary"
    />
  </div>
  <FloatingFormActions primaryLabel="Save" />
</Template>

<Story name="Overview" />

<Story name="Slot Based">
  <FloatingFormActions>
    <Button style="tonal" label="Draft" disabled />
    <Button style="tonal" label="Preview" />
    <Button style="outlined" label="Cancel" />
    <Button style="filled" label="Submit" />
  </FloatingFormActions>
</Story>
