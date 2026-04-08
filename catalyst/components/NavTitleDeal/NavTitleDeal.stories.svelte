<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {NavTitleDeal} from '.';

  export const meta = {
    title: 'Organisms/Navigation/Nav Title Deal',
    component: NavTitleDeal,
  };
</script>

<Template>
  <NavTitleDeal />
  <NavTitleDeal isTrigger />
  <NavTitleDeal
    onClick={() => {
      alert();
    }}
  />
</Template>

<Story name="Overview" />
