<script lang="ts">
  import {onMount} from 'svelte';
  import type {Entity} from 'Store/engageStore';
  import {documentPreview} from 'Utility/companies/document/url';
  import CardHeader from 'Components/Engage/CardHeader.svelte';
  import ShadowDomWrapper from 'Components/Common/ShadowDomWrapper.svelte';
  import 'quill-emoji/dist/quill-emoji.css';
  import {getHtmlContent} from 'Utility/companies/communications/emailEditor';

  export let companyLogo: string = '';
  export let companyName: string = '';
  export let feedEntity: Entity;

  const documentLink: string = feedEntity.document_file_name ?? '';
  const documentShareComment: string = feedEntity.share_document_text ?? '';
  const documentDate: string = feedEntity.created_at ?? '';
  const documentLinkText: string = feedEntity.title ?? '';
  const documentId: number = feedEntity.id ?? null;

  let htmlRichBodyContent: string = '';
  let isTemplateContent: boolean = false;

  const event = new Date(documentDate);

  onMount(async () => {
    if (feedEntity.json_post) {
      isTemplateContent = true;
      htmlRichBodyContent = await getHtmlContent(feedEntity.id);
    } else {
      htmlRichBodyContent =
        feedEntity.richHtmlValue ?? feedEntity.rich_html_body ?? '';
    }
  });
</script>

<div class="main-card" data-testid="main-card">
  <div class="card_body" data-testid="card_body">
    <div class="header-container">
      <div class="logo_container col-4" data-testid="logo_container">
        <img
          class="logo_img"
          src={companyLogo}
          alt="Logo"
          data-testid="logo_img"
        />
      </div>
      <CardHeader {companyName} mainTitle={documentLinkText} {event} />
    </div>
    <div class="col-12 ql-editor small-editor">
      {#if documentLink}
        {#if documentShareComment}
          <div class="document-body" data-testid="link-body">
            {@html documentShareComment}
          </div>
        {/if}
        <div class="document-link" data-testid="document-link">
          <div class="icon">
            <svg
              width="30"
              height="40"
              viewBox="0 0 30 40"
              class="bi bi-file-image"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <title>Image Link Document</title>
              <path
                d="M29.0817 9.96368V10.4173H19.694V0.833984H20.1383C20.6052 0.833987 21.0529 1.02329 21.383 1.36024L28.5661 8.69307C28.8962 9.03006 29.0817 9.48711 29.0817 9.96368ZM19.1072 12.8132C18.1391 12.8132 17.347 12.0046 17.347 11.0163V0.833984H2.67866C1.70652 0.833984 0.918457 1.63846 0.918457 2.63086V37.3704C0.918457 38.3628 1.70652 39.1673 2.67866 39.1673H27.3215C28.2937 39.1673 29.0817 38.3628 29.0817 37.3704V12.8132H19.1072ZM9.17272 14.0111C11.117 14.0111 12.6931 15.62 12.6931 17.6048C12.6931 19.5896 11.117 21.1986 9.17272 21.1986C7.22842 21.1986 5.65231 19.5896 5.65231 17.6048C5.65231 15.62 7.2285 14.0111 9.17272 14.0111ZM24.4278 31.9798H5.65231L5.68788 28.3498L8.58598 25.3913C8.92966 25.0404 9.45134 25.0767 9.79502 25.4276L12.6931 28.3861L20.2851 20.6359C20.6288 20.2851 21.186 20.2851 21.5298 20.6359L24.4278 23.5944V31.9798Z"
                fill="#E0DFDC"
              />
            </svg>
          </div>
          <div class="text">
            <button
              class="btn btn-link"
              on:click={() => documentPreview(documentId)}
            >
              {documentLink}
            </button>
          </div>
        </div>
      {/if}
      {#if htmlRichBodyContent}
        <div
          class="document-body"
          class:template-content={isTemplateContent}
          data-testid={'document-body'}
        >
          {#if feedEntity.json_post}
            <ShadowDomWrapper htmlContent={htmlRichBodyContent} />
          {:else}
            {@html htmlRichBodyContent}
          {/if}
        </div>
      {/if}
    </div>
  </div>
</div>

<svelte:head>
  <style>
    @import '../Common/TextEditor/css/quill.snow.css';
  </style>
</svelte:head>

<style lang="scss">
  .main-card {
    width: 100%;
    height: auto;
    margin-bottom: 1.25rem;

    & :global(.ql-editor) {
      white-space: unset;
    }
  }

  .card_body {
    background: #ffffff;
    border-radius: 0.25rem;
    width: 100%;
    height: auto;
    max-width: 39.5rem;
    min-height: 6.25rem;
    padding: 2.74%;
  }

  .header-container {
    display: flex;
    width: 85%;
  }

  .logo_container {
    background: #ffffff;
    box-shadow: 0px 0px 0.3125rem rgba(99, 131, 162, 0.25);
    border-radius: 0.25rem;
    max-width: 3.125rem;
    display: flex;
    flex-wrap: wrap;
    align-content: center;
    position: relative;
    float: left;
    height: 3.125rem;
  }

  .logo_img {
    display: block;
    margin-left: auto;
    margin-right: auto;
    max-width: 95%;
    max-height: 95%;
    width: auto;
    height: auto;
  }

  .document-body {
    display: block;
    max-width: 35.5;
    max-height: 95%;
    width: auto;
    height: auto;
    margin-bottom: 1rem;
  }

  .document-link {
    background: #f0f0f0;
    box-shadow: 0px 0px 0.3125rem rgba(99, 131, 162, 0.15);
    border-radius: 0.25rem;
    max-width: 36.4375rem;
    min-height: 4.5rem;
    display: flex;
    align-items: center;
    align-content: center;
  }

  .document-body :global(img) {
    display: block;
    margin-left: auto;
    margin-right: auto;
    max-width: 100%;
    max-height: 100%;
    width: auto !important;
    height: auto !important;
  }

  .template-content {
    & :global(.bee-social .icon img) {
      display: inline-block !important;
    }
  }

  .text {
    font-style: normal;
    font-weight: 900;
    font-size: 1.125rem;
    line-height: 1.5rem;
    color: #2e2e2d;
    padding-left: 1rem;
    overflow: hidden;

    & .btn.btn-link {
      white-space: nowrap !important;
      overflow: hidden;
      text-overflow: ellipsis;
      width: 100%;
    }

    @media screen and (max-width: 768px) {
      padding-left: 0.5rem;
    }
  }

  .icon {
    min-width: 2.5rem;
    height: 2.5rem;
    background-color: #454443;
    position: relative;
    float: left;
    margin-left: 1rem;
    border-radius: 1.25rem;
    display: flex;
    align-items: center;
  }

  .bi-file-image {
    display: flex;
    flex-wrap: wrap;
    align-content: center;
    position: relative;
    width: 100%;
    height: 100%;
    max-width: 0.8125rem;
    margin: auto;
  }

  .small-editor {
    min-height: 7rem;
  }
</style>
