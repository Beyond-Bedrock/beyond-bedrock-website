import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

export function onRouteDidUpdate({ location, previousLocation }) {
  if (ExecutionEnvironment.canUseDOM) {
    if (location.pathname !== previousLocation?.pathname) {
      window.ezstandalone = window.ezstandalone || {};
      window.ezstandalone.cmd = window.ezstandalone.cmd || [];
      window.ezstandalone.cmd.push(function () {
        if (typeof window.ezstandalone.showAds === 'function') {
          window.ezstandalone.showAds();
        }
      });
    }
  }
}

