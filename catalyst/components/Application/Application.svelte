<script lang="ts">
  import AppBackground from './AppBackground.svelte';
  import AppHeader from './AppHeader.svelte';
</script>

<AppBackground>
  <div
    class={`
      flex
      w-[--application-slots-base-width]
      h-[--application-slots-base-height]
    `}
  >
    <div
      class="flex-1 px-[--application-slots-layout-layout-sections-panel-px]"
    >
      <AppHeader>
        <slot name="header-left" slot="left" />
        <slot name="header-center" slot="center" />
        <slot name="header-right" slot="right" />
      </AppHeader>
      <div class="flex space-x-4 pb-4">
        <div
          class={`
            flex-1
            overflow-x-[--application-slots-layout-layout-sections-content-overflow-x]
            overflow-y-[--application-slots-layout-layout-sections-content-overflow-y]
            h-[--application-slots-layout-layout-sections-content-height]
            bg-[--application-slots-layout-layout-sections-content-surface]
            px-[--application-slots-layout-layout-sections-content-px]
            py-[--application-slots-layout-layout-sections-content-py]
            rounded-bl-[--application-slots-layout-layout-sections-content-border-bottom-left-radius]
            rounded-br-[--application-slots-layout-layout-sections-content-border-bottom-right-radius]
            rounded-tr-[--application-slots-layout-layout-sections-content-border-top-right-radius]
            rounded-tl-[--application-slots-layout-layout-sections-content-border-top-left-radius]
          `}
        >
          <slot name="content" />
        </div>
      </div>
    </div>
  </div>
</AppBackground>
