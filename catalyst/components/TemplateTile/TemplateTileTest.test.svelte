<script lang="ts">
  import TemplateTile from './TemplateTile.svelte';
</script>

<TemplateTile
  id="test-template"
  title="Some other template"
  on:primaryClick={() => {}}
  on:secondaryClick={() => {}}
>
  <div data-testid="template-tile-slot-content" />
</TemplateTile>
