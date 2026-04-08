<script lang="ts">
  import {formatCurrency} from 'Utility/investmentSummary';
  import {Card} from 'Catalyst/components/Card';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';

  export let stats: {
    totalClicks: number;
    totalConversions: number;
    totalRevenue: number;
    conversionRate: number;
  };
</script>

<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
  <Card
    class="text-center p-6 hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
  >
    <Icon name="ads_click" size="40dp" class="text-blue-700" />
    <div class="text-3xl font-bold text-gray-900 mb-1">
      {stats.totalClicks}
    </div>
    <div class="text-sm text-gray-500 uppercase tracking-wide">
      Total Starts
    </div>
  </Card>

  <Card
    class="text-center p-6 hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
  >
    <Icon name="productivity" size="40dp" class="text-sky-700" />
    <div class="text-3xl font-bold text-gray-900 mb-1">
      {stats.totalConversions}
    </div>
    <div class="text-sm text-gray-500 uppercase tracking-wide">
      Total Completed
    </div>
  </Card>

  <Card
    class="text-center p-6 hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
  >
    <Icon name="payments" size="40dp" class="text-green-700" />
    <div class="text-3xl font-bold text-gray-900 mb-1">
      {formatCurrency(stats.totalRevenue)}
    </div>
    <div class="text-sm text-gray-500 uppercase tracking-wide">
      Total Referred
    </div>
  </Card>

  <Card
    class="text-center p-6 hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
  >
    <Icon name="trending_up" size="40dp" class="text-indigo-700" />
    <div class="text-3xl font-bold text-gray-900 mb-1">
      {stats.conversionRate}%
    </div>
    <div class="text-sm text-gray-500 uppercase tracking-wide">
      Conversion Rate
    </div>
  </Card>
</div>
