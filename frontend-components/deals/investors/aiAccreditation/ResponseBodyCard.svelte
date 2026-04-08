<script lang="ts">
  import {
    accreditationDetails,
    responseFeedback,
    jobId,
  } from 'Store/deals/investors/ai/InvestmentApprovalStore';
  import ThumbsUp from 'Components/Common/icons/ThumbsUp.svelte';
  import ThumbsDown from 'Components/Common/icons/ThumbsDown.svelte';
  import {saveFeedback} from 'Utility/investors/ai/investmentApproval';

  export let deal_id: string;
  export let investor_id: string;

  const handleFeedback = (type: 'thumbs_up' | 'thumbs_down') => {
    const currentJobId = $jobId;
    const currentFeedback = $responseFeedback;

    saveFeedback(deal_id, investor_id, currentJobId, type);

    if (currentFeedback.type === type) {
      responseFeedback.set({
        type: null,
        timestamp: null,
        responseId: null,
      });
    } else {
      responseFeedback.set({
        type,
        timestamp: Date.now(),
        responseId: currentJobId,
      });
    }
  };
</script>

<span class="text-sm text-gray-500 mb-4" data-testid="title">
  Assistance document review details found.
</span>
<ul class="list-none text-left">
  <li class="text-sm text-gray-500 mb-2" data-testid="decision">
    <strong>Decision:</strong>
    {$accreditationDetails.decision}
  </li>
  <li class="text-sm text-gray-500 mb-2" data-testid="reasoning">
    <strong>Reasoning:</strong>
    {$accreditationDetails.reasoning}
  </li>
  <li class="text-sm text-gray-500 mb-2" data-testid="required-action">
    <strong>Required Action:</strong>
    {$accreditationDetails.required_action}
  </li>
</ul>

<div class="feedback-container" data-testid="feedback-container">
  <span class="feedback-label">Was this response helpful?</span>
  <div class="feedback-buttons">
    <button
      class="feedback-button"
      class:active={$responseFeedback.type === 'thumbs_up'}
      on:click={() => handleFeedback('thumbs_up')}
      data-testid="thumbs-up-button"
      aria-label="Mark response as helpful"
    >
      <ThumbsUp
        color={$responseFeedback.type === 'thumbs_up' ? '#10b981' : '#6b7280'}
        size={16}
      />
    </button>
    <button
      class="feedback-button"
      class:active={$responseFeedback.type === 'thumbs_down'}
      on:click={() => handleFeedback('thumbs_down')}
      data-testid="thumbs-down-button"
      aria-label="Mark response as not helpful"
    >
      <ThumbsDown
        color={$responseFeedback.type === 'thumbs_down' ? '#ef4444' : '#6b7280'}
        size={16}
      />
    </button>
  </div>
</div>

<style lang="postcss">
  .feedback-container {
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid #e5e7eb;
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .feedback-label {
    font-size: 0.875rem;
    color: #6b7280;
    font-weight: 500;
  }

  .feedback-buttons {
    display: flex;
    gap: 0.5rem;
  }

  .feedback-button {
    padding: 0.5rem;
    border: 1px solid #d1d5db;
    border-radius: 0.375rem;
    background-color: #ffffff;
    cursor: pointer;
    transition: all 0.2s ease-in-out;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2rem;
    height: 2rem;
  }

  .feedback-button:hover {
    background-color: #f9fafb;
    border-color: #9ca3af;
  }

  .feedback-button:focus {
    outline: 2px solid #3b82f6;
    outline-offset: 2px;
  }

  .feedback-button.active {
    background-color: #f0f9ff;
    border-color: #3b82f6;
  }

  .feedback-button.active:hover {
    background-color: #e0f2fe;
  }
</style>
