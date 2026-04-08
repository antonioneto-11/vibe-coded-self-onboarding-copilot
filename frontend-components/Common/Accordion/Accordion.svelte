<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {slide} from 'svelte/transition';
  import {sineInOut} from 'svelte/easing';
  import ChevronRightIcon from 'Components/Common/icons/ChevronRightIcon.svelte';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';

  export let legacyStyled: boolean = false;
  export let filled: boolean = false;
  export let fullWidth: boolean = false;
  export let borderless: boolean = false;
  export let isOpen: boolean = false;

  const dispatch = createEventDispatcher<{open: void}>();

  const onClick = () => {
    isOpen = !isOpen;

    if (isOpen) dispatch('open');
  };
</script>

<div
  class:legacy-styled={legacyStyled}
  class:filled
  class:borderless
  data-testId="accordion"
>
  <div class="accordion">
    <div
      class="accordion-container flex-container"
      data-testid="accordion-container"
      class:full-width={fullWidth}
    >
      <div
        class="header flex-container align-items-center"
        use:accessibilityClick={onClick}
        data-testId="accordion-button"
      >
        {#if legacyStyled}
          <div class="icon-container flex-container" aria-expanded={isOpen}>
            <ChevronRightIcon />
          </div>
        {/if}
        <slot name="header">Header</slot>
        {#if !legacyStyled}
          <div class="icon-container flex-container" aria-expanded={isOpen}>
            <ChevronRightIcon />
          </div>
        {/if}
      </div>
      {#if isOpen}
        <div
          class="content"
          transition:slide={{duration: 250, easing: sineInOut}}
        >
          <slot name="content">Content</slot>
        </div>
      {/if}
    </div>
  </div>
</div>

<style lang="scss">
  .header {
    justify-content: space-between;
    align-items: flex-start;
    padding: 1.25rem 0.875rem;

    @media screen and (min-width: 992px) {
      align-items: center;
      padding: 0.625rem 0.875rem;
    }
  }

  .flex-container {
    display: flex;
  }

  .accordion {
    border-radius: 4px;
    border: 1px solid #d0d5dd;
    box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
    margin-bottom: 1.5rem;

    & :global(.chevron-right) {
      transform: rotate(0.25turn);
      transition: transform 0.2s ease-in;

      & :global(path) {
        stroke: rgb(102, 112, 133);
      }
    }

    & [aria-expanded='true'] :global(.chevron-right) {
      transform: rotate(0.75turn);
    }

    & .header.flex-container {
      cursor: pointer;
    }
  }

  .accordion-container {
    display: flex;
    flex-direction: column;
  }

  .icon-container {
    align-items: center;
    justify-content: center;
  }

  .content {
    border-top: 1px solid #eaecf0;
    padding-top: 1.25rem;
    margin: 1.25rem 0.875rem;
    margin-top: 0;
  }

  .legacy-styled {
    & .accordion {
      display: flex;
      align-items: center;
      background: none;
      border: none;
      color: #262626;
      cursor: pointer;
      font-weight: 600;
      font-size: 0.875rem;
      margin: 0;
      padding-bottom: 0.75rem;
      padding-top: 0.75rem;
      text-align: left;
      outline-style: none;
      line-height: 1.375rem;
      box-shadow: none;

      & :global(svg) {
        transform: rotate(1turn);
        margin-right: 1rem;
        height: 20px;
        width: 20px;
      }

      & :global(path) {
        stroke: black;
      }

      & [aria-expanded='true'] :global(svg) {
        transform: rotate(1.25turn);
        transition: transform 0.2s ease-in;
      }
    }

    & .header {
      justify-content: unset;
    }

    & .accordion-container {
      padding: 0;
    }

    & .content {
      border-top: none;
      padding-top: 1em;
      margin-top: 0;
      margin-bottom: 0;
    }
  }

  .filled {
    & .accordion {
      background-color: #f9fafb;
      border: #f2f4f7 1px solid;
      border-radius: 0.5rem;
      margin-bottom: 1rem;
      box-shadow: none;

      & .header {
        & :global(path) {
          stroke: #98a2b3;
        }
      }
    }

    & .content {
      border-top: none;
      padding-top: 1em;
      margin-top: 0;
      margin-bottom: 0;
    }
  }

  .full-width {
    width: 100%;
  }

  .borderless {
    & .accordion {
      border: none;
      margin-bottom: 0;
      box-shadow: none;

      & .header {
        padding: 1rem 0 0.5rem;
        padding-top: 1rem;

        @media screen and (min-width: 992px) {
          padding: 1rem 0 0.5rem;
        }
      }

      & .content {
        border-top: none;
        margin: 0;
      }
    }
  }
</style>
