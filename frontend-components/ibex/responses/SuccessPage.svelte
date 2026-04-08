<script lang="ts">
  export let id: number;
  export let company: string = '';
</script>

<div class="container px-0">
  <div class="success-investment-text">
    <div class="approval-text">
      Your investment has been submitted for approval!
    </div>
    <div class="sub-approval-text">
      In order to comply with goverment regulation, {company} will now review your
      investment. A <br /> confirmation email will be sent once your purchase is approved
      within the next 3-5 business days.
    </div>
  </div>
  <div class="summary-button-container">
    <a
      class="btn btn-block btn-primary summary-button"
      href="/ibex/members/{id}/summary"
    >
      Proceed to Purchase Summary
      <i class="fal fa-fw fa-arrow-right" />
    </a>
  </div>
</div>

<style>
  .approval-text {
    font-style: normal;
    font-weight: 400;
    font-size: 1.25rem;
    line-height: 1.875rem;
    color: #000000;
    margin-bottom: 0.25rem;
  }
  .sub-approval-text {
    font-style: normal;
    font-weight: 500;
    font-size: 0.75rem;
    line-height: 1.125rem;
    color: #00a1c2;
    margin-bottom: 3.75rem;
  }
  .summary-button-container {
    background: #f6f6f6;
    height: 4.5rem;
    position: relative;
  }

  .success-investment-text {
    margin-left: 0.75rem;
  }
  .summary-button {
    position: absolute;
    top: 25%;
    left: 63%;
    width: 35%;
    background: #00a1c2;
    border: 0.063rem solid #00a1c2;
  }

  @media (max-width: 913px) {
    .summary-button {
      position: absolute;
      top: 25%;
      left: 10%;
      width: 80%;
      background: #00a1c2;
      border: 0.063rem solid #00a1c2;
    }
  }
</style>
