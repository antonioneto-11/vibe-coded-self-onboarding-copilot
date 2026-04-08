<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {Accordion} from '.';

  export const meta = {
    title: 'Organisms/Accordion',
    component: Accordion,
  };
</script>

<script>
  import {BaseInput} from 'Catalyst/components/BaseInput';
  import {Button} from 'Catalyst/components/Button';

  let activeStep = 3;
  let completedSteps = [1, 2];

  const handleStepSelect = step => {
    activeStep = step;
  };

  const handleStepComplete = step => {
    if (!completedSteps.includes(step)) {
      completedSteps = [...completedSteps, step];
    }
    activeStep = activeStep + 1;
  };
</script>

<Template>
  <div class="space-y-4 p-8 bg-[--palettes-neutral-50]">
    <Accordion
      step={1}
      completed={completedSteps.includes(1)}
      active={activeStep === 1}
      locked
      disabled={false}
      onSelect={() => handleStepSelect(1)}
    >
      <p slot="title">Investment Amount</p>
      <div slot="summary" class="text-sm text-[--palettes-neutral-675]">
        <p>1100 Shares</p>
        <p>$110</p>
        <p>Bonus shares 10% (-$11.00)</p>
      </div>
      <div slot="content">
        <div class="space-y-4">
          <BaseInput label="Investment Amount" />
          <Button
            style="filled"
            label="Continue"
            class="w-full"
            on:click={() => handleStepComplete(1)}
          />
        </div>
      </div>
    </Accordion>

    <Accordion
      step={2}
      completed={completedSteps.includes(2)}
      active={activeStep === 2}
      locked={false}
      disabled={Math.max(...completedSteps) < 1}
      onSelect={() => handleStepSelect(2)}
    >
      <p slot="title">Investor Details</p>
      <div slot="summary" class="text-sm text-[--palettes-neutral-675]">
        <p>John Doe</p>
        <p>john.doe@example.com</p>
        <p>(123) 456-7890</p>
        <p>123 Main St, Anytown, USA</p>
        <p>Anytown</p>
        <p>CA</p>
        <p>12345</p>
      </div>
      <div slot="content">
        <div class="space-y-4">
          <BaseInput label="Name" />
          <BaseInput label="Email" />
          <BaseInput label="Phone" />
          <BaseInput label="Address" />
          <BaseInput label="City" />
          <BaseInput label="State" />
          <BaseInput label="Zip" />
          <Button
            style="filled"
            label="Continue"
            class="w-full"
            on:click={() => handleStepComplete(2)}
          />
        </div>
      </div>
    </Accordion>

    <Accordion
      step={3}
      completed={completedSteps.includes(3)}
      active={activeStep === 3}
      locked={false}
      disabled={Math.max(...completedSteps) < 2}
      onSelect={() => handleStepSelect(3)}
    >
      <p slot="title">Verifications</p>
      <div slot="summary" class="text-sm text-[--palettes-neutral-675]">
        <p>Verified</p>
      </div>
      <div slot="content">
        <div class="space-y-4">
          <p>Enter the information for the investor.</p>
          <Button
            style="filled"
            label="Continue"
            class="w-full"
            on:click={() => handleStepComplete(3)}
          />
        </div>
      </div>
    </Accordion>

    <Accordion
      step={4}
      completed={completedSteps.includes(4)}
      active={activeStep === 4}
      locked={false}
      disabled={Math.max(...completedSteps) < 3}
      onSelect={() => handleStepSelect(4)}
    >
      <p slot="title">Payment</p>
      <div slot="content">
        <div class="space-y-4">
          <BaseInput label="Card Number" />
          <Button
            style="filled"
            label="Pay"
            class="w-full"
            on:click={() => handleStepComplete(4)}
          />
        </div>
      </div>
    </Accordion>
  </div>
</Template>

<Story name="Overview" />
