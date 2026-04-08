<script lang="ts">
  export let title: string;
  export let iconClass: string;
</script>

<div class="card mb-5 h-100">
  <div class="card-body">
    <h4 class="card-title">
      <i class={iconClass} />
      {title}
    </h4>
    <hr />
    <slot />
  </div>
</div>
