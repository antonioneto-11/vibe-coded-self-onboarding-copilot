<script lang="ts">
  import {magicLinkStore} from 'Store/engage/issuer/ShareholdersStore';
  import Form from 'Components/Common/Form/Form.svelte';
  import Tooltip from 'Components/Engage/Tooltip.svelte';
  import {addTag, deleteTag} from 'Utility/companies/members/magicLinkTagging';

  let tags: string = '';
  export let toggleModal: Function;
</script>

<div>
  <div class="form-group" data-testid="company_invitation_params">
    <label for="invitation-link" data-testid="invitation-link-title">
      Use the link below to invite Followers
    </label>
    <div class="mb-3 input-group">
      <input
        class="form-control js-invitation-url-with_tags disabled"
        id="invitation-link"
        type="text"
        readonly
        value={$magicLinkStore.magic_link_url}
      />
      <div class="input-group-append">
        <Tooltip tooltipText={'Copy to clipboard'}>
          <button
            class="btn btn-neutral"
            data-copy-input="true"
            data-placement="left"
            data-toggle="tooltip"
            data-value-target="invitation-link"
            title=""
            type="button"
            data-original-title="Copy to clipboard"
          >
            <i class="fas fa-fw fa-copy" />
          </button>
        </Tooltip>
      </div>
    </div>
  </div>

  <div class="alert-component alert-warning-component" data-no-dismiss="true">
    <h6 class="font-weight-bold alert-title" data-testid="alert-title">
      <i class="fas fa-fw fa-sm fa-exclamation-triangle" />
      Set what Followers can access
    </h6>
    <small>
      This link will prompt users to create a DealMaker account before they
      access your Engage frontend. Visit <b>Settings > Tab Visibility</b>
      to set the information your Followers can see.
      <a
        class="alert-link"
        target="_blank"
        href="https://help.dealmaker.tech/how-do-i-control-the-content-my-audience-sees-on-dealmaker-engage"
        data-testid="alert-link">Learn more</a
      >
    </small>
  </div>

  <div class="mb-3">
    {#if $magicLinkStore.invitation.id}
      <div class="tags-component" id="">
        <div class="small tags-notice">
          <b>Tags</b>
          <br />
          Add tags to any Followers who use the invitation link above
        </div>
        <div class="tags-list" style="">
          {#each $magicLinkStore.invitation.tags as tag}
            <h6 class="m-0 d-inline">
              <span class="pr-1 alert-primary badge badge-pill">
                <span class="tag-name">{tag}</span>
                <button
                  class="link-btn"
                  on:click={() => deleteTag($magicLinkStore.invitation.id, tag)}
                >
                  <i class="fas fa-fw fa-sm fa-times-circle" />
                </button>
              </span>
            </h6>
          {/each}
        </div>
        <div class="form-container">
          <Form
            on:submit={async () => {
              await addTag(tags);

              tags = '';
            }}
          >
            <div class="input-wrapper">
              <input
                class="form-control create-tag-input"
                name="tags"
                placeholder="Add another tag..."
                bind:value={tags}
              />
              <button class="btn btn-primary create-tag-button" type="submit">
                <i class="fas fa-fw fa-check" />
              </button>
            </div>
          </Form>
          <small class="text-muted">
            You can enter multiple tags separated by
            <kbd class="bg-neutral">;</kbd>
            or
            <kbd class="bg-neutral">,</kbd>
          </small>
        </div>
      </div>
    {/if}
  </div>
  <div class="modal-footer-sh">
    <button
      type="button"
      class="btn btn-link"
      on:click={() => toggleModal(false)}>Close</button
    >
  </div>
</div>

<style>
  .tags-notice {
    margin-bottom: 0.5rem;
  }

  .link-btn {
    background: none;
    border: none;
    padding: 0;
    color: #29a39b;
    text-decoration: underline;
    cursor: pointer;

    &:hover {
      color: #1a6661;
    }
  }
  .alert-component {
    position: relative;
    padding: 0.75rem 1.25rem;
    margin-bottom: 1rem;
    border: 1px solid transparent;
    border-radius: 0.25rem;
  }

  .alert-warning-component {
    color: #775f0d;
    background-color: #faf0d1;
    border-color: #f8ebbf;
  }
  .tags-component .create-tag-input {
    border-radius: 0 0 0.25rem 0.25rem;
  }

  .modal-footer-sh {
    display: flex;
    justify-content: end;
    background-color: #fff;
  }

  .alert-link {
    color: #775f0d;
    font-weight: 600;
    text-decoration: underline;
  }
</style>
