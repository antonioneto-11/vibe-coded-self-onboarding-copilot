<script lang="ts">
  export let id = '';
  export let src = '';
</script>

<div {id} data-testid="image-preview-{id}">
  <h6 class="font-weight-bold mb-3">Current Image:</h6>
  <img
    {src}
    alt="current-image-{id}"
    data-testid="current-image-{id}"
    style="max-height: 300px"
    class="w-auto"
  />
</div>
