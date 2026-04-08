<script lang="ts">
  import {DateTime} from 'luxon';
  import Badge from 'Components/Common/Badge/Badge.svelte';
  import Button from 'Components/shared/Button/Button.svelte';
  import DateTimePicker from 'Components/Common/Form/DateTimePicker.svelte';
  import ThreeDotsDropdown from 'Components/Common/Dropdowns/ThreeDotsDropdown.svelte';
  import EditIcon from 'Components/Common/icons/EditIcon.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import {alerts} from 'Store/globalStore';
  import {ButtonColorScheme, ButtonVariant} from 'Types/shared/Button';
  import {reloadPageAfterDelay} from 'Utility/commons/reloadPageAfterDelay';
  import {dateWithZone} from 'Utility/dateWithZone';
  import Label from '../../DealClosing/components/Label.svelte';
  import type {HookProps} from 'svelte-flatpickr';
  import type {Price} from '../models/price';
  import {newStyleStore} from 'Store/newStyleStore';
  import {patchSecurityPrice} from 'Utility/deals/settings/PriceChanges';

  const LUXON_FORMAT = 'MMM dd, yyyy - hh:mm a ZZZZ';
  const MINUTE_INCREMENT_STEP = 30;
  const LUXON_ZONE = 'America/New_York';
  const STATUS_MAP = {
    active: {text: 'Active', type: 'success'},
    history: {text: 'History', type: 'gray'},
    scheduled: {text: 'Scheduled', type: 'yellow'},
  };

  export let history: Price[] = [];
  export let upcomingPrice: Price = null;
  export let currencySymbol: string = '$';

  let isModalOpen = false;
  let isSubmitting = false;
  let securityPriceId: number = undefined;
  let selectedDate: string = undefined;
  let selectedDateInEt: string = undefined;

  // Round up to nearest 30min interval
  let now = DateTime.now().setZone(LUXON_ZONE);
  const currentMinutes = now.toObject().minute;
  now = now.plus({
    minutes:
      Math.ceil(currentMinutes / MINUTE_INCREMENT_STEP) *
        MINUTE_INCREMENT_STEP -
      currentMinutes,
  });

  const dateFieldOptions = {
    allowInvalidPreload: true,
    dateFormat: 'M d, Y - h:i K (ET)',
    enableTime: true,
    minDate: now.toFormat(LUXON_FORMAT),
    minuteIncrement: MINUTE_INCREMENT_STEP,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onReady: (_a: any, _b: any, {input}: any) => {
      input.onkeydown = function (e: KeyboardEvent) {
        if (['Delete', 'Escape'].includes(e.code)) {
          this._flatpickr.clear();
        }
      };
    },
  };

  const mappedHistory = history.map(
    ({id, amount, active_at, funded_by}, index) => {
      let status: keyof typeof STATUS_MAP;

      const activePriceIndex = upcomingPrice ? 1 : 0;

      if (upcomingPrice?.id === id) {
        status = 'scheduled';
      } else if (index === activePriceIndex) {
        status = 'active';
      } else {
        status = 'history';
      }

      return {id, amount, active_at, funded_by, status: STATUS_MAP[status]};
    }
  );

  const handleDateChange = (event: CustomEvent<HookProps>) => {
    const [date, dateInEt] = dateWithZone(event.detail[0][0], LUXON_ZONE);

    selectedDate = date;
    selectedDateInEt = dateInEt;
  };

  const handleClose = () => {
    isModalOpen = false;
    securityPriceId = undefined;
    selectedDate = undefined;
    selectedDateInEt = undefined;
  };

  const handleSubmit = async () => {
    isSubmitting = true;

    try {
      await patchSecurityPrice(securityPriceId, selectedDateInEt);

      alerts.add(
        'success',
        'Funding deadline successfully updated',
        true,
        true
      );

      reloadPageAfterDelay();
    } catch (error) {
      console.error(error);
      alerts.add('danger', error, true, true);
    } finally {
      isSubmitting = false;
      handleClose();
    }
  };
</script>

