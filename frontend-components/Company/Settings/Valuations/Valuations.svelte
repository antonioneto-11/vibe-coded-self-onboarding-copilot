<script lang="ts">
  import {onMount} from 'svelte';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Button} from 'Catalyst/components/Button';
  import {Modal} from 'Catalyst/components/Modal';
  import {Icon} from 'Catalyst/components/Icon';
  import {IconButton} from 'Catalyst/components/IconButton';
  import {valuationsStore} from 'Store/companies/settings/valuationsStore';
  import type {CompanyValuation} from 'Store/companies/settings/valuationsStore';
  import {getCompanyIdFromUrl} from 'Utility/url';
  import {alerts} from 'Store/globalStore';
  import {formatCurrency} from 'Utility/investmentSummary';
  import {
    createEmptyFormData,
    createFormDataFromValuation,
    validateFormData,
    prepareValuationPayload,
    formatValuationDate,
    getDeleteConfirmationMessage,
    getCurrencySymbol,
    type ValuationFormData,
  } from 'Utility/valuations';
  import Notifications from 'Components/Common/Notifications.svelte';

  const companyId = Number(getCompanyIdFromUrl());
  let isModalOpen = false;
  let editingValuation: CompanyValuation | null = null;
  let isLoading = false;
  let formData: ValuationFormData = createEmptyFormData();

  onMount(async () => {
    await loadValuations();
  });

  const loadValuations = async () => {
    try {
      isLoading = true;
      await valuationsStore.fetchValuations(companyId);
    } catch (error) {
      console.error('Failed to load valuations:', error);
    } finally {
      isLoading = false;
    }
  };

  const openCreateModal = () => {
    editingValuation = null;
    formData = createEmptyFormData();
    isModalOpen = true;
  };

  const openEditModal = (valuation: CompanyValuation) => {
    editingValuation = valuation;
    formData = createFormDataFromValuation(valuation);
    isModalOpen = true;
  };

  const closeModal = () => {
    isModalOpen = false;
    editingValuation = null;
  };

  const handleSubmit = async () => {
    const validation = validateFormData(formData);
    if (!validation.isValid) {
      alerts.add('danger', validation.error ?? '', true, true);
      return;
    }

    const payload = prepareValuationPayload(formData);

    try {
      isLoading = true;
      if (editingValuation) {
        await valuationsStore.updateValuation(
          companyId,
          editingValuation.id,
          payload
        );
        alerts.add('success', 'Valuation updated successfully', true, true);
      } else {
        await valuationsStore.createValuation(companyId, payload);
        alerts.add('success', 'Valuation created successfully', true, true);
      }
      closeModal();
    } catch (error) {
      console.error('Failed to save valuation:', error);
    } finally {
      isLoading = false;
    }
  };

  const handleDelete = async (valuation: CompanyValuation) => {
    if (!confirm(getDeleteConfirmationMessage(valuation))) {
      return;
    }

    try {
      isLoading = true;
      await valuationsStore.deleteValuation(companyId, valuation.id);
    } catch (error) {
      console.error('Failed to delete valuation:', error);
    } finally {
      isLoading = false;
    }
  };
</script>

