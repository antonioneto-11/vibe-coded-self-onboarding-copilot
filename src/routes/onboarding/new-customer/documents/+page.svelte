<script lang="ts">
  import AnnotationPanel from '../../AnnotationPanel.svelte';
  import {annotationsVisible} from '../../prototypeStore';
  import type {AnnotationEntry} from '../../prototypeStore';
  import {Badge, BadgeColor} from 'Catalyst/components/Badge';
  import {Button} from 'Catalyst/components/Button';
  import FileDropZone from 'Catalyst/components/FileDropZone/FileDropZone.svelte';

  const annotations: AnnotationEntry[] = [
    {solution: 'AI document intelligence pipeline (ingestion → pre-population → Form C draft)', rank: 3,     theme: 2, complexity: 'High'},
    {solution: 'Embedded document upload in portal',                                             rank: 1,     theme: 1, complexity: 'Medium', beta: true},
  ];
  const painPoint =
    'Documents uploaded multiple times across phases; AI extraction has no home in the current flow — issuers are never given the opportunity to provide company documents upfront.';

  type UploadState = 'idle' | 'uploading' | 'extracting' | 'done';

  type Zone = {
    id: string;
    label: string;
    required: boolean;
    hint: string;
    fields: string[];
    state: UploadState;
    filename: string;
    uploadProgress: number;
    visibleFields: number;
  };

  // PROTOTYPE ONLY — company document only; pitch deck and term sheet move to Phase 2 (offering setup)
  let zones: Zone[] = [
    {
      id: 'aoi',
      label: 'Articles of Incorporation',
      required: true,
      hint: 'Needed to verify your legal entity and confirm your incorporation details',
      fields: ['Entity name: Acme Corp', 'Incorporated: March 14, 2021', 'State: Delaware', 'Registered agent: Corporation Service Co.'],
      state: 'idle',
      filename: '',
      uploadProgress: 0,
      visibleFields: 0,
    },
  ];

  let aoiFile: File | null = null;

  $: if (aoiFile) simulateUpload('aoi', aoiFile.name);

  function simulateUpload(id: string, filename: string) {
    const idx = zones.findIndex((z) => z.id === id);
    if (idx < 0 || zones[idx].state !== 'idle') return;

    zones[idx] = {...zones[idx], state: 'uploading', filename, uploadProgress: 0};
    zones = [...zones];

    let progress = 0;
    const tick = setInterval(() => {
      progress += Math.random() * 18 + 7;
      if (progress >= 100) {
        progress = 100;
        clearInterval(tick);
        zones[idx] = {...zones[idx], uploadProgress: 100};
        zones = [...zones];

        setTimeout(() => {
          zones[idx] = {...zones[idx], state: 'extracting', visibleFields: 0};
          zones = [...zones];

          const total = zones[idx].fields.length;
          let revealed = 0;
          const fieldTick = setInterval(() => {
            revealed++;
            zones[idx] = {...zones[idx], visibleFields: revealed};
            zones = [...zones];
            if (revealed >= total) {
              clearInterval(fieldTick);
              setTimeout(() => {
                zones[idx] = {...zones[idx], state: 'done'};
                zones = [...zones];
              }, 500);
            }
          }, 550);
        }, 350);
      } else {
        zones[idx] = {...zones[idx], uploadProgress: Math.round(progress)};
        zones = [...zones];
      }
    }, 180);
  }

  $: allRequired = zones.filter((z) => z.required).every((z) => z.state === 'done');
</script>

