<script lang="ts">
  import type {Document} from 'Types/SummaryPage/document';

  export let document: Document;

  // TODO: get rid of this and use a date library (possibly Day.js) to handle formatting dates in all our components
  // the expectation is we only pass ISO8601 string or date objects (from rails directly or API) and handle formatting frontend side
  const options: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  };
  const date = new Date(document.date).toLocaleString('en-US', options);
</script>

<td>
  <a
    href={document.url}
    target="_blank"
    rel="noopener noreferrer"
    class="btn-link document-name"
    title={document.name}
  >
    {document.name}
  </a>
</td>
<td>
  {date}
</td>
<td>
  {document.type}
</td>

<div class="document-block hidden">
  <ul>
    <li>
      <a
        href={document.url}
        target="_blank"
        rel="noopener noreferrer"
        class="btn-link document-name"
        title={document.name}
      >
        {document.name}
      </a>
    </li>
    <li>
      {date}
    </li>
    <li>
      {document.type}
    </li>
  </ul>
</div>

<style lang="scss">
  td {
    border: 0 !important;
  }

  .document-block {
    background: white;
    border-radius: 0.5rem;
    padding: 15px;
    margin: 10px 0;
    overflow: auto;
    font-style: normal;
    font-weight: 400;
    font-size: 14px;
    line-height: 20px;
    color: #8c8b89;
  }

  .document-block ul {
    display: block;
    list-style: none;
    font-size: 14px;
    line-height: 18px;
    padding-left: 0;
  }

  .document-block li {
    display: flex;
    white-space: nowrap;
  }

  .document-block a {
    font-weight: 600;
    font-size: 18px;
    line-height: 24px;
    padding: 5px 0;
  }
  .hidden {
    display: none;
  }

  .document-name {
    display: block;
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;
  }

  @media (max-width: 768px) {
    td {
      display: none;
    }

    .document-block {
      display: block;
    }
  }
</style>
