<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {SkeletonLoader} from '.';

  export const meta = {
    title: 'Atoms/SkeletonLoader',
    component: SkeletonLoader,
    argTypes: {
      class: {
        control: 'text',
        description: 'Additional CSS classes to apply to the skeleton loader',
      },
    },
  };
</script>

<Template>
  <div class="space-y-6 p-6 bg-white">
    <h3 class="text-lg font-semibold text-gray-700">Default Skeleton Loader</h3>
    <div class="w-full">
      <SkeletonLoader />
    </div>

    <h3 class="text-lg font-semibold text-gray-700">Different Heights</h3>
    <div class="space-y-4">
      <div>
        <p class="text-sm text-gray-600 mb-2">Height: 1rem (default)</p>
        <SkeletonLoader />
      </div>
      <div>
        <p class="text-sm text-gray-600 mb-2">Height: 2rem</p>
        <SkeletonLoader class="h-8" />
      </div>
      <div>
        <p class="text-sm text-gray-600 mb-2">Height: 3rem</p>
        <SkeletonLoader class="h-12" />
      </div>
      <div>
        <p class="text-sm text-gray-600 mb-2">Height: 4rem</p>
        <SkeletonLoader class="h-16" />
      </div>
    </div>

    <h3 class="text-lg font-semibold text-gray-700">Different Widths</h3>
    <div class="space-y-4">
      <div>
        <p class="text-sm text-gray-600 mb-2">Full Width</p>
        <SkeletonLoader />
      </div>
      <div>
        <p class="text-sm text-gray-600 mb-2">Half Width</p>
        <SkeletonLoader class="w-1/2" />
      </div>
      <div>
        <p class="text-sm text-gray-600 mb-2">Quarter Width</p>
        <SkeletonLoader class="w-1/4" />
      </div>
      <div>
        <p class="text-sm text-gray-600 mb-2">Fixed Width (200px)</p>
        <SkeletonLoader class="w-[200px]" />
      </div>
    </div>

    <h3 class="text-lg font-semibold text-gray-700">In Table Cell Context</h3>
    <div class="border border-gray-200 rounded">
      <table class="w-full">
        <thead>
          <tr class="border-b border-gray-200">
            <th class="p-4 text-left">Name</th>
            <th class="p-4 text-left">Preview</th>
            <th class="p-4 text-left">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr class="border-b border-gray-100">
            <td class="p-4">Campaign 1</td>
            <td class="p-4">
              <SkeletonLoader class="min-h-full" />
            </td>
            <td class="p-4">Active</td>
          </tr>
          <tr class="border-b border-gray-100">
            <td class="p-4">Campaign 2</td>
            <td class="p-4">
              <SkeletonLoader class="min-h-full" />
            </td>
            <td class="p-4">Active</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 class="text-lg font-semibold text-gray-700">Multiple Loaders</h3>
    <div class="space-y-2">
      <SkeletonLoader />
      <SkeletonLoader />
      <SkeletonLoader class="w-3/4" />
      <SkeletonLoader class="w-1/2" />
    </div>
  </div>
</Template>

<Story name="Overview" />
