<script lang="ts">
  import HelpBox from 'Components/Common/Form/HelpBox.svelte';
</script>

<HelpBox title="Not sure about joint holding types?" id="joint-type">
  <p>
    <b>Joint tenant</b> holdings include survivorship rights: the last surviving tenant
    will own any securities purchased.
  </p>
  <p>
    <b>Tenants-in-common</b> holdings let tenants agree on who owns how much of the
    securities purchased.
  </p>
  <p>
    Like joint tenancy, <b>Community property</b> holdings include survivorship rights-but
    are only for married couples.
  </p>
</HelpBox>

<style lang="postcss">
  p:last-child {
    margin-bottom: 0.25rem;
  }
</style>
