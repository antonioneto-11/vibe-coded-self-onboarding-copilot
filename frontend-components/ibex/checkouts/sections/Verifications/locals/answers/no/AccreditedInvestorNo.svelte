<script lang="ts">
  import {SectionNotice} from 'Catalyst/components/SectionNotice';
  import {deal} from 'Store/ibex/checkouts/investorCheckoutStore';
</script>

<SectionNotice class="!mb-4" semantic="error">
  Oops! Unfortunately, {$deal.title} deal is limited to accredited investors only.
</SectionNotice>
