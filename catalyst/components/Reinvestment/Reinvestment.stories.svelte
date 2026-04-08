<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {Reinvestment} from '.';

  export const meta = {
    title: 'Organisms/Reinvestment',
    component: Reinvestment,
  };
</script>

<Template>
  <div class="w-full flex gap-4">
    <Reinvestment
      logoUrl="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/1200px-Google_2015_logo.svg.png"
      showPoweredByDealmaker={true}
      companyName="Google"
      investorFirstName="Rhythem"
      currentInvestmentAmount={2800}
      currentInvestmentCurrency="USD"
      currentInvestmentCurrencySymbol="$"
      currentNumberOfShares={1100}
      singularSecurityType="Share"
      pluralSecurityType="Shares"
      onInvestMoreClick={() => {}}
    />

    <Reinvestment
      logoUrl="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/1200px-Google_2015_logo.svg.png"
      showPoweredByDealmaker={false}
      companyName="Google"
      investorFirstName="Rhythem"
      currentInvestmentAmount={3800.15}
      currentInvestmentCurrency="USD"
      currentInvestmentCurrencySymbol="$"
      currentNumberOfShares={1}
      singularSecurityType="Common Share"
      pluralSecurityType="Common Shares"
      onInvestMoreClick={() => {}}
    />
  </div>
</Template>

<Story name="Overview" />
