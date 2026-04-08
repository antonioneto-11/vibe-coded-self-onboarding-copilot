<script lang="ts">
  import Badge from 'Components/Common/Badge/Badge.svelte';

  export let text: string;
  export let color: string;
</script>

<Badge {text} type={color} displayIcon="true" inline>
  <div slot="icon">&#8226;</div>
</Badge>
