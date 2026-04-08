<script lang="ts">
  import type {InvestmentInProgress} from 'Store/engageStore';
  import {Card} from 'Catalyst/components/Card';
  import {Badge} from 'Catalyst/components/Badge';
  import {Tooltip} from 'Catalyst/components/Tooltip';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';

  export let investment: InvestmentInProgress;

  const {
    id,
    deal,
    securities,
    securityType,
    price,
    currencySymbol = '$',
    amount,
    status,
    createdAt,
  } = investment;

  const statusText = status?.text || '';
  const statusType = status?.type || 'info';
  const statusHelpText = status?.helpText || '';

  const badgeId = `investment-status-badge-${id}`;

  const createdDate = new Date(createdAt);
  const formattedDate = createdDate.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const formattedAmount = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);

  const formattedSecurities = new Intl.NumberFormat().format(
    Number(securities)
  );
</script>

<CatalystApp>
  <Card class="!bg-neutral-50" data-testid="investment-in-progress-row">
    <div
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center"
    >
      <div class="flex flex-col gap-0.5">
        <span class="font-semibold text-sm text-neutral-900">{deal.title}</span>
        <span class="text-sm text-neutral-500 flex items-center gap-1">
          {formattedSecurities} Shares &bull; {formattedDate}
        </span>
      </div>

      <div class="flex flex-col gap-0.5">
        <span class="font-semibold text-sm text-neutral-900">
          {currencySymbol}{formattedAmount}
        </span>
        <span class="text-sm text-neutral-500">
          {currencySymbol}{price}/share
        </span>
      </div>

      <div class="flex flex-col gap-0.5">
        <span class="font-semibold text-sm text-neutral-900">
          {formattedSecurities} Shares
        </span>
        <span class="text-sm text-neutral-500">{securityType}</span>
      </div>

      <div class="flex lg:justify-end">
        {#if statusText}
          <span id={badgeId}>
            <Badge
              label={statusText}
              semantic={statusType}
              size="sm"
              leadingIcon
              customLeadingIconGlyph="hourglass_top"
            />
          </span>
          {#if statusHelpText}
            <Tooltip triggeredBy="#{badgeId}" placement="bottom">
              {statusHelpText}
            </Tooltip>
          {/if}
        {/if}
      </div>
    </div>
  </Card>
</CatalystApp>