<CatalystApp>
  <div class="valuations-container">
    <div class="header">
      <div>
        <h2 class="title">Company Valuations</h2>
        <p class="subtitle">
          Manage company valuations over time. These valuations will be used to
          calculate investor portfolio values in the investment tracker.
        </p>
      </div>
      <div class="add-valuation-wrapper">
        <Button on:click={openCreateModal}>
          <Icon name="add" size="20dp" class="mr-2" />
          Add Valuation
        </Button>
      </div>
    </div>

    {#if isLoading && $valuationsStore.length === 0}
      <div class="loading">Loading valuations...</div>
    {:else if $valuationsStore.length === 0}
      <div class="empty-state">
        <p>No valuations have been added yet.</p>
        <Button on:click={openCreateModal}>Add Your First Valuation</Button>
      </div>
    {:else}
      <div class="table-wrapper">
        <table class="table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Date</th>
              <th>Valuation Amount</th>
              <th>Price Per Share</th>
              <th>Currency</th>
              <th>Notes</th>
              <th class="actions-column">Actions</th>
            </tr>
          </thead>
          <tbody>
            {#each $valuationsStore as valuation (valuation.id)}
              <tr>
                <td class="title-cell">{valuation.title}</td>
                <td>{formatValuationDate(valuation.valuation_date)}</td>
                <td>
                  {formatCurrency(
                    valuation.valuation_amount,
                    getCurrencySymbol(valuation.currency)
                  )}
                </td>
                <td>
                  {#if valuation.price_per_share}
                    {formatCurrency(
                      valuation.price_per_share,
                      getCurrencySymbol(valuation.currency),
                      4
                    )}
                  {:else}
                    <span class="text-gray-400">—</span>
                  {/if}
                </td>
                <td>{valuation.currency}</td>
                <td class="notes-cell">
                  {#if valuation.notes}
                    {valuation.notes}
                  {:else}
                    <span class="text-gray-400">—</span>
                  {/if}
                </td>
                <td class="actions-cell">
                  <div class="actions">
                    <IconButton
                      icon="edit"
                      size="sm"
                      on:click={() => openEditModal(valuation)}
                      title="Edit valuation"
                    />
                    <IconButton
                      icon="delete"
                      size="sm"
                      on:click={() => handleDelete(valuation)}
                      title="Delete valuation"
                    />
                  </div>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {/if}
  </div>

  <Modal
    bind:open={isModalOpen}
    title={editingValuation ? 'Edit Valuation' : 'Add Valuation'}
    on:close={closeModal}
    size="md"
  >
    <div slot="body" class="modal-body">
      <div class="form-group">
        <label for="title">
          Title <span class="required">*</span>
        </label>
        <input
          id="title"
          type="text"
          bind:value={formData.title}
          class="form-input"
          placeholder="e.g., Seed Round, Series A, 409A Valuation"
          required
        />
      </div>

      <div class="form-group">
        <label for="valuation_date">
          Valuation Date <span class="required">*</span>
        </label>
        <input
          id="valuation_date"
          type="date"
          bind:value={formData.valuation_date}
          max={new Date().toISOString().split('T')[0]}
          class="form-input"
          required
        />
      </div>

      <div class="form-group">
        <label for="valuation_amount">
          Valuation Amount <span class="required">*</span>
        </label>
        <input
          id="valuation_amount"
          type="number"
          step="0.01"
          min="0.01"
          bind:value={formData.valuation_amount}
          class="form-input"
          placeholder="0.00"
          required
        />
      </div>

      <div class="form-group">
        <label for="price_per_share">Price Per Share (Optional)</label>
        <input
          id="price_per_share"
          type="number"
          step="0.0001"
          min="0.0001"
          bind:value={formData.price_per_share}
          class="form-input"
          placeholder="0.00"
        />
      </div>

      <div class="form-group">
        <label for="currency">Currency</label>
        <select id="currency" bind:value={formData.currency} class="form-input">
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
          <option value="CAD">CAD</option>
        </select>
      </div>

      <div class="form-group">
        <label for="notes">Notes (Optional)</label>
        <textarea
          id="notes"
          bind:value={formData.notes}
          class="form-input"
          rows="3"
          placeholder="Add any notes about this valuation..."
        />
      </div>
    </div>

    <div slot="footer" class="modal-footer">
      <Button style="outlined" on:click={closeModal} disabled={isLoading}>
        Cancel
      </Button>
      <Button on:click={handleSubmit} disabled={isLoading}>
        {isLoading ? 'Saving...' : editingValuation ? 'Update' : 'Create'}
      </Button>
    </div>
  </Modal>
  <Notifications />
</CatalystApp>

<style lang="postcss">
  .valuations-container {
    padding: 1.5rem;
  }

  .header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 2rem;
    gap: 1rem;
  }

  .add-valuation-wrapper {
    flex-shrink: 0;
  }

  .add-valuation-wrapper :global(button) {
    white-space: nowrap;
  }

  .title {
    font-size: 1.875rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: #1f2937;
  }

  .subtitle {
    color: #6b7280;
    font-size: 1rem;
    margin: 0;
    max-width: 600px;
  }

  .loading,
  .empty-state {
    text-align: center;
    padding: 3rem;
    color: #6b7280;
  }

  .empty-state p {
    margin-bottom: 1rem;
  }

  .table-wrapper {
    overflow-x: auto;
    border-radius: 0.5rem;
    border: 1px solid #e5e7eb;
  }

  .table {
    width: 100%;
    border-collapse: collapse;
    background-color: white;
  }

  .table thead {
    background-color: #f9fafb;
  }

  .table th {
    padding: 0.75rem 1rem;
    text-align: left;
    font-weight: 600;
    font-size: 0.875rem;
    color: #374151;
    border-bottom: 1px solid #e5e7eb;
  }

  .table td {
    padding: 0.75rem 1rem;
    font-size: 0.875rem;
    color: #1f2937;
    border-bottom: 1px solid #f3f4f6;
  }

  .table tbody tr:last-child td {
    border-bottom: none;
  }

  .table tbody tr:hover {
    background-color: #f9fafb;
  }

  .actions-column {
    width: 120px;
  }

  .actions-cell {
    white-space: nowrap;
  }

  .actions {
    display: flex;
    gap: 0.5rem;
    justify-content: flex-end;
  }

  .notes-cell {
    max-width: 300px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .modal-body {
    padding: 1.5rem;
  }

  .form-group {
    margin-bottom: 1.5rem;
  }

  .form-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: #374151;
  }

  .required {
    color: #ef4444;
  }

  .form-input {
    width: 100%;
    padding: 0.5rem 0.75rem;
    border: 1px solid #d1d5db;
    border-radius: 0.375rem;
    font-size: 0.875rem;
    transition: border-color 0.15s ease-in-out;

    &:focus {
      outline: none;
      border-color: #3b82f6;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }
  }

  textarea.form-input {
    resize: vertical;
  }

  .modal-footer {
    display: flex;
    justify-content: flex-end;
    gap: 0.75rem;
    padding: 1rem 1.5rem;
    border-top: 1px solid #e5e7eb;
  }

  @media screen and (max-width: 768px) {
    .header {
      flex-direction: column;
    }

    .actions {
      flex-direction: column;
    }
  }
</style>
