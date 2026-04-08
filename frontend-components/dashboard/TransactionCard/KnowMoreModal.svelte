<script lang="ts">
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import type {ModalContent} from 'Utility/dashboard/transactionCard/knowMoreModal';

  export let modalContent: ModalContent;
  export let isOpen = false;
</script>

<div class="modal-wrapper" data-testId="know-more-modal-wrapper">
  <Modal
    centered
    large
    {isOpen}
    showDivider={true}
    showClose={true}
    close={() => {
      isOpen = false;
    }}
    scrollable
  >
    <div slot="title" class="title-wrapper">
      <p>{modalContent.title}</p>
    </div>

    <div slot="content" class="content">
      <div class="header" data-testId="content-header">
        <p class="title">{modalContent.header.title}</p>

        <p class="description">
          {modalContent.header.description}
        </p>
      </div>

      <div class="body" data-testId="content-body">
        {#each modalContent.body as step, index}
          <div class="step-element">
            <div class="numeral">
              <span>{index + 1}</span>

              <hr />
            </div>
            <div class="text">
              <p class="primary">
                {step.title}
              </p>

              {#each step.description as description}
                <p class="description">
                  {@html description}
                </p>
              {/each}
            </div>
          </div>
        {/each}
      </div>
    </div>
  </Modal>
</div>

<style lang="postcss">
  .modal-wrapper {
    & :global(.modal) {
      background: rgba(53, 71, 100, 0.66);
      backdrop-filter: blur(2px);

      & :global(.modal-content) {
        border-radius: 1rem;
        box-shadow: 0px 24px 48px -12px rgba(0, 0, 0, 0.25);
      }

      & :global(.modal-header) {
        padding: 24px;
      }

      & :global(.modal-body) {
        padding: 0;
      }
    }

    & .title-wrapper p {
      color: #526582;
      font-size: 1rem;
      font-weight: 600;
      margin: 0;
    }

    & .content {
      display: flex;
      padding: 24px 32px;
      flex-direction: column;
      gap: 40px;

      & .header {
        display: flex;
        flex-direction: column;
        gap: 8px;

        & .title {
          color: var(--Gray-800, #1d2939);
          font-size: 1.125rem;
          margin: 0;
        }

        & .description {
          color: var(--Gray-500, #667085);
          font-size: 0.9rem;
          font-weight: 400;
          margin: 0;
        }
      }

      & .body {
        display: flex;
        flex-direction: column;
        gap: 1rem;

        & .step-element {
          position: relative;

          display: flex;
          padding: 1rem;
          gap: 1rem;

          border-radius: 1rem;
          border: 1px solid var(--Gray-warm-100, #f5f5f4);
          background: var(--Gray-warm-50, #fafaf9);

          & .numeral {
            display: flex;
            justify-content: center;
            align-items: center;
            border-radius: 100%;
            border: 1px solid var(--Gray-warm-200, #e7e5e4);
            background: var(--Base-White, #fff);
            color: var(--Gray-400, #98a2b3);
            font-family: Inter;
            font-weight: 500;
            width: 2rem;
            height: 2rem;
          }

          & .text {
            display: flex;
            padding: 8px 0px;
            flex-direction: column;
            gap: 8px;
            flex: 1 0 0;

            & .primary {
              color: var(--Gray-600, #475467);
              font-size: 0.9rem;
              font-weight: 500;
              margin: 0;
            }

            & .description {
              align-self: stretch;
              color: var(--Gray-500, #667085);
              font-size: 0.9rem;
              font-weight: 400;
              margin: 0;
            }
          }

          & hr {
            width: 1px;
            height: 100%;
            position: absolute;
            left: 2rem;
            top: 2rem;
            background: #e7e5e4;
          }

          &:last-child {
            & hr {
              display: none;
            }
          }
        }
      }
    }
  }
</style>
