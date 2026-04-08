<script lang="ts">
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import RocketIcon from '../launchChecklist/localComponents/RocketIcon.svelte';
  import {onMount} from 'svelte';
  import {alerts} from 'Store/globalStore';
  import type {Overview} from './types';
  import {getSummary} from 'Utility/deals/getSummary';
  import {publish} from 'Utility/deals/publish';

  export let isModalOpen: boolean = false;
  export let dealId: number;

  let isButtonDisabled = false;

  const summary: Overview = {
    primaryLogo: '...',
    title: '...',
    kind: '...',
    securityPrice: '...',
    securityType: '...',
    minimunRaiseAmount: '$0.00',
    minimumInvestmentAmount: '$0.00',
    maximumInvestmentAmount: '$0.00',
    investmentFee: '...',
    knowYourCustomer: '...',
    acceptingInvestorsFrom: '...',
  } as Overview;

  const handlePublishDeal = async (dealId: number) => {
    isButtonDisabled = true;

    try {
      await publish(dealId);

      window.location.assign(`/deals/${dealId}/investors`);
    } catch (error) {
      closeModal();

      console.log('Error while publishing deal: ', error);
      alerts.add(
        'danger',
        'Something went wrong, please try again later.',
        true,
        true
      );
      isButtonDisabled = false;
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const setLaunchDetails = (result: any) => {
    summary.primaryLogo = result.primary_logo;
    summary.title = result.title;
    summary.kind = result.kind;
    summary.securityPrice = result.security_price;
    summary.securityType = result.security_type;
    summary.minimunRaiseAmount = result.minimum_raise_amount;
    summary.minimumInvestmentAmount = result.minimum_investment_amount;
    summary.maximumInvestmentAmount = result.maximum_investment_amount;
    summary.investmentFee = result.investment_fee;
    summary.knowYourCustomer = result.kyc_aml;
    summary.acceptingInvestorsFrom = result.accept_investors_from;
  };

  const getLaunchDetails = async () => {
    try {
      const result = await getSummary(dealId);

      setLaunchDetails(result);
    } catch (error) {
      console.error(error);
    }
  };

  const closeModal = () => {
    isModalOpen = false;
  };

  onMount(async () => {
    getLaunchDetails();
  });
</script>

<Modal
  centered
  isOpen={isModalOpen}
  large
  showDivider={false}
  close={closeModal}
  class="launch-modal"
>
  <div slot="title" class="launch-modal-header">
    <img
      data-testid="launch-modal-primary-logo"
      src={summary.primaryLogo}
      alt="Primary Logo"
      height="48"
      width="48"
    />
    <div class="launch-modal-title-wrapper">
      <h3 class="launch-modal-title">{summary.title}</h3>
      <p class="launch-modal-type">{summary.kind}</p>
    </div>
  </div>

  <div slot="content">
    <div class="launch-modal-content-wrapper">
      <div class="launch-modal-content">
        <div class="launch-modal-content-row">
          <div class="launch-modal-content-label">Security price</div>
          <div class="launch-modal-content-value">
            {`${summary.securityPrice} per ${summary.securityType}`}
          </div>
        </div>

        {#if summary.minimunRaiseAmount !== '$0.00'}
          <div class="launch-modal-content-row">
            <div class="launch-modal-content-label">Minimum raise amount</div>
            <div class="launch-modal-content-value">
              {summary.minimunRaiseAmount}
            </div>
          </div>
        {/if}

        {#if summary.minimumInvestmentAmount !== '$0.00'}
          <div class="launch-modal-content-row">
            <div class="launch-modal-content-label">
              Minimum investment amount
            </div>
            <div class="launch-modal-content-value">
              {summary.minimumInvestmentAmount}
            </div>
          </div>
        {/if}

        <div class="launch-modal-content-row">
          <div class="launch-modal-content-label">Investment fee</div>
          <div class="launch-modal-content-value">{summary.investmentFee}</div>
        </div>

        <div class="launch-modal-content-row">
          <div class="launch-modal-content-label">
            Know your customer / Anti-money laundering
          </div>
          <div class="launch-modal-content-value">
            {summary.knowYourCustomer}
          </div>
        </div>

        <div class="launch-modal-content-row">
          <div class="launch-modal-content-label">Accepting investors from</div>
          <div class="launch-modal-content-value">
            {summary.acceptingInvestorsFrom}
          </div>
        </div>
      </div>
    </div>

    <div class="launch-modal-footer-wrapper">
      <div class="launch-modal-footer-description">
        <p>
          Great job! You are all set to to launch your deal and start raising
          funds!
        </p>
      </div>

      <div class="launch-modal-footer-button-container">
        <button
          data-testid="launch-modal-button"
          class="btn btn-primary"
          disabled={isButtonDisabled}
          on:click={() => handlePublishDeal(dealId)}
        >
          <RocketIcon />
          Launch Now
        </button>

        <p>
          Press “Launch Now” to accept the
          <a
            href="https://www.dealmaker.tech/terms"
            target="_blank"
            rel="noopener noreferrer"
          >
            terms and conditions.
          </a>
        </p>
      </div>
    </div>
  </div>
</Modal>

<style lang="scss">
  :global(.modal-content) {
    padding: 32px 24px;
  }
  :global(.modal-header, .modal-body) {
    padding: 0px;
  }

  .launch-modal-header {
    display: flex;
    align-items: center;
    gap: 16px;
    align-self: stretch;
  }

  .launch-modal-title-wrapper {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    flex: 1 0 0;

    .launch-modal-title {
      color: #1d2939;

      font-size: 18px;
      font-style: normal;
      font-weight: 500;
      line-height: 28px; /* 155.556% */
    }

    .launch-modal-type {
      color: #667085;

      font-size: 12px;
      font-style: normal;
      font-weight: 500;
      line-height: 18px; /* 150% */
    }
  }

  .launch-modal-content-wrapper {
    display: flex;
    padding: 32px 32px 40px 32px;
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    align-self: stretch;

    border-radius: 16px;
    border: 1px solid #eaecf0;
    background: #fff;

    .launch-modal-content {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 8px;
      align-self: stretch;

      .launch-modal-content-row {
        display: flex;
        align-items: center;
        align-self: stretch;

        .launch-modal-content-label {
          flex: 1 0 0;
          color: #667085;

          font-size: 12px;
          font-style: normal;
          font-weight: 500;
          line-height: 18px; /* 150% */
        }

        .launch-modal-content-value {
          flex: 1 0 0;

          color: #667085;
          text-align: right;

          font-size: 14px;
          font-style: normal;
          font-weight: 600;
          line-height: 20px; /* 142.857% */
        }
      }
    }
  }

  .launch-modal-footer-wrapper {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    margin-top: 16px;
    gap: 24px;
    align-self: stretch;

    .launch-modal-footer-description {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 4px;

      p {
        color: #667085;
        text-align: center;
        font-size: 14px;
        font-style: normal;
        font-weight: 500;
        line-height: 20px; /* 142.857% */
      }
    }

    .launch-modal-footer-button-container {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 16px;

      button {
        display: flex;
        padding: 10px 16px;
        justify-content: center;
        align-items: center;
        gap: 8px;

        border-radius: 9999px;
        border: 1px solid var(--Primary-600, #2e9990);
        background: var(--Primary-600, #2e9990);

        /* Shadow/xs */
        box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
      }

      p {
        color: var(--Gray-500, #667085);
        text-align: center;
        font-size: 12px;
        font-style: normal;
        font-weight: 400;
        line-height: 20px; /* 166.667% */

        a {
          color: #2e9990;
          font-size: 12px;
          font-style: normal;
          font-weight: 500;
          line-height: 20px;
        }
      }
    }
  }
</style>
