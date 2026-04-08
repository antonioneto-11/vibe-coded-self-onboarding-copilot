<script lang="ts">
  import {onMount} from 'svelte';

  export let htmlContent: string = '';

  let wrapper: HTMLElement;

  onMount(() => {
    const shadow = wrapper.attachShadow({mode: 'open'});

    // Create a div element to contain the HTML content
    const contentDiv = document.createElement('div');
    contentDiv.innerHTML = htmlContent;

    // Append the content to the shadow DOM
    shadow.appendChild(contentDiv);
  });
</script>

<div bind:this={wrapper} data-testId="card-content-wrapper" />
