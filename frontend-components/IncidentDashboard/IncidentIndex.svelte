<script lang="ts">
  import {onMount} from 'svelte';
  import {getLocalTimeZone, today} from '@internationalized/date';
  import {Card} from 'Catalyst/components/Card';
  import {Badge} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';
  import {Icon} from 'Catalyst/components/Icon';
  import {FilterBadge} from 'Catalyst/components/FilterBadge';
  import RangesDropdown from 'Components/Common/RangesDropdown/RangesDropdown.svelte';
  import LoadingSpinner from 'Components/ui/LoadingSpinner.svelte';
  import {listIncidents} from 'Utility/IncidentDashboard/api';
  import {formatDuration} from 'Utility/IncidentDashboard/formatDuration';
  import type {Incident} from 'Utility/IncidentDashboard/types';
  import type {BadgeProps} from 'Catalyst/components/Badge';
  import type {DateRange} from 'Utility/dateRangePicker';
  import IncidentLayout from './IncidentLayout.svelte';
  import CreateIncidentModal from './CreateIncidentModal.svelte';

  let incidents: Incident[] = [];
  let loading = true;
  let createModalOpen = false;

  const localTZ = getLocalTimeZone();
  const currentDate = today(localTZ);

  const incidentDatesRanges: Map<string, DateRange> = new Map([
    ['allTime', {label: 'All time', startDate: '', endDate: ''}],
    [
      'last7Days',
      {
        label: 'Last 7 days',
        startDate: currentDate.subtract({days: 7}).toString(),
        endDate: currentDate.toString(),
      },
    ],
    [
      'last30Days',
      {
        label: 'Last 30 days',
        startDate: currentDate.subtract({days: 30}).toString(),
        endDate: currentDate.toString(),
      },
    ],
    [
      'last90Days',
      {
        label: 'Last 90 days',
        startDate: currentDate.subtract({days: 90}).toString(),
        endDate: currentDate.toString(),
      },
    ],
    ['custom', {label: 'Custom', startDate: '', endDate: ''}],
  ]);
  const defaultDateRange: DateRange = incidentDatesRanges.get(
    'allTime'
  ) as DateRange;

  let selectedStatus: string = 'active';
  let startDate: string = '';
  let endDate: string = '';
  let startDateMenuOpen: boolean = false;
  let startDateButtonLabel: string = defaultDateRange.label;

  function fetchIncidents(): void {
    loading = true;
    listIncidents({
      status: selectedStatus,
      start_date: startDate || undefined,
      end_date: endDate || undefined,
    }).then(data => {
      incidents = data;
      loading = false;
    });
  }

  function handleStatusAddOption(e: CustomEvent): void {
    selectedStatus = e.detail.value;
    fetchIncidents();
  }

  function handleStartDateSelected(e: CustomEvent): void {
    startDate = e.detail.startDate;
    endDate = e.detail.endDate;
    fetchIncidents();
  }

  onMount(() => {
    fetchIncidents();
  });

  $: pageTitle =
    selectedStatus === 'closed'
      ? 'Closed Incidents'
      : selectedStatus === 'all'
        ? 'All Incidents'
        : 'Active Incidents';

  $: badgeSemantic = (
    selectedStatus === 'active' ? 'error' : 'neutral'
  ) as NonNullable<BadgeProps['semantic']>;

  $: emptyMessage =
    selectedStatus === 'closed'
      ? 'No closed incidents.'
      : selectedStatus === 'all'
        ? 'No incidents found.'
        : 'No active incidents. All systems operational.';

  const SEVERITY_SEMANTIC: Record<
    string,
    NonNullable<BadgeProps['semantic']>
  > = {
    p1: 'error',
    p2: 'warning',
    p3: 'neutral',
    p4: 'neutral',
  };

  function incidentUrl(uuid: string): string {
    return `/engines/incident_dashboard/${uuid}`;
  }
</script>

