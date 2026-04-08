<script lang="ts">
  import {Badge} from 'Catalyst/components/Badge';
  import {
    investorRoleBadgeSemantics,
    type InvestorRole,
  } from 'Store/engage/dividendsSetupStore';

  export let name: string;
  export let investorRole: InvestorRole;

  const badgeSemantic = investorRoleBadgeSemantics[investorRole];
</script>

<button
  class="bg-white border border-gray-200 rounded-xl px-4 py-3 cursor-pointer hover:bg-gray-50 hover:border-gray-300 transition-colors text-left"
  on:click
>
  <div class="flex flex-col items-start gap-1">
    <span class="text-sm font-semibold text-gray-900 whitespace-nowrap"
      >{name}</span
    >
    <Badge semantic={badgeSemantic} size="sm" label={investorRole} />
  </div>
</button>
