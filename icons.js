// Ikon antarmuka dan ilustrasi beranda.
const paths = [
  'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  'M8 5H5v16h14V5h-3M9 3h6v4H9zM8 13l2 2 5-5',
  'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15',
  'M9 6h12M9 12h12M9 18h12M2 5l2 2 2-3M2 11l2 2 2-3M2 17l2 2 2-3',
  'M3 3v18h18M8 16v-5M13 16V5M18 16V8',
  'M5 3h10l4 4v14H5zM14 3v6h5M9 13h6M9 17h6',
  'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  'M12 5v14M5 12h14',
  'M12 22S4 14 4 9a8 8 0 1 1 16 0q0 5-8 13M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  'M12 3L2 20H22ZM12 9v4M12 16v.1',
  'M4 12l5 5L20 6',
];
const icon = (i) =>
  '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  paths[i] +
  '"/></svg>';
paths.push(
  'M4 5h16v16H4zM8 3v4M16 3v4M4 10h16M9 15l2 2 4-4',
  'M3 12Q2 4 20 3Q22 20 8 19M3 22L15 10',
);
