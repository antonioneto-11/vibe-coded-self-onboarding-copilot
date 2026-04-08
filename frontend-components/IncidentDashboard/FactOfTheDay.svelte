<script lang="ts">
  const FACTS = [
    'Honey never spoils. Archaeologists have found 3,000-year-old honey in Egyptian tombs that was still perfectly edible.',
    'A day on Venus is longer than a year on Venus — it takes 243 Earth days to rotate once, but only 225 Earth days to orbit the Sun.',
    'The shortest war in history lasted 38–45 minutes: the Anglo-Zanzibar War of 1896.',
    'Octopuses have three hearts, blue blood, and nine brains — one central brain and one in each arm.',
    'The Great Wall of China is not visible from space with the naked eye — this is a common myth.',
    'A group of flamingos is called a flamboyance.',
    'Nintendo was founded in 1889, originally as a playing card company.',
    'There are more possible iterations of a game of chess than there are atoms in the observable universe.',
    'The Eiffel Tower grows about 15 cm taller in summer due to thermal expansion of the iron.',
    'Cleopatra lived closer in time to the Moon landing than to the construction of the Great Pyramid.',
    'Bananas are berries, but strawberries are not.',
    'The average cloud weighs around 500,000 kg.',
    'Oxford University is older than the Aztec Empire.',
    'A single bolt of lightning contains enough energy to toast 100,000 slices of bread.',
    'Sharks are older than trees — sharks have existed for ~450 million years, trees for ~350 million.',
  ];

  const fact = FACTS[Math.floor(Math.random() * FACTS.length)];
</script>

<div class="fact-card">
  <div class="fact-card-accent" />
  <div class="fact-card-body">
    <div class="fact-header">
      <span class="fact-emoji">💡</span>
      <span class="fact-label">Fact of the Day</span>
    </div>
    <span class="fact-quote">"</span>
    <p class="fact-text">{fact}</p>
  </div>
</div>

<style lang="scss">
  .fact-card {
    display: flex;
    border-radius: 0.75rem;
    overflow: hidden;
    background: linear-gradient(135deg, #f0f4ff 0%, #eef1ff 100%);
    box-shadow:
      0 1px 3px rgba(60, 80, 180, 0.08),
      0 0 0 1px rgba(60, 80, 180, 0.1);
  }

  .fact-card-accent {
    width: 4px;
    flex-shrink: 0;
    background: linear-gradient(180deg, #4f6ef7 0%, #7b93f8 100%);
  }

  .fact-card-body {
    padding: 1.25rem 1.5rem;
    position: relative;
    flex: 1;
  }

  .fact-header {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    margin-bottom: 0.5rem;
  }

  .fact-emoji {
    font-size: 0.875rem;
  }

  .fact-label {
    font-size: 0.7rem;
    font-weight: 700;
    color: #3d5bd9;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  .fact-quote {
    position: absolute;
    top: 0.5rem;
    right: 1.25rem;
    font-size: 5rem;
    line-height: 1;
    color: rgba(79, 110, 247, 0.12);
    font-family: Georgia, serif;
    user-select: none;
    pointer-events: none;
  }

  .fact-text {
    font-size: 0.9375rem;
    color: #1e2a6e;
    line-height: 1.6;
    font-style: italic;
    margin: 0;
  }
</style>
