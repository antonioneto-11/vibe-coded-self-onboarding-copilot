<script lang="ts">
  export let txt: string;
  export let visibleOn: Array<string>;
  const classes = visibleOn.map(
    (breakpoint: string): string => `d-${breakpoint}-inline`
  );
  const classesString = classes.join(' ');
</script>

<span class="d-none {classesString}">{txt}</span>

<style></style>
