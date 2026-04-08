<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {NavTitleDefault} from '.';

  export const meta = {
    title: 'Organisms/Navigation/Nav Title Default',
    component: NavTitleDefault,
  };
</script>

<Template>
  <NavTitleDefault badge="Label" />
  <NavTitleDefault />
</Template>

<Story name="Overview" />
