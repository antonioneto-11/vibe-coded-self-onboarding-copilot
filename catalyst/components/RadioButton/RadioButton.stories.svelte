<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {RadioButton} from '.';

  export const meta = {
    title: 'Molecules/RadioButton',
    component: RadioButton,
  };
</script>

<script>
  let group1 = 'option2';
  let group2 = 'option6';
  let group3 = 'option4';
  let group4 = 'option8';
</script>

<Template>
  <div class="flex-row space-y-3">
    <div class="flex-row space-y-1">
      <p class="font-bold">Basic Group</p>
      <RadioButton
        value="option1"
        name="group1"
        bind:group={group1}
        label="Option 1"
      />
      <RadioButton
        value="option2"
        name="group1"
        bind:group={group1}
        label="Option 2 (Checked)"
      />
      <RadioButton
        value="option3"
        name="group1"
        disabled
        label="Option 3 (Disabled)"
      />
    </div>

    <div class="flex-row space-y-1">
      <p class="font-bold">Disabled Group (with checked)</p>
      <RadioButton
        value="option4"
        name="group3"
        bind:group={group3}
        disabled
        label="Option 4 (Checked & Disabled)"
      />
      <RadioButton
        value="option5"
        name="group3"
        disabled
        label="Option 5 (Disabled)"
      />
    </div>

    <div class="flex-row space-y-1">
      <p class="font-bold">Invalid Group</p>
      <RadioButton
        value="option6"
        name="group2"
        bind:group={group2}
        invalid
        label="Option 6 (Checked & Invalid)"
      />
      <RadioButton
        value="option7"
        name="group2"
        bind:group={group2}
        invalid
        label="Option 7 (Invalid)"
      />
    </div>

    <div class="flex-row space-y-1">
      <p class="font-bold">Invalid & Disabled Group</p>
      <RadioButton
        value="option8"
        name="group4"
        bind:group={group4}
        invalid
        disabled
        label="Option 8 (Invalid & Checked & Disabled)"
      />
      <RadioButton
        value="option9"
        name="group4"
        invalid
        disabled
        label="Option 9 (Invalid & Disabled)"
      />
    </div>
  </div>
</Template>

<Story name="Overview" />
