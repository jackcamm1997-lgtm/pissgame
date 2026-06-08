// Pure data — no logic. Each paper uses:
//   side:          'left' | 'right'  (which wall it sticks to)
//   wallPosition:  0–1               (0 = top of bowl, 1 = water surface)
//   widthRatio:    0–1               (fraction of inner bowl width at that depth)
//   heightPx:      pixels            (paper thickness)
//   skidmarks:     integer           (extra saturation required per mark)

export const LEVELS = [
  {
    id: 1,
    label: 'Level 1',
    bladderCapacity: 1000,
    papers: [
      { side: 'right', wallPosition: 0.42, widthRatio: 0.30, heightPx: 22, skidmarks: 0 },
    ],
  },
  {
    id: 2,
    label: 'Level 2',
    bladderCapacity: 840,
    papers: [
      { side: 'right', wallPosition: 0.32, widthRatio: 0.27, heightPx: 22, skidmarks: 0 },
      { side: 'left',  wallPosition: 0.58, widthRatio: 0.25, heightPx: 22, skidmarks: 0 },
    ],
  },
  {
    id: 3,
    label: 'Level 3',
    bladderCapacity: 760,
    papers: [
      { side: 'right', wallPosition: 0.28, widthRatio: 0.28, heightPx: 22, skidmarks: 1 },
      { side: 'left',  wallPosition: 0.50, widthRatio: 0.25, heightPx: 22, skidmarks: 0 },
      { side: 'right', wallPosition: 0.70, widthRatio: 0.24, heightPx: 22, skidmarks: 0 },
    ],
  },
  {
    id: 4,
    label: 'Level 4',
    bladderCapacity: 660,
    papers: [
      { side: 'left',  wallPosition: 0.25, widthRatio: 0.30, heightPx: 22, skidmarks: 0 },
      { side: 'right', wallPosition: 0.46, widthRatio: 0.24, heightPx: 22, skidmarks: 1 },
      { side: 'left',  wallPosition: 0.66, widthRatio: 0.26, heightPx: 22, skidmarks: 0 },
    ],
  },
  {
    id: 5,
    label: 'Level 5',
    bladderCapacity: 560,
    papers: [
      { side: 'right', wallPosition: 0.22, widthRatio: 0.28, heightPx: 22, skidmarks: 1 },
      { side: 'left',  wallPosition: 0.38, widthRatio: 0.25, heightPx: 22, skidmarks: 0 },
      { side: 'right', wallPosition: 0.56, widthRatio: 0.23, heightPx: 22, skidmarks: 1 },
      { side: 'left',  wallPosition: 0.73, widthRatio: 0.26, heightPx: 22, skidmarks: 0 },
    ],
  },
];
