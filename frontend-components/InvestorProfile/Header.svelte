<script lang="ts">
  import {
    currentStep,
    heading,
    description,
  } from 'Store/investorProfile/currentStepStore';
</script>

<div data-testid="profile-picker-header">
  <div class="heading">{heading[$currentStep]}</div>

  {#if description[$currentStep]}
    <div class="" data-testid="profile-picker-description">
      <p class="description">
        {description[$currentStep]}
      </p>
    </div>
    <hr class="divider" />
  {/if}
</div>

<style>
  .heading {
    font-weight: 500;
    font-size: 1.5rem;
    line-height: 2rem;
    color: #101828;
  }
  .description {
    font-weight: 400;
    font-size: 1rem;
    line-height: 1.5rem;
    color: #667085;
    margin-bottom: 0.25rem;
  }
  .divider {
    margin: 0 0.25rem;
  }
</style>
