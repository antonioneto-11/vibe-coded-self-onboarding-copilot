<script lang="ts">
  import {onMount, setContext} from 'svelte';
  import {fade} from 'svelte/transition';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import {scrollElementIntoView} from 'Utility/element/scroll';
  import loadInvestmentDetails from 'Utility/checkoutFlow/loadInvestmentDetails';
  import {
    initializeSectionsStore,
    updateAvailableSections,
  } from 'Utility/ibex/checkouts/sectionsStore';
  import {
    InvestorCheckoutState,
    sectionsStore,
  } from 'Store/ibex/checkouts/sectionsStore';
  import {
    deal,
    investor,
    openSectionOnFirstLoad,
    openSection,
    onCloseState,
    dealFlags,
  } from 'Store/ibex/checkouts/investorCheckoutStore';
  import {currentUserId as currentUserIdStore} from 'Store/currentUserIdStore';
  import type {AdditionalDocument} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {dealId as dealProfile} from 'Store/investorProfile/dealIdStore';
  import {investorId} from 'Store/investorProfile/investorIdStore';
  import {selectedProfileId} from 'Store/ibex/checkouts/profileStore';
  import {userEmail} from 'Store/investorProfile/userEmailStore';
  import {linksStore} from 'Store/ibex/checkouts/linksStore';
  import CheckCircle from 'Components/Common/icons/CheckCircle.svelte';
  import ArrowDown from 'Components/Common/icons/ArrowDown.svelte';
  import DocumentsLinks from 'Components/ibex/checkouts/DocumentsLinks.svelte';
  import InvestorCheckoutSectionWrapper from './InvestorCheckoutSectionWrapper.svelte';
  import CheckoutComplete from 'Components/ibex/checkouts/common/CheckoutComplete.svelte';
  import {loading} from 'Store/loadingStore';
  import LoadingSpinner from 'Components/ui/LoadingSpinner.svelte';
  import {dealExperiments} from 'Store/InvestorFlowStore';
  import SectionsV2 from 'Components/ibex/checkouts/SectionsV2.svelte';
  import {startCheckoutExperiments} from 'Utility/investorFlow/investorFlowAPI';
  import {identifyUser} from 'Utility/Analytics/hightouch';

  export let subscriptionAgreementUrl: string;
  export let offeringCircularUrl: string;
  export let dealId: number;
  export let dealQuicksightUid: string;
  export let memberId: number;
  export let investorEmail: string;
  export let additionalDocuments: AdditionalDocument[];
  export let currentUserId: number = null;

  let loaded = false;
  onMount(async () => {
    linksStore.set({
      subscriptionAgreement: subscriptionAgreementUrl,
    });

    await loadInvestmentDetails(dealId, memberId);
    await selectedProfileId.initStore($investor.investor_profile_id);

    currentUserIdStore.set(currentUserId);

    if (currentUserId) identifyUser(currentUserId.toString());

    initializeSectionsStore();

    if ($investor) {
      openSectionOnFirstLoad($investor.checkout_state);
      await startCheckoutExperiments(dealQuicksightUid, $investor.id);
    }
    loaded = true;
  });
  $: userEmail.set(investorEmail);
  $: $dealProfile = dealId;
  $: $investorId = memberId;

  // provided as context because the child components can't import
  // without causing a circular dependency
  setContext<{
    updateAvailableSections: () => void;
  }>('investorCheckout', {updateAvailableSections});

  $: showCheckoutComplete =
    $investor?.checkout_state === InvestorCheckoutState.CHECKOUT_COMPLETE &&
    !$dealFlags.enable_506c_improvements;
</script>

