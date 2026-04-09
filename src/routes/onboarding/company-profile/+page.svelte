<script lang="ts">
  import AnnotationPanel from '../AnnotationPanel.svelte';
  import {annotationsVisible} from '../prototypeStore';
  import type {AnnotationEntry} from '../prototypeStore';
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';

  const annotations: AnnotationEntry[] = [
    {solution: 'Company profile as canonical record', rank: 6,  theme: 3, complexity: 'High'},
    {solution: 'Document versioning',                 rank: 24, theme: 3, complexity: 'Low'},
    {solution: 'Deal inheritance',                    rank: 6,  theme: 3, complexity: 'High'},
  ];
  const painPoint =
    'No persistent company entity in DealMaker today — each deal is a standalone record; company information re-entered from scratch on every new offering; repeat issuers answer the same questions repeatedly.';

  // PROTOTYPE ONLY
  let editingSection: string | null = null;
  let showVersions: string | null = null;

  const team = [
    {name: 'Jordan Lee',     role: 'CEO / President',    email: 'jordan@acmecorp.io'},
    {name: 'Maya Patel',     role: 'CFO',                email: 'maya@acmecorp.io'},
    {name: 'Carlos Ruiz',    role: 'Board Director',     email: 'carlos@acmecorp.io'},
  ];

  const counsel = [
    {name: 'Greenfield Legal LLP', type: 'Securities counsel', contact: 'Amanda Greenfield'},
    {name: 'Baker & Moore CPA',    type: 'Auditor / accountant', contact: 'David Moore'},
  ];

  const bankDetails = {
    bank: 'Silicon Valley Bank',
    escrowAgent: 'Prime Trust',
    accountStatus: 'Verified',
  };

  type DocVersion = {label: string; date: string; current?: boolean};
  type Doc = {id: string; name: string; type: string; versions: DocVersion[]};

  const documents: Doc[] = [
    {
      id: 'aoi',
      name: 'Articles of Incorporation',
      type: 'Corporate',
      versions: [
        {label: 'v3', date: 'March 2026',   current: true},
        {label: 'v2', date: 'January 2025'},
        {label: 'v1', date: 'March 2021'},
      ],
    },
    {
      id: 'br',
      name: 'Board Resolutions',
      type: 'Corporate',
      versions: [
        {label: 'v2', date: 'February 2026', current: true},
        {label: 'v1', date: 'June 2023'},
      ],
    },
    {
      id: 'sh',
      name: 'Shareholder Register',
      type: 'Corporate',
      versions: [
        {label: 'v4', date: 'April 2026', current: true},
        {label: 'v3', date: 'December 2025'},
        {label: 'v2', date: 'January 2024'},
        {label: 'v1', date: 'March 2021'},
      ],
    },
  ];

  const deals = [
    {
      id: 'deal-1',
      name: 'Acme Corp — Series A Reg CF 2024',
      type: 'Reg CF',
      status: 'Closed',
      raised: '$890,000',
      date: 'Closed August 2024',
      inherits: false,
    },
    {
      id: 'deal-2',
      name: 'Acme Corp — Series B Reg CF 2026',
      type: 'Reg CF',
      status: 'In progress',
      raised: '$0 raised · $1.2M target',
      date: 'Launching June 2026',
      inherits: true,
    },
  ];
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto">
    <!-- Header -->
    <div class="sticky top-0 z-10 border-b border-gray-200 bg-white px-8 py-4">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-xl font-semibold text-gray-900">Acme Corp</h1>
          <p class="mt-0.5 text-xs text-gray-500">
            Company profile — the canonical source of truth for all your deals
          </p>
        </div>
        <Badge semantic={BadgeColor.SUCCESS} label="Profile complete" />
      </div>
    </div>

    <div class="p-8 space-y-8 max-w-3xl mx-auto">

      <!-- Team members -->
      <section>
        <div class="flex items-center justify-between mb-3">
          <h2 class="text-sm font-semibold uppercase tracking-wider text-gray-400">Team Members</h2>
          <Button semantic="neutral" label="Edit" on:click={() => (editingSection = 'team')} />
        </div>
        <div class="rounded-xl border border-gray-100 bg-white divide-y divide-gray-50">
          {#each team as member}
            <div class="flex items-center gap-4 px-4 py-3">
              <div
                class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-700"
              >
                {member.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <div>
                <p class="text-sm font-medium text-gray-800">{member.name}</p>
                <p class="text-xs text-gray-400">{member.role}</p>
              </div>
              <span class="ml-auto text-xs text-gray-400">{member.email}</span>
            </div>
          {/each}
        </div>
      </section>

      <!-- Legal counsel & auditor -->
      <section>
        <div class="flex items-center justify-between mb-3">
          <h2 class="text-sm font-semibold uppercase tracking-wider text-gray-400">Legal Counsel & Auditor</h2>
          <Button semantic="neutral" label="Edit" />
        </div>
        <div class="rounded-xl border border-gray-100 bg-white divide-y divide-gray-50">
          {#each counsel as c}
            <div class="flex items-center gap-4 px-4 py-3">
              <span class="material-symbols-outlined text-xl text-gray-300">gavel</span>
              <div>
                <p class="text-sm font-medium text-gray-800">{c.name}</p>
                <p class="text-xs text-gray-400">{c.type} · {c.contact}</p>
              </div>
            </div>
          {/each}
        </div>
      </section>

      <!-- Bank & escrow -->
      <section>
        <div class="flex items-center justify-between mb-3">
          <h2 class="text-sm font-semibold uppercase tracking-wider text-gray-400">Bank & Escrow Details</h2>
          <Button semantic="neutral" label="Edit" />
        </div>
        <div class="rounded-xl border border-gray-100 bg-white px-4 py-3 flex gap-6">
          <div>
            <p class="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Bank</p>
            <p class="mt-0.5 text-sm font-medium text-gray-800">{bankDetails.bank}</p>
          </div>
          <div>
            <p class="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Escrow agent</p>
            <p class="mt-0.5 text-sm font-medium text-gray-800">{bankDetails.escrowAgent}</p>
          </div>
          <div>
            <p class="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Status</p>
            <Badge semantic={BadgeColor.SUCCESS} label={bankDetails.accountStatus} />
          </div>
        </div>
      </section>

      <!-- Corporate documents with version history -->
      <section>
        <div class="flex items-center justify-between mb-3">
          <h2 class="text-sm font-semibold uppercase tracking-wider text-gray-400">Corporate Documents</h2>
          <Button semantic="neutral" label="Upload new" />
        </div>
        <div class="space-y-2">
          {#each documents as doc}
            <div class="rounded-xl border border-gray-100 bg-white">
              <button
                class="flex w-full items-center gap-3 px-4 py-3 text-left"
                on:click={() => (showVersions = showVersions === doc.id ? null : doc.id)}
              >
                <span class="material-symbols-outlined text-xl text-gray-400">description</span>
                <div class="flex-1">
                  <p class="text-sm font-medium text-gray-800">{doc.name}</p>
                  <p class="text-xs text-gray-400">
                    {doc.versions[0].label}, updated {doc.versions[0].date} · {doc.versions.length} versions
                  </p>
                </div>
                <span
                  class="material-symbols-outlined text-base text-gray-400 transition-transform {showVersions ===
                  doc.id
                    ? 'rotate-180'
                    : ''}"
                >
                  expand_more
                </span>
              </button>

              {#if showVersions === doc.id}
                <div class="border-t border-gray-50 px-4 pb-3">
                  <p class="mb-2 mt-2 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                    Version history
                  </p>
                  <div class="space-y-1">
                    {#each doc.versions as v}
                      <div class="flex items-center gap-3 rounded-md px-2 py-1.5 hover:bg-gray-50">
                        <span class="text-xs font-medium text-gray-600">{v.label}</span>
                        <span class="text-xs text-gray-400">{v.date}</span>
                        {#if v.current}
                          <Badge semantic={BadgeColor.SUCCESS} label="Current" />
                        {/if}
                        <button class="ml-auto text-xs text-indigo-500 hover:underline"
                          >View</button
                        >
                      </div>
                    {/each}
                  </div>
                </div>
              {/if}
            </div>
          {/each}
        </div>
      </section>

      <!-- Linked deals -->
      <section>
        <div class="flex items-center justify-between mb-3">
          <h2 class="text-sm font-semibold uppercase tracking-wider text-gray-400">Linked Deals</h2>
        </div>
        <div class="space-y-3">
          {#each deals as deal}
            <div
              class="rounded-xl border {deal.inherits
                ? 'border-indigo-200 bg-indigo-50/30'
                : 'border-gray-100 bg-white'} p-4"
            >
              {#if deal.inherits}
                <div
                  class="mb-3 flex items-center gap-1.5 text-xs font-medium text-indigo-600"
                >
                  <span class="material-symbols-outlined text-sm">link</span>
                  This deal inherits from your company profile
                  <button class="ml-auto text-indigo-400 hover:underline">View profile ↗</button>
                </div>
              {/if}
              <div class="flex items-center gap-3">
                <div class="flex-1">
                  <p class="text-sm font-semibold text-gray-900">{deal.name}</p>
                  <p class="text-xs text-gray-400">{deal.type} · {deal.date}</p>
                </div>
                <div class="text-right">
                  <Badge
                    semantic={deal.status === 'Closed' ? BadgeColor.NEUTRAL : BadgeColor.INFO}
                    label={deal.status}
                  />
                  <p class="mt-1 text-xs text-gray-500">{deal.raised}</p>
                </div>
              </div>
            </div>
          {/each}
        </div>
      </section>
    </div>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={8}
      screenTitle="Company Profile (Canonical Record)"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