<div class="table-wrapper">
  <table
    class="table-container"
    data-testid="table-container"
    class:new-style={$newStyleStore}
  >
    <thead>
      <tr class="table-row" class:new-style={$newStyleStore}>
        <th
          class="table-header"
          class:new-style={$newStyleStore}
          data-testid="price-header">Price</th
        >
        <th
          class="table-header"
          class:new-style={$newStyleStore}
          data-testid="activeAt-header">Active At</th
        >
        <th
          class="table-header"
          class:new-style={$newStyleStore}
          data-testid="fundedBy-header">Funded By</th
        >
        <th
          class="table-header"
          class:new-style={$newStyleStore}
          data-testid="status-header">Status</th
        >
        <th
          class="table-header action-column"
          class:new-style={$newStyleStore}
          data-testid="action-header"
        />
      </tr>
    </thead>
    <tbody data-testid="table-body" class:new-style={$newStyleStore}>
      {#each mappedHistory as { id, amount, active_at, funded_by, status }, index}
        <tr class="table-row" data-testid={`row-${index}`}>
          <td
            class="table-data price"
            class:new-style={$newStyleStore}
            data-testid={`row-${index}-price`}
          >
            {currencySymbol}{(+amount).toFixed(3)}
          </td>
          <td
            class="table-data date"
            class:new-style={$newStyleStore}
            data-testid={`row-${index}-activeAt`}
          >
            {DateTime.fromISO(active_at)
              .setZone(LUXON_ZONE)
              .toFormat(LUXON_FORMAT)}
          </td>
          <td
            class="table-data date"
            class:new-style={$newStyleStore}
            data-testid={`row-${index}-fundedBy`}
          >
            {funded_by
              ? DateTime.fromISO(funded_by)
                  .setZone(LUXON_ZONE)
                  .toFormat(LUXON_FORMAT)
              : '-'}
          </td>
          <td
            class="table-data"
            class:new-style={$newStyleStore}
            data-testid={`row-${index}-status`}
          >
            <Badge {...status} />
          </td>
          <td class="action-column">
            <ThreeDotsDropdown>
              <div slot="buttons-list" class="buttons-list">
                <button
                  class="menu-button"
                  on:click={() => {
                    isModalOpen = true;
                    securityPriceId = id;
                  }}
                >
                  <EditIcon />
                  <span>Edit funding deadline</span>
                </button>
              </div>
            </ThreeDotsDropdown>
          </td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>

<Modal centered isOpen={isModalOpen} close={handleClose}>
  <div slot="title">
    <h5 class="modal-title font-weight-bold" id="modalTitle">
      Edit funding deadline
    </h5>
  </div>
  <div slot="content" class="content">
    <div class="details">
      <div>
        <div>Set a new funding deadline for the investors.</div>
        <div class="mt-3">
          <Label text="Effective date and time" />
          <DateTimePicker
            name="effective-date"
            options={dateFieldOptions}
            {handleDateChange}
            bind:value={selectedDate}
          />
        </div>
      </div>
    </div>
  </div>
  <div slot="footer" class="modal-footer-member">
    <Button
      colorScheme={ButtonColorScheme.GRAY}
      disabled={isSubmitting}
      variant={ButtonVariant.OUTLINE}
      on:click={handleClose}
    >
      Cancel
    </Button>
    <Button
      colorScheme={ButtonColorScheme.PRIMARY}
      disabled={isSubmitting || !selectedDate || !selectedDateInEt}
      on:click={handleSubmit}
    >
      Confirm
    </Button>
  </div>
</Modal>

<style lang="scss">
  .table-container {
    width: 100%;
    border-collapse: unset;

    &.new-style {
      border-spacing: 0;
      border: 1px solid #eaecf0;
      border-radius: 1rem !important;

      background: #fff;

      th:first-of-type {
        border-top-left-radius: 1rem;
      }
      th:last-of-type {
        border-top-right-radius: 1rem;
      }
      tr:last-of-type td:first-of-type {
        border-bottom-left-radius: 1rem;
      }
      tr:last-of-type td:last-of-type {
        border-bottom-right-radius: 1rem;
      }
    }
  }

  .table-wrapper {
    overflow-x: auto;
  }

  .table-row {
    border-bottom: 1px solid #eaecf0;
  }

  .table-header {
    background: #f9fafb;
    color: #667085;
    font-size: 0.75rem; /* 12px */
    font-weight: 500;
    line-height: 1.5; /* 18 / 12 */
    padding: 0.875rem 1.5rem;

    &.new-style {
      background-color: #f5f8fd;
    }
  }

  .table-data {
    padding: 1.5rem;
  }

  .price {
    color: #101828;
    font-size: 0.875rem; /* 14px */
    font-weight: 500;
    line-height: 1.4285714; /* 20 / 14 */
  }

  .date {
    color: #667085;
    font-size: 0.875rem; /* 14px */
    font-weight: 500;
    line-height: 1.4285714; /* 20 / 14 */
  }

  .action-column {
    width: 1rem;
    white-space: nowrap;
  }

  .buttons-list {
    display: flex;
    flex-direction: column;
    align-items: flex-start;

    & button {
      margin: 0.25rem 0px;
      color: #262626;
      font-style: normal;
      font-size: 1rem;
      font-weight: 500;
      line-height: 1.5rem;
      text-decoration: none;
    }
  }

  .menu-button {
    border: 0;
    background: transparent;
    color: #344054;
    font-size: 0.875rem;
    line-height: 1.4285714;
    padding: 0.25rem 1rem;

    & span {
      margin-left: 0.5rem;
    }

    &:hover {
      background: #f3f2f2;
    }
  }
</style>