{#if loaded}
  <div
    class:container={!$dealExperiments.displaySteppedNavigation}
    data-testid="investor-checkout-container"
  >
    {#if $dealExperiments.displaySteppedNavigation}
      <SectionsV2 />
    {:else}
      {#each $sectionsStore as section, index}
        <InvestorCheckoutSectionWrapper {section}>
          <!-- svelte-ignore a11y-click-events-have-key-events -->
          <div
            class="p-0 section-title d-flex align-items-center"
            data-testid="open-{section.id}-section"
            use:accessibilityClick={() => {
              if (!section.disabled) {
                openSection(section);
              }
            }}
          >
            {#if section.finished}
              <div
                class="mr-2 d-flex align-items-center"
                transition:fade={{duration: 250}}
              >
                <CheckCircle />
              </div>
            {/if}
            <p class="m-0">{index + 1}. {section.title}</p>
            <div class="last-item" class:open={section.opened}>
              <ArrowDown />
            </div>
          </div>

          <div class="component">
            <svelte:component
              this={section.component}
              opened={section.opened}
              id={section.id}
              onFinish={() => onCloseState(section)}
              openSection={() => openSection(section)}
              scrollToSection={() => scrollElementIntoView(section.id)}
            />
          </div>
        </InvestorCheckoutSectionWrapper>
      {/each}
    {/if}

    {#if showCheckoutComplete}
      <CheckoutComplete redirectUrl={$deal?.redirect_url} />
    {/if}

    <!-- Only show download contract link after investor is loaded -->
    {#if $investor}
      <DocumentsLinks
        bind:subscriptionAgreementUrl
        bind:offeringCircularUrl
        bind:additionalDocuments
      />
    {/if}

    <!-- Show loading spinner while loading or investor is not set -->
    {#if $loading || !$investor}
      <LoadingSpinner />
    {/if}
  </div>
{:else}
  <LoadingSpinner />
{/if}

<style lang="postcss">
  .container {
    max-width: 32rem;
    min-height: 520px;
    & .section-title {
      font-size: 1.125rem;
      color: var(
        --dm-text-primary-color,
        var(--palettes-neutral-1000, #101828)
      );
      font-weight: 400;
      cursor: pointer;

      & .last-item {
        margin-left: auto;

        & :global(svg) {
          transition-duration: 0.25s;
          transition-property: transform;

          & :global(path) {
            stroke: var(
              --dm-text-primary-color,
              var(--palettes-neutral-575, #667085)
            );
          }
        }
      }

      & .last-item.open :global(svg) {
        transform: rotate(180deg);
      }
    }

    & .component {
      & :global(.submit-button) {
        font-size: 1rem;
        background: var(--dm-primary-color, var(--primary));
        border: 1px solid var(--dm-primary-color, var(--primary));
        box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
        color: var(--dm-text-cta-color, var(--palettes-neutral-0, #ffffff));
        border-radius: 4px;

        &:not([disabled]):active,
        &:not([disabled]):hover {
          filter: contrast(70%) brightness(125%);
        }
        &:not([disabled]):active:focus {
          filter: drop-shadow(0 0.2rem 0.25rem rgba(0, 0, 0, 0.1));
        }
        &:disabled {
          border: 1px solid
            var(
              --dm-cta-background-color-disabled,
              var(--palettes-neutral-150, #d0d5dd)
            );
          background: var(
            --dm-cta-background-color-disabled,
            var(--palettes-neutral-150, #d0d5dd)
          );
          box-shadow: none;
          cursor: not-allowed;
        }
      }

      & :global(.btn-outline-primary) {
        background-color: var(
          --dm-bg-primary-color,
          var(--palettes-neutral-0, #ffffff)
        );
        color: var(--dm-primary-color, var(--primary));
        border-color: var(--dm-primary-color, var(--primary));
        border-style: solid;

        &:focus {
          box-shadow: 0 0 0 0.2rem rgba(var(--primary-rgb), 0.5);
        }

        &:disabled {
          color: var(--dm-primary-color, var(--primary));
          background-color: transparent;
        }
      }

      & :global(.btn-outline-primary:not(:disabled):not(.disabled)) {
        &:active {
          background-color: var(--dm-primary-color, var(--primary));
          border-color: var(--dm-primary-color, var(--primary));

          &:focus {
            box-shadow:
              inset 0 3px 5px rgba(var(--primary-rgb), 0.125),
              0 0 0 0.2rem rgba(var(--primary-rgb), 0.5);
          }
        }

        &:hover {
          color: var(--palettes-neutral-0, white);
          background-color: var(--dm-primary-color, var(--primary));
          border-color: var(--dm-primary-color, var(--primary));
        }
      }

      & :global(.whitelabeled-link) {
        color: var(--dm-primary-color, var(--primary));
        background-color: var(
          --dm-bg-primary-color,
          var(--palettes-neutral-0, #257a73)
        );
      }

      & :global(.header-text),
      & :global(.label) {
        color: var(
          --dm-text-primary-color,
          var(--palettes-neutral-775, #344054)
        );
      }

      & :global(.themed-select-options) {
        background-color: var(
          --dm-bg-primary-color,
          var(--palettes-neutral-0, #ffffff)
        );
      }

      & :global(.select-wrapper) {
        & :global(.append) {
          background-color: var(
            --dm-bg-primary-color,
            var(--palettes-neutral-0, #ffffff)
          );
          border-color: var(
            --dm-input-border-color,
            var(--palettes-neutral-150, #d0d5dd)
          ) !important;

          & :global(path) {
            stroke: var(
              --dm-text-secondary-color,
              var(--palettes-neutral-375, #98a2b3)
            );
          }
        }
      }

      & :global(.tin-text) {
        & :global(path) {
          stroke: var(
            --dm-text-secondary-color,
            var(--palettes-neutral-575, #667085)
          );
        }

        & :global(:last-child) {
          color: var(
            --dm-text-secondary-color,
            var(--palettes-neutral-575, #667085)
          );
        }
      }

      & :global(.text-muted) {
        color: var(
          --dm-text-secondary-color,
          var(--palettes-neutral-650, #504c49)
        ) !important;
      }

      & :global(.select-input) {
        color: var(
          --dm-text-primary-color,
          var(--palettes-neutral-775, #353331)
        );
        border: 1px solid
          var(--dm-input-border-color, var(--palettes-neutral-150, #d0d5dd));
        background-color: var(
          --dm-bg-primary-color,
          var(--palettes-neutral-0, #ffffff)
        );

        &:read-only {
          background-color: var(
            --dm-bg-primary-color,
            var(--palettes-neutral-0, #ffffff)
          );
        }

        &:disabled {
          border-right: 1px solid
            var(--dm-input-border-color, var(--palettes-neutral-150, #d0d5dd)) !important;
        }
      }

      & :global(.iti__country-list) {
        background-color: var(
          --dm-bg-primary-color,
          var(--palettes-neutral-0, #ffffff)
        );
      }

      & :global(.form-control) {
        color: var(
          --dm-text-primary-color,
          var(--palettes-neutral-775, #353331)
        );
        border: 1px solid
          var(--dm-input-border-color, var(--palettes-neutral-150, #d0d5dd));
        background-color: var(
          --dm-bg-primary-color,
          var(--palettes-neutral-0, #ffffff)
        );

        &:disabled,
        &:read-only:not(.select-input) {
          background-color: var(
            --dm-bg-disabled-color,
            var(--palettes-neutral-75, #e7e5e4)
          );
        }
      }

      & :global(.modal-content) {
        background-color: var(
          --dm-bg-primary-color,
          var(--palettes-neutral-0, #ffffff)
        );

        & :global(.cancel-button) {
          border: 1px solid var(--dm-border-color, #d0d5dd);
          background-color: var(
            --dm-bg-primary-color,
            var(--palettes-neutral-0, #ffffff)
          );
          color: var(
            --dm-text-primary-color,
            var(--palettes-neutral-1000, #0d0d0c)
          );

          &:hover:not([disabled]) {
            background-color: var(
              --dm-bg-primary-hover-color,
              var(--palettes-neutral-75, #f9fafb)
            );
          }
        }

        & :global(.modal-header) {
          border-bottom: 1px solid
            var(--dm-input-border-color, var(--palettes-neutral-175, #ceccca));
        }
      }

      & :global(.custom-tooltip) {
        & :global(path) {
          stroke: var(
            --dm-text-primary-color,
            var(--palettes-neutral-375, #98a2b3)
          );
        }
      }

      & :global(.input-group-prepend),
      & :global(.input-group-text) {
        color: var(
          --dm-text-secondary-color,
          var(--palettes-neutral-775, #353331)
        );
        border: 1px solid
          var(--dm-input-border-color, var(--palettes-neutral-150, #d9d9d9));
        background-color: var(
          --dm-bg-primary-color,
          var(--palettes-neutral-50, #e7e5e4)
        );

        & :global(path) {
          stroke: var(
            --dm-text-secondary-color,
            var(--palettes-neutral-575, #667085)
          );
        }
      }

      & :global(.date-container) {
        & :global(input) {
          color: var(
            --dm-text-secondary-color,
            var(--palettes-neutral-575, #667085)
          );
        }

        & :global(.input-group-prepend) {
          background-color: var(
            --dm-bg-primary-color,
            var(--palettes-neutral-0, #ffffff)
          );
        }
      }

      & :global(.estimated-arrival) {
        color: var(
          --dm-text-secondary-color,
          var(--palettes-neutral-575, #667085)
        );
      }

      & :global(.agreement-container) {
        color: var(
          --dm-text-primary-color,
          var(--palettes-neutral-775, #353331)
        );
      }

      & :global(.different-method-button) {
        color: var(--dm-primary-color, var(--primary));
      }

      & :global(.express-wire-button) {
        border: 1px solid
          var(--dm-input-border-color, var(--palettes-neutral-150, #d9d9d9));
        color: var(
          --dm-text-primary-color,
          var(--palettes-neutral-1000, #000000)
        );
      }

      & :global(.line-separator) {
        color: var(
          --dm-input-border-color,
          var(--palettes-neutral-150, #e5e5e5)
        );
      }

      & :global(.invalid-feedback) {
        color: var(--dm-text-error-color, var(--palettes-error-500, #cc5c33));
      }

      & :global(.connect-button) {
        color: var(--dm-primary-color, var(--primary));
        background-color: var(
          --dm-primary-light-color,
          var(--palettes-brand-color-50, var(--primary-lighter))
        );

        &:hover {
          color: var(--dm-primary-color, var(--palettes-neutral-1000, #0d0d0c));
        }
      }
    }
  }

  :global(
    div[data-testid='stepped-navigation-checkout-container']
      div[data-testid^='open-']
      .component
  ) {
    & :global(.select-input),
    & :global(.form-control) {
      color: var(--dm-text-primary-color, var(--palettes-neutral-775, #353331));
      border-color: var(
        --dm-input-border-color,
        var(--palettes-neutral-150, #d0d5dd)
      );
      background: var(
        --dm-bg-primary-color,
        var(--palettes-neutral-0, #ffffff)
      );
    }

    & :global(.themed-select-options) {
      background: var(
        --dm-bg-primary-color,
        var(--palettes-neutral-0, #ffffff)
      );
    }

    & :global(.select-wrapper .append) {
      background: var(
        --dm-bg-primary-color,
        var(--palettes-neutral-0, #ffffff)
      );
      border-color: var(
        --dm-input-border-color,
        var(--palettes-neutral-150, #d0d5dd)
      ) !important;
    }

    & :global(.input-group-prepend),
    & :global(.input-group-text) {
      color: var(
        --dm-text-secondary-color,
        var(--palettes-neutral-775, #353331)
      );
      border: 1px solid
        var(--dm-input-border-color, var(--palettes-neutral-150, #d0d5dd));
      background-color: var(
        --dm-bg-primary-color,
        var(--palettes-neutral-50, #e7e5e4)
      );
    }

    & :global(.input-group-prepend) {
      background-color: var(
        --dm-bg-primary-color,
        var(--palettes-neutral-0, #ffffff)
      );
    }
  }
</style>
