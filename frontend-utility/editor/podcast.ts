export const podcastIframe = (url: string) => {
  const urlObject = url.split('/');

  switch (urlObject[2]) {
    case 'open.spotify.com':
      return `
      <iframe 
        style="border-radius:12px" 
        src="https://open.spotify.com/embed/episode/${urlObject[4]}M?utm_source=generator" 
        width="100%" 
        height="352" 
        frameBorder="0" 
        allowfullscreen="" 
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
        loading="lazy">
      </iframe>
      `;
    case 'music.apple.com':
      return `
      <iframe 
        allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write" 
        frameborder="0" 
        height="175" 
        style="width:100%;max-width:660px;overflow:hidden;background:transparent;" 
        sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation" 
        src="https://embed.music.apple.com/${url.substring(24, url.length)}">
      </iframe>
      `;
    case 'podcasts.apple.com':
      return `
        <iframe 
          allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write" 
          frameborder="0" 
          height="175" 
          style="width:100%;max-width:660px;overflow:hidden;background:transparent;" 
          sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation" 
          src="https://embed.podcasts.apple.com/${url.substring(
            27,
            url.length
          )}">
        </iframe>
      `;
    default:
      return '<div class="error">This is not a valid podcast url</div>';
  }
};