<div class="flex h-full overflow-hidden">
  <div class="flex-1 overflow-auto">
    <div class="sticky top-0 z-10 border-b border-gray-200 bg-white px-8 py-4">
      <div class="flex items-center gap-3">
        <div>
          <h1 class="text-xl font-semibold text-gray-900">Upload company documents</h1>
          <p class="mt-0.5 text-xs text-gray-500">Acme Corp · Company setup · Step 4 of 4</p>
        </div>
        <div class="ml-auto flex items-center gap-1.5">
          {#each [1, 2, 3, 4] as step}
            <div class="h-1.5 w-8 rounded-full bg-indigo-600"></div>
          {/each}
        </div>
      </div>
    </div>

    <div class="mx-auto max-w-2xl px-8 py-8">
      <div class="mb-6 flex items-start gap-3 rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
        <span class="material-symbols-outlined mt-0.5 text-xl text-indigo-400">upload_file</span>
        <div>
          <p class="text-sm font-semibold text-indigo-900">Required to verify your company</p>
          <p class="mt-0.5 text-xs text-indigo-700">
            We'll extract your entity details and use this to build your company profile. Offering-specific documents (pitch deck, term sheet) are collected in the next phase.
          </p>
        </div>
      </div>

      <div class="space-y-4">
        {#each zones as zone (zone.id)}
          <div
            class="rounded-xl border transition-colors
              {zone.state === 'done'
                ? 'border-green-200 bg-green-50/20'
                : zone.state === 'extracting'
                  ? 'border-indigo-200 bg-indigo-50/20'
                  : 'border-gray-200 bg-white'}"
          >
            <div class="p-5">
              <div class="flex items-start gap-2">
                <div class="flex-1">
                  <div class="flex items-center gap-2">
                    <p class="text-sm font-semibold text-gray-900">{zone.label}</p>
                    <Badge semantic={BadgeColor.INFO} label="Required" />
                  </div>
                  <p class="mt-0.5 text-xs text-gray-500">{zone.hint}</p>
                </div>
                {#if zone.state === 'done'}
                  <span class="material-symbols-outlined text-xl text-green-500">check_circle</span>
                {/if}
              </div>

              <div class="mt-4">
                {#if zone.state === 'idle'}
                  <FileDropZone bind:file={aoiFile} accept=".pdf,.doc,.docx" hint="PDF, DOC up to 50 MB" />

                {:else if zone.state === 'uploading'}
                  <div class="rounded-lg border border-gray-100 bg-white p-4">
                    <div class="flex items-center gap-2.5">
                      <span class="material-symbols-outlined text-base text-gray-400">description</span>
                      <span class="flex-1 truncate text-xs font-medium text-gray-700">{zone.filename}</span>
                      <span class="text-xs tabular-nums text-gray-400">{zone.uploadProgress}%</span>
                    </div>
                    <div class="mt-2.5 h-1.5 overflow-hidden rounded-full bg-gray-100">
                      <div
                        class="h-full rounded-full bg-indigo-500 transition-all duration-150"
                        style="width: {zone.uploadProgress}%"
                      ></div>
                    </div>
                    <p class="mt-2 text-xs text-gray-400">Uploading…</p>
                  </div>

                {:else if zone.state === 'extracting'}
                  <div class="rounded-lg border border-indigo-100 bg-white p-4">
                    <div class="flex items-center justify-between gap-2">
                      <div class="flex items-center gap-2">
                        <span class="material-symbols-outlined text-base text-gray-400">description</span>
                        <span class="text-xs font-medium text-gray-700">{zone.filename}</span>
                      </div>
                      <div class="flex items-center gap-1 text-xs text-indigo-600">
                        <div class="h-3 w-3 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-500"></div>
                        Reviewing document…
                      </div>
                    </div>
                    <div class="mt-3 flex min-h-[28px] flex-wrap gap-1.5">
                      {#each zone.fields as field, i}
                        <span
                          class="rounded-full border px-2.5 py-0.5 text-[10px] font-medium transition-all duration-300
                            {i < zone.visibleFields
                              ? 'border-indigo-100 bg-indigo-50 text-indigo-700 opacity-100'
                              : 'border-transparent bg-transparent text-transparent opacity-0'}"
                        >{field}</span>
                      {/each}
                    </div>
                  </div>

                {:else if zone.state === 'done'}
                  <div class="rounded-lg border border-green-100 bg-white p-4">
                    <div class="flex items-center gap-2">
                      <span class="material-symbols-outlined text-base text-green-500">check_circle</span>
                      <span class="flex-1 text-xs font-medium text-gray-700">{zone.filename}</span>
                      <Badge semantic={BadgeColor.SUCCESS} label="Received" />
                    </div>
                  </div>
                {/if}
              </div>
            </div>
          </div>
        {/each}
      </div>

      <div class="mt-6 flex justify-between">
        <a href="/onboarding/new-customer/team-contacts">
          <Button semantic="neutral" label="← Back" />
        </a>
        <a href="/onboarding/new-customer/hub">
          <Button semantic={allRequired ? 'brand' : 'neutral'} label="Complete company setup →" />
        </a>
      </div>
    </div>
  </div>

  {#if $annotationsVisible}
    <AnnotationPanel
      screenNum={4}
      screenTitle="Intake: Document Uploads + Extraction"
      {annotations}
      {painPoint}
    />
  {/if}
</div>
