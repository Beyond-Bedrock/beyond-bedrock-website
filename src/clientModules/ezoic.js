import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

function triggerShowAds() {
  if (ExecutionEnvironment.canUseDOM) {
    window.ezstandalone = window.ezstandalone || {};
    window.ezstandalone.cmd = window.ezstandalone.cmd || [];
    window.ezstandalone.cmd.push(function () {
      if (typeof window.ezstandalone.showAds === 'function') {
        window.ezstandalone.showAds({});
      }
    });
  }
}

// Queue on initial script load
if (ExecutionEnvironment.canUseDOM) {
  triggerShowAds();
}

// Trigger again on client-side route transitions (SPA navigation)
export function onRouteDidUpdate({ location, previousLocation }) {
  if (ExecutionEnvironment.canUseDOM) {
      if (previousLocation && location.pathname !== previousLocation.pathname) {
        triggerShowAds();
      }
    }
  }
