<script lang="ts">
  import type {Attachment} from 'Types/investor/investorTypes';
  import {
    dealId,
    investorId,
  } from 'Store/deals/investors/BackgroundChecksStore';
  import {formattedStandardDate} from 'Utility/formattedDate';

  export let searchEntityId: number;
  export let investorName: string;
  export let attachments: Attachment[];
</script>

<div class="dropdown" data-testid="flagged-dropdown">
  <button
    aria-expanded="true"
    aria-haspopup="true"
    class="dropdown-toggle btn btn-primary px-2 review-button"
    data-toggle="dropdown"
    data-boundary="window"
    type="button"
  >
    Review
  </button>
  <div class="dropdown-menu dropdown-menu-right">
    <a
      class="dropdown-item"
      data-remote="true"
      rel="nofollow"
      data-method="put"
      href={`/deals/${$dealId}/investors/${$investorId}/search_entities/${searchEntityId}?manual_review=approved`}
    >
      <i class="fas fa-fw fa-sm fa-check-circle text-success" />
      <strong class="text-muted">Approve Documents</strong>
      <div class="help ml-4">Your approval of ( ) will be recorded.</div>
    </a>
    <div class="dropdown-divider" />
    <div class="dropdown-item m-0 py-2">
      <i class="fas fa-fw fa-file-medical text-warning" />
      <span class="font-weight-bold">Request Documents</span>
      <div class="small">
        {`${investorName} will see the message below and be notified that further documents are required from them.`}
      </div>
      <form
        class="edit_search_entity"
        id="additional-documents-request"
        action={`/deals/${$dealId}/investors/${$investorId}/search_entities/${searchEntityId}?manual_review=additional_docs_requested`}
        data-remote="true"
        method="post"
      >
        <input type="hidden" name="_method" value="put" autocomplete="off" />
        <div class="form-group">
          <textarea
            class="form-control"
            maxlength="1000"
            placeholder="Enter your message here"
            name="search_entity[email_content]"
            id="search_entity_email_content"
          />
        </div>
      </form>
      <div class="d-flex w100 justify-content-end">
        <button
          class="btn btn-primary"
          data-disable-with="Saving..."
          form="additional-documents-request"
          type="submit">Request Documents</button
        >
      </div>
      <div class="dropdown-item-m-0 py-2" />
      {#if attachments?.length > 0}
        {#each attachments as attachment}
          <div>
            <div class="list-group-item">
              <div class="d-flex justify-content-between align-items-start">
                <a
                  href={`/deals/${$dealId}/investors/${$investorId}/attachments/${attachment.id}/preview`}
                  rel="noreferrer noopener"
                  target="_blank"
                  title={attachment.originalFileName}
                >
                  <i class="fas fa-file-alt" />
                  <strong>{attachment.originalFileName}</strong>
                </a>
                <div class="small text-neutral">
                  {`${attachment.fileSize} ${attachment.fileName}`}
                  <span class="text-light">•</span>
                  Uploaded
                  {formattedStandardDate(attachment.createdAt)}
                </div>
              </div>
            </div>
          </div>
        {/each}
      {:else}
        <div class="alert alert-success" data-no-dismiss="true">
          <div class="media">
            <div class="media-object">
              <i class="fas fa-fw fa-sm-info-circle pr-2" />
            </div>
            <div class="media-body">No Documents Present at this time</div>
          </div>
        </div>
      {/if}
    </div>
  </div>
</div>

<style lang="postcss">
  .review-button {
    white-space: nowrap !important;
  }
</style>
