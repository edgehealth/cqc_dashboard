// Settings for GoatCounter (assets/goatcounter.js). Loaded before it on every page.
// Counts the council, region or statement in the address (the part after #) as part
// of the page, and counts again when a visitor switches to another one.
window.goatcounter = window.goatcounter || {};
window.goatcounter.path = function (p) { return p + (location.hash.length > 1 ? location.hash : ''); };
window.addEventListener('hashchange', function () { if (window.goatcounter.count) window.goatcounter.count(); });
