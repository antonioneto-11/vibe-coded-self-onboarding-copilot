<script lang="ts">
  import ChampagneBottleGif from '../../../../../assets/images/champagne-bottle.gif';
  import ConfettiGif from '../../../../../assets/images/confetti.gif';

  export let thankYouPage: string = 'champagne';
</script>

<div class="pt-2 pb-2" data-testid="thank-you-page-section">
  <div class="form-group">
    <label for="thank-you-page" data-testid="thank-you-page-title">
      Thank You Page
    </label>
    <span class="d-block mb-2">
      Please choose the emoji to display on the thank you page.
    </span>
    <div class="thank-you-container mt-2">
      <input
        type="radio"
        name="thankYouChoose"
        id="thankYouChooseChampagne"
        data-testid="thank-you-choose-champagne"
        value="champagne"
        class="mr-2"
        bind:group={thankYouPage}
      />
      <img
        src={ChampagneBottleGif}
        alt="champagne bottle"
        data-testid="champagne-animation"
        height="50"
        width="50"
      />
      <span class="ml-2">Champagne (default)</span>
    </div>
    <div class="thank-you-container mt-2">
      <input
        type="radio"
        name="thankYouChoose"
        id="thankYouChooseConfetti"
        data-testid="thank-you-choose-confetti"
        value="confetti"
        class="mr-2"
        bind:group={thankYouPage}
      />
      <img
        src={ConfettiGif}
        alt="confetti"
        data-testid="confetti-animation"
        height="50"
        width="50"
      />
      <span class="ml-2">Confetti</span>
    </div>
  </div>
</div>

<style lang="postcss">
  .thank-you-container {
    display: flex;
    align-items: center;
  }
</style>
