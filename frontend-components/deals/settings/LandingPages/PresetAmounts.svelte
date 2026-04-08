<script lang="ts">
  import {updatePresetAmounts} from 'Utility/deals/settings/UpdateLandingPageOverrides';
  import {alerts} from 'Store/globalStore';
  import Form from 'Components/Common/Form/Form.svelte';

  export let presetAmounts = {};
  export let currency = '';

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const formData: {[input_name: string]: any} = presetAmounts;

  $: isDisabled = false;

  const handleSubmit = async (): Promise<void> => {
    isDisabled = true;

    const body = new FormData();

    Object.entries(formData).forEach(element => {
      const [key, value] = element;
      body.append(key, value);
    });

    try {
      const response = await updatePresetAmounts(body);
      if (response.message) {
        alerts.add('success', response.message, true, true);
      }
    } catch (error) {
      alerts.add('danger', error.message, true, true);
    }

    isDisabled = false;
  };
</script>

<div class="card text-muted mb-5">
  <Form on:submit={handleSubmit} id="preset-amounts-setting">
    <div class="card-body">
      <div class="mb-4">
        <div class="form-group">
          <h5>Preset prices</h5>
          <p>
            Override the default, selectable purchase prices on the invitation
            page
          </p>

          <div class="form-group">
            <label for="primary_preset_amount">
              Primary purchase option in {currency}
            </label>
            <p>
              This value is automatically selected when investor arrives on your
              invitation page
            </p>
            <input
              type="number"
              step=".01"
              name="primary_preset_amount"
              id="primary_preset_amount"
              placeholder=""
              class="form-control"
              bind:value={formData.primary_preset_amount}
              data-testid="primary-preset-amount-input"
            />
          </div>

          <div class="form-group">
            <label for="secondary_preset_amount">
              Secondary purchase option in {currency}
            </label>
            <input
              type="number"
              step=".01"
              name="secondary_preset_amount"
              id="secondary_preset_amount"
              placeholder=""
              class="form-control"
              bind:value={formData.secondary_preset_amount}
              data-testid="secondary-preset-amount-input"
            />
          </div>

          <div class="form-group">
            <label for="tertiary_preset_amount">
              Tertiary purchase option in {currency}
            </label>
            <input
              type="number"
              step=".01"
              name="tertiary_preset_amount"
              id="tertiary_preset_amount"
              placeholder=""
              class="form-control"
              bind:value={formData.tertiary_preset_amount}
              data-testid="tertiary-preset-amount-input"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="card-footer text-right">
      <button
        class="btn btn-primary"
        disabled={isDisabled}
        data-testid="submit-button">Save</button
      >
    </div>
  </Form>
</div>
