<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {Pagination} from '.';

  export const meta = {
    title: 'Molecules/Pagination',
    component: Pagination,
  };
</script>

<script lang="ts">
</script>

<Template>
  <Pagination pagesCount={10} currentPage={1} />
</Template>

<Story name="Overview" />
