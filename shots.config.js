// Interaction states for `bun run shots`: name → { click: [selector…], focus?, target?, widths? }.
// The selectors are clicked in order on a fresh page (Playwright syntax, `:text-is()` works),
// then `focus` gets keyboard focus, then `target` is shot, or the viewport (900px high) without one. `widths` limits the state
// to some of 375 and 1280, e.g. for items that only show in the large-screen header.
// A click entry may also be `"x,y"`: a click at that viewport point, e.g. outside a popover.
module.exports = {
  // A closed standalone .details draws a hairline from its label to the caret.
  "details-closed": {
    click: [".demo-preview details[data-collapse] > summary"],
    target: ".demo-preview:has(> details[data-collapse])",
    widths: [1280],
  },
  "header-spaces": {
    click: ["#app-header li.menu-main-expand.navbar-icon > a"],
    widths: [1280],
  },
  "space-card-focus": {
    click: ["#app-header li.menu-main-expand.navbar-icon > a"],
    focus: "#spaces-mine .card-anchor",
    target: "#spaces-mine .auto-grid",
    widths: [1280],
  },
  "user-card-focus": {
    click: [],
    focus: "#demo-user-1",
    target: "#user-card .demo-preview:has(#demo-user-1)",
    widths: [1280],
  },
  "tabs-focus": {
    click: [],
    focus: "#demo-tabs > .is-active > a",
    target: "#tabs .demo-preview:has(#demo-tabs)",
    widths: [1280],
  },
  "details-menu-focus": {
    click: [],
    focus: "#menus .details-menu[open] > summary",
    target: "#menus .demo-preview:has(.details-menu[open])",
    widths: [1280],
  },
  "forms-focus": {
    click: [],
    focus: '#forms input[placeholder="Placeholder"]',
    target: '#forms .demo-preview:has([placeholder="Placeholder"])',
    widths: [1280],
  },
  "switch-focus": {
    click: [],
    focus: "#demo-switch-1",
    target: "#forms .demo-preview:has(#demo-switch-1)",
    widths: [1280],
  },
  "switch-labels": {
    click: [],
    target: "#forms .demo-preview:has(#demo-switch-labels)",
  },
  "switch-labels-on": {
    click: ["#forms .switch-with-labels .switch-paddle"],
    target: "#forms .demo-preview:has(#demo-switch-labels)",
  },
  "switch-labels-focus": {
    click: [],
    focus: "#demo-switch-labels",
    target: "#forms .demo-preview:has(#demo-switch-labels)",
    widths: [1280],
  },
  range: {
    click: [],
    target: '#forms .demo-preview:has([type="range"])',
  },
  "range-focus": {
    click: [],
    focus: '#forms [type="range"]',
    target: '#forms .demo-preview:has([type="range"])',
    widths: [1280],
  },
  "header-study": {
    click: ['#app-header a.menu-anchor:text-is("Study")'],
    widths: [1280],
  },
  "header-labs": {
    click: ['#app-header a.menu-anchor:text-is("Labs")'],
    widths: [1280],
  },
  "header-avatar": {
    click: ["#app-header li.avatar > a"],
  },
  "demo-settings": {
    click: [],
    target: "#contents .demo-index-settings",
    widths: [1280],
  },
  "demo-index-bar": {
    click: [],
    widths: [375],
  },
  "demo-index-sheet": {
    click: ["#contents summary"],
    widths: [375],
  },
  "demo-header": {
    click: [],
    target: ".feature-image.large",
  },
  "markup-open": {
    click: ["#buttons .demo-markup > summary"],
    target: "#buttons .demo-example",
  },
  "button-group-solid-focus": {
    click: [],
    focus: "#button-group .button-group:not(.hollow) > :nth-child(2)",
    target: "#button-group .demo-example",
    widths: [1280],
  },
  "button-group-hollow-focus": {
    click: [],
    focus: "#button-group .button-group.hollow > :nth-child(2)",
    target: "#button-group .demo-example:has(.hollow)",
    widths: [1280],
  },
  "icon-dots-focus": {
    click: [],
    focus: "#buttons .demo-row > .dots",
    target: "#buttons .demo-preview:has(.icon-button)",
    widths: [1280],
  },
  "icon-link-focus": {
    click: [],
    focus: "#buttons .demo-row > .icon-button",
    target: "#buttons .demo-preview:has(.icon-button)",
    widths: [1280],
  },
  "icon-close-focus": {
    click: [],
    focus: "#buttons .demo-row > .close-button",
    target: "#buttons .demo-preview:has(.icon-button)",
    widths: [1280],
  },
  "copyable-focus": {
    click: [],
    focus: "#copyable [data-copy]",
    target: "#copyable .demo-preview",
    widths: [1280],
  },
  "tooltip-rich": {
    click: [],
    focus: '[data-tooltip-content="tip-roles"]',
    widths: [1280],
  },
  "popover-open": {
    click: ['[popovertarget="demo-popover"]'],
  },
  "modal-open": {
    click: ['[data-open="demo-modal"]'],
  },
  "modal-header-open": {
    click: ['[data-open="demo-modal-header"]'],
  },
  "modal-expandable-open": {
    click: ['[data-open="demo-modal-expandable"]'],
    widths: [375],
  },
};
