(function () {
  var resolved = function () { return Promise.resolve(); };
  var sdk = {
    init: resolved,
    initWithVideoHB: resolved,
    commercialBreak: resolved,
    rewardedBreak: function () { return Promise.resolve(false); },
    getLeaderboard: resolved,
    getSharableURL: function () { return Promise.reject(new Error('Unavailable offline')); },
    getURLParam: function () { return ''; },
    captureError: function () {}
  };

  [
    'customEvent', 'displayAd', 'destroyAd', 'disableProgrammatic',
    'gameLoadingStart', 'gameLoadingFinished', 'gameInteractive', 'roundStart',
    'roundEnd', 'muteAd', 'setDebug', 'gameplayStart', 'gameplayStop',
    'gameLoadingProgress', 'happyTime', 'setPlayerAge',
    'togglePlayerAdvertisingConsent', 'logError', 'sendHighscore',
    'setDebugTouchOverlayController'
  ].forEach(function (name) { sdk[name] = function () {}; });

  window.PokiSDK = sdk;
  window.pokiSDK = sdk;
})();
