// Small interface icons use a shared 24-unit stroke grid.
const marks = {
  down: '<path d="m6 9 6 6 6-6"/>',
  up: '<path d="M12 20V4m-7 7 7-7 7 7"/>',
  out: '<path d="M5 19 19 5M6 5h13v13"/>',
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  menu: '<path d="M3 5h18M3 12h18M3 19h18"/>',
  close: '<path d="m5 5 14 14M5 19 19 5"/>',
  check: '<path d="m5 12 4 4 10-10"/>',
  user: '<circle cx="12" cy="7.5" r="4"/><path d="M4.5 21v-1.5a6 6 0 0 1 6-6h3a6 6 0 0 1 6 6V21"/>',
  clock: '<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.75"/>',
  calendar: '<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M3 10h18M7.5 3v4m9-4v4"/>',
  university: '<path d="M2 9h20v-1L12 2 2 8ZM5 12v6m5-6v6m4-6v6m5-6v6M2 21h20"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  slides: '<rect x="3" y="4" width="18" height="12.5" rx="1.5"/><path d="M2 4h20M12 17v4m-4 0h8M7 12l3-3 3 2 4-4"/>',
  file: '<path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zm0 0v7h7M8 13h8m-8 4h5"/>',
  code: '<path d="m6.75 6.5-5.25 5.5 5.25 5.5m10.5-11 5.25 5.5-5.25 5.5M14.5 3l-5 18"/>',
  book: '<path d="M12 6c-3-2-6-2.5-10-1.5v14c4-1 7-.5 10 1.5 3-2 6-2.5 10-1.5v-14C18 3.5 15 4 12 6zm0 0v14"/>',
  download: '<path d="M12 2v13m-5-5 5 5 5-5M3 16v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
};
function icon(name) {
  return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+marks[name]+'</svg>';
}
const emblems = {
  calendar: '<path d="M1 3h18v15H1z" fill="#fff"/><path d="M1 3h18v5H1z" fill="#ff7361"/><path fill="#b1cff4" d="M2 16h16v2H2z"/><path d="M1 3h18v15H1zm0 5h18M5 0v5m10-5v5" stroke="#183351" stroke-width="1.6" fill="none"/><path d="M4 10h2v2H4zm5 0h2v2H9zm5 0h2v2h-2zM4 14h2v2H4zm5 0h2v2H9z" fill="#38547a"/><path fill="#ed6152" d="M14 14h2v2h-2z"/>',
  assignments: '<path d="M2 2h16v13H2z" fill="#95d9ff"/><path d="M2 2h16v13H2zm-2 16h20M8 6 5 8.5 8 11m4-5 3 2.5-3 2.5" stroke="#183351" stroke-width="1.8" fill="none"/>',
  assessment: '<path d="M3 3h14v16H3z" fill="#ffe996"/><path d="M3 3h14v16H3z" fill="none" stroke="#183351" stroke-width="1.8"/><path d="M6 10l3 3 5-5" stroke="#183351" stroke-width="2" fill="none"/><path d="M7 1h6v4H7z" fill="white" stroke="#183351" stroke-width="1.8"/>',
  team: '<path d="M1 7 10 3 19 7 10 11zM4 9v6h2v2h8v-2h2V9l-6 2z" fill="#91c5ff" stroke="#183351" stroke-width="1.8"/><path d="M19 7v8" stroke="#183351" stroke-width="1.5"/>',
  resources: '<path fill="#97dfc3" stroke="#183351" stroke-width="1.6" d="M1 3h7l2 2 2-2h7v14h-7l-2 2-2-2H1zM10 5v13"/><path d="M3 6h4v2H3zm10 0h4v2h-4z" fill="white"/>'
};
function emblem(name) {
  return '<svg class="emblem" viewBox="0 0 20 20" aria-hidden="true" shape-rendering="crispEdges">'+emblems[name]+'</svg>';
}
