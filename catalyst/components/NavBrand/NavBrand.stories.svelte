<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {NavBrand} from '.';

  export const meta = {
    title: 'Organisms/Navigation/Nav Brand',
    component: NavBrand,
  };
</script>

<Template>
  <NavBrand />
  <NavBrand collapse />
</Template>

<Story name="Overview" />
