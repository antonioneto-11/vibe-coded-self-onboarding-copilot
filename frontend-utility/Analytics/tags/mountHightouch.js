export const mountHightouch = (
  externalTrackingId,
  analyticsDomain,
  apiHost
) => {
  !(function () {
    const e = (window.htevents = window.htevents || []);
    if (!e.initialize)
      if (e.invoked)
        window.console &&
          console.error &&
          console.error('Hightouch snippet included twice.');
      else {
        ((e.invoked = !0),
          (e.methods = [
            'trackSubmit',
            'trackClick',
            'trackLink',
            'trackForm',
            'pageview',
            'identify',
            'reset',
            'group',
            'track',
            'ready',
            'alias',
            'debug',
            'page',
            'once',
            'off',
            'on',
            'addSourceMiddleware',
            'addIntegrationMiddleware',
            'setAnonymousId',
            'addDestinationMiddleware',
          ]),
          (e.factory = function (t) {
            return function () {
              const n = Array.prototype.slice.call(arguments);
              return (n.unshift(t), e.push(n), e);
            };
          }));
        for (let t = 0; t < e.methods.length; t++) {
          const n = e.methods[t];
          e[n] = e.factory(n);
        }
        ((e.load = function (t, n) {
          const o = document.createElement('script');
          ((o.type = 'text/javascript'),
            (o.async = !0),
            (o.src = `https://${analyticsDomain}/browser/release/v1-latest/events.min.js`));
          const r = document.getElementsByTagName('script')[0];
          (r.parentNode.insertBefore(o, r),
            (e._loadOptions = n),
            (e._writeKey = t));
        }),
          (e.SNIPPET_VERSION = '0.0.1'),
          e.load(externalTrackingId, {apiHost}),
          e.page());
      }
  })();
};
