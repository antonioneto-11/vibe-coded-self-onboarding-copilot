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
    {solution: 'Brand asset intake routing + format guidance',                                   rank: 'N/A', theme: 2, complexity: 'Low'},
  ];
  const painPoint =
    'Documents uploaded multiple times across phases (intake, DD, Form C) for the same content; AI extraction has no home in the current flow — issuers are never given the opportunity to provide documents upfront.';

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

  // PROTOTYPE ONLY — all zones start idle so the full flow is demonstrable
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
    {
      id: 'pitch',
      label: 'Prior pitch deck',
      required: false,
      hint: 'Helps our team understand your company story, investor audience, and raise goals',
      fields: ['Community: 4,200 LinkedIn · 8,100 Instagram', 'Roadmap Q3 2026: Series A', 'Founded 2021 · 12 FTEs'],
      state: 'idle',
      filename: '',
      uploadProgress: 0,
      visibleFields: 0,
    },
    {
      id: 'termsheet',
      label: 'Draft term sheet or subscription agreement',
      required: false,
      hint: 'Helps us understand your offering structure before the intake review',
      fields: ['Security type: Convertible Note', 'Minimum investment: $500'],
      state: 'idle',
      filename: '',
      uploadProgress: 0,
      visibleFields: 0,
    },
  ];

  // Per-zone file bindings for FileDropZone
  let aoiFile:       File | null = null;
  let pitchFile:     File | null = null;
  let termsheetFile: File | null = null;

  // Trigger simulation when a file is selected
  $: if (aoiFile)       simulateUpload('aoi',       aoiFile.name);
  $: if (pitchFile)     simulateUpload('pitch',     pitchFile.name);
  $: if (termsheetFile) simulateUpload('termsheet', termsheetFile.name);

  function simulateUpload(id: string, filename: string) {
    const idx = zones.findIndex((z) => z.id === id);
    if (idx < 0 || zones[idx].state !== 'idle') return;

    // Start upload
    zones[idx] = {...zones[idx], state: 'uploading', filename: filename, uploadProgress: 0};
    zones = [...zones];

    // Animate upload progress bar
    let progress = 0;
    const tick = setInterval(() => {
      progress += Math.random() * 18 + 7;
      if (progress >= 100) {
        progress = 100;
        clearInterval(tick);
        zones[idx] = {...zones[idx], uploadProgress: 100};
        zones = [...zones];

        // Transition to extraction
        setTimeout(() => {
          zones[idx] = {...zones[idx], state: 'extracting', visibleFields: 0};
          zones = [...zones];

          // Reveal fields one by one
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
          <h1 class="text-xl font-semibold text-gray-900">Upload your documents</h1>
          <p class="mt-0.5 text-xs text-gray-500">Acme Corp · Step 3 of 5</p>
        </div>
        <div class="ml-auto flex items-center gap-1.5">
          {#each [1, 2, 3, 4, 5] as step}
            <div class="h-1.5 w-8 rounded-full {step <= 3 ? 'bg-indigo-600' : 'bg-gray-200'}"></div>
          {/each}
        </div>
      </div>
    </div>

    <div class="mx-auto max-w-2xl px-8 py-8">
      <div class="mb-6 flex items-start gap-3 rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
        <span class="material-symbols-outlined mt-0.5 text-xl text-indigo-400">upload_file</span>
        <div>
          <p class="text-sm font-semibold text-indigo-900">Get ahead by uploading now</p>
          <p class="mt-0.5 text-xs text-indigo-700">
            The sooner we have these, the sooner your raise goes live. Upload what you have now and
            we'll take it from there.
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
                  : zone.required
                    ? 'border-gray-200 bg-white'
                    : 'border-dashed border-gray-200 bg-gray-50/50'}"
          >
            <div class="p-5">
              <!-- Header: always visible -->
              <div class="flex items-start gap-2">
                <div class="flex-1">
                  <div class="flex items-center gap-2">
                    <p class="text-sm font-semibold text-gray-900">{zone.label}</p>
                    <Badge
                      semantic={zone.required ? BadgeColor.INFO : BadgeColor.NEUTRAL}
                      label={zone.required ? 'Required' : 'Optional'}
                    />
                  </div>
                  <p class="mt-0.5 text-xs text-gray-500">{zone.hint}</p>
                </div>
                {#if zone.state === 'done'}
                  <span class="material-symbols-outlined text-xl text-green-500">check_circle</span>
                {/if}
              </div>

              <!-- State-dependent body -->
              <div class="mt-4">

                {#if zone.state === 'idle'}
                  <!-- FileDropZone — opens real OS file picker; selection triggers simulation -->
                  {#if zone.id === 'aoi'}
                    <FileDropZone bind:file={aoiFile} accept=".pdf,.doc,.docx" hint="PDF, DOC up to 50 MB" />
                  {:else if zone.id === 'pitch'}
                    <FileDropZone bind:file={pitchFile} accept=".pdf,.ppt,.pptx" hint="PDF, PPTX up to 50 MB" />
                  {:else}
                    <FileDropZone bind:file={termsheetFile} accept=".pdf,.doc,.docx" hint="PDF, DOC up to 50 MB" />
                  {/if}

                {:else if zone.state === 'uploading'}
                  <!-- Upload progress -->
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
                  <!-- Field extraction — chips appear one by one -->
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
                  <!-- Done -->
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
        <a href="/onboarding/new-customer/3">
          <Button semantic="neutral" label="← Back" />
        </a>
        <a href="/onboarding/new-customer/5">
          <Button semantic={allRequired ? 'brand' : 'neutral'} label="Continue to offering structure →" />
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
