<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {BadgeInput} from '.';

  export const meta = {
    title: 'Molecules/BadgeInput',
    component: BadgeInput,
  };
</script>

<Template>
  <div dir="ltr" class="grid grid-cols-4 gap-3">
    <BadgeInput label="Tags" />
    <BadgeInput placeholder="Add a tag" label="Tags" />
    <BadgeInput
      values={['tag1', 'tag2']}
      placeholder="Add a tag"
      label="Tags"
    />
    <BadgeInput placeholder="Add a tag" />
    <BadgeInput label="Tags" invalid />
    <BadgeInput placeholder="Add a tag" label="Tags" invalid />
    <BadgeInput
      values={['tag1', 'tag2']}
      placeholder="Add a tag"
      label="Tags"
      invalid
    />
    <BadgeInput placeholder="Add a tag" invalid />
    <BadgeInput label="Tags" disabled />
    <BadgeInput placeholder="Add a tag" label="Tags" disabled />
    <BadgeInput
      values={['tag1', 'tag2']}
      placeholder="Add a tag"
      label="Tags"
      disabled
    />
    <BadgeInput placeholder="Add a tag" disabled />
  </div>
</Template>

<Story name="Overview" />
