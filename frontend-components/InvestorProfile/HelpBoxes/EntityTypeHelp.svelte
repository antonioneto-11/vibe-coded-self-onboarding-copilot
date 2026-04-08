<script lang="ts">
  import HelpBox from 'Components/Common/Form/HelpBox.svelte';
</script>

<HelpBox title="Need help choosing an entity?" id="entity-type">
  <p>
    Every DealMaker profile is a type of legal entity that can own securities,
    including companies and individuals.
  </p>
  <p>
    If this purchase is just for yourself, choose <b>Individual</b>. If
    you&rsquo;re sharing this purchase, choose <b>Joint</b>.
  </p>
  <p>
    If you&rsquo;re purchasing using an IRA, choose
    <b>Managed</b>. Please confirm with the company you&rsquo;re buying from
    that their deal supports IRAs.
  </p>
  <p>
    Choose <b>Corporation</b> if the securities will be owned by a company, limited
    partnership, syndicate, or unincorporated organization.
  </p>
  <p>
    Choose <b>Trust</b> if the securities will be owned by a trust fund or a legally
    set up trust.
  </p>
</HelpBox>

<style lang="postcss">
  p:last-child {
    margin-bottom: 0.25rem;
  }
</style>
