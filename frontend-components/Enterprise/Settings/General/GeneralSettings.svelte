<script lang="ts">
  import Layout from '../views/Layout.svelte';
  import Form from './Form.svelte';
  import {newStyleStore} from 'Store/newStyleStore';
</script>

{#if $newStyleStore}
  <Form />
{:else}
  <Layout heading="General" description="Update basic information.">
    <Form />
  </Layout>
{/if}