<IncidentLayout>
  <div class="index-content">
    <div class="index-header">
      <h2 class="index-title">{pageTitle}</h2>
      {#if !loading && incidents.length > 0}
        <Badge
          label={String(incidents.length)}
          semantic={badgeSemantic}
          leadingIcon={true}
        />
      {/if}
      <div class="index-header-actions">
        <Button
          label="New Incident"
          style="outlined"
          semantic="error"
          size="32dp"
          leadingIcon="add"
          on:click={() => (createModalOpen = true)}
        />
      </div>
    </div>

    <div class="filter-row">
      <FilterBadge
        filter={{value: 'status', label: 'Status'}}
        filterAvailableValues={[
          {key: 'active', label: 'Active'},
          {key: 'closed', label: 'Closed'},
          {key: 'all', label: 'All'},
        ]}
        multiple={false}
        trailingIcon={false}
        checkedValues={[selectedStatus]}
        on:addOption={handleStatusAddOption}
      />
      <RangesDropdown
        datesRanges={incidentDatesRanges}
        defaultRange={defaultDateRange}
        bind:menuOpen={startDateMenuOpen}
        bind:buttonLabel={startDateButtonLabel}
        placement="bottom-start"
        on:rangeSelected={handleStartDateSelected}
      >
        <div slot="trigger">
          <button>
            <Badge
              label="Start: {startDateButtonLabel}"
              leadingIcon
              size="sm"
              customLeadingIconGlyph="filter_list"
              semantic="brand"
            />
          </button>
        </div>
      </RangesDropdown>
    </div>

    <CreateIncidentModal bind:open={createModalOpen} />

    {#if loading}
      <LoadingSpinner />
    {:else}
      <div class="incidents-list">
        {#each incidents as incident (incident.uuid)}
          <Card>
            <div class="incident-row">
              <div class="incident-meta">
                <div class="incident-title-row">
                  <a class="incident-title" href={incidentUrl(incident.uuid)}
                    >{incident.title}</a
                  >
                  <Badge
                    label={incident.severity?.toUpperCase() ?? '--'}
                    semantic={SEVERITY_SEMANTIC[incident.severity ?? ''] ??
                      'neutral'}
                  />
                </div>
                <div class="incident-details">
                  <span class="detail-item">
                    <Icon name="person" />
                    {incident.commander?.full_name ?? 'No commander'}
                  </span>
                  <span class="detail-item">
                    <Icon name="timer" />
                    {formatDuration(incident.created_at)}
                  </span>
                  {#if incident.users_impacted !== null}
                    <span class="detail-item">
                      <Icon name="group" />
                      {incident.users_impacted.toLocaleString()} impacted
                    </span>
                  {/if}
                  {#if incident.responders.length > 0}
                    <span class="detail-item">
                      <Icon name="engineering" />
                      {incident.responders.map(r => r.full_name).join(', ')}
                    </span>
                  {/if}
                </div>
                {#if incident.summary}
                  <p class="incident-summary">{incident.summary}</p>
                {/if}
              </div>
              <div class="incident-actions">
                <Button
                  label="View"
                  style="filled"
                  semantic="brand"
                  size="32dp"
                  leadingIcon="open_in_new"
                  href={incidentUrl(incident.uuid)}
                />
              </div>
            </div>
          </Card>
        {/each}

        {#if incidents.length === 0}
          <div class="empty-state">
            <Icon name="check_circle" />
            <span>{emptyMessage}</span>
          </div>
        {/if}
      </div>
    {/if}
  </div>
</IncidentLayout>

<style lang="scss">
  .index-content {
    display: flex;
    flex-direction: column;
    width: 100%;
    padding: 1rem;
    gap: 1rem;
  }

  .index-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .index-header-actions {
    margin-left: auto;
  }

  .index-title {
    font-size: 1.125rem;
    font-weight: 700;
    color: var(--color-text-primary, #101828);
    margin: 0;
  }

  .filter-row {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 0.5rem;
    flex-wrap: wrap;
  }

  .incidents-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .incident-row {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
  }

  .incident-meta {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .incident-title-row {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex-wrap: wrap;
  }

  .incident-title {
    font-size: 0.9375rem;
    font-weight: 600;
    color: var(--color-text-primary, #101828);
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }

  .incident-details {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
  }

  .detail-item {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    font-size: 0.8125rem;
    color: var(--color-text-secondary, #667085);
  }

  .incident-summary {
    font-size: 0.8125rem;
    color: var(--color-text-tertiary, #98a2b3);
    margin: 0;
    line-height: 1.4;
  }

  .incident-actions {
    flex-shrink: 0;
    display: flex;
    align-items: center;
  }

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    padding: 3rem 1rem;
    color: var(--color-text-tertiary, #98a2b3);
    font-size: 0.9375rem;
  }
</style>
