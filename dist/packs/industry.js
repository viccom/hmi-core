const r = [
  {
    id: "hp-centrifugal",
    title: "离心泵",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1.5%2043%2043%22%3E%0A%20%20%3Cpath%20d%3D%22M%2040%2C20%20A%2020%2C20%200%200%201%2020%2C40%2020%2C20%200%200%201%200%2C20%2020%2C20%200%200%201%2020%2C0%2020%2C20%200%200%201%2040%2C20%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2020%200%20L%2020%2040%20M%200%2020%20L%2020%200%20L%2040%2020%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1.5 43 43">
  <path d="M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 20 0 L 20 40 M 0 20 L 20 0 L 40 20" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-diaph",
    title: "隔膜泵",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1.5%2043%2043%22%3E%0A%20%20%3Cpath%20d%3D%22M%2040%2C20%20A%2020%2C20%200%200%201%2020%2C40%2020%2C20%200%200%201%200%2C20%2020%2C20%200%200%201%2020%2C0%2020%2C20%200%200%201%2040%2C20%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2020%200%20L%2040%2020%20C%2035.06%2025.95%2027.73%2029.39%2020%2029.39%20C%2012.27%2029.39%204.94%2025.95%200%2020%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1.5 43 43">
  <path d="M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 20 0 L 40 20 C 35.06 25.95 27.73 29.39 20 29.39 C 12.27 29.39 4.94 25.95 0 20 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-pumphidra",
    title: "液压泵",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1.5%2043%2043%22%3E%0A%20%20%3Cpath%20d%3D%22M%2040%2C20%20A%2020%2C20%200%200%201%2020%2C40%2020%2C20%200%200%201%200%2C20%2020%2C20%200%200%201%2020%2C0%2020%2C20%200%200%201%2040%2C20%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%200%2020%20L%2020%200%20L%2040%2020%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1.5 43 43">
  <path d="M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 0 20 L 20 0 L 40 20" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-pumpjet",
    title: "喷射泵",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1.5%2043%2043%22%3E%0A%20%20%3Cpath%20d%3D%22M%2040%2C20%20A%2020%2C20%200%200%201%2020%2C40%2020%2C20%200%200%201%200%2C20%2020%2C20%200%200%201%2020%2C0%2020%2C20%200%200%201%2040%2C20%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%200%2020%20L%2020%200%20L%2040%2020%20M%208.8%2011.2%20C%2014.87%2018.58%2014.87%2029.22%208.8%2036.6%20M%2031.2%2011.2%20C%2025.13%2018.58%2025.13%2029.22%2031.2%2036.6%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1.5 43 43">
  <path d="M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 0 20 L 20 0 L 40 20 M 8.8 11.2 C 14.87 18.58 14.87 29.22 8.8 36.6 M 31.2 11.2 C 25.13 18.58 25.13 29.22 31.2 36.6" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-pumpgear",
    title: "齿轮泵",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1.5%2043%2043%22%3E%0A%20%20%3Cpath%20d%3D%22M%2040%2C20%20A%2020%2C20%200%200%201%2020%2C40%2020%2C20%200%200%201%200%2C20%2020%2C20%200%200%201%2020%2C0%2020%2C20%200%200%201%2040%2C20%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%200%2020%20L%2020%200%20L%2040%2020%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22m%2020%2C20%20a%206%2C6%200%200%201%20-6%2C6%206%2C6%200%200%201%20-6%2C-6%206%2C6%200%200%201%206%2C-6%206%2C6%200%200%201%206%2C6%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22m%2032%2C20%20a%206%2C6%200%200%201%20-6%2C6%206%2C6%200%200%201%20-6%2C-6%206%2C6%200%200%201%206%2C-6%206%2C6%200%200%201%206%2C6%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1.5 43 43">
  <path d="M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 0 20 L 20 0 L 40 20" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m 20,20 a 6,6 0 0 1 -6,6 6,6 0 0 1 -6,-6 6,6 0 0 1 6,-6 6,6 0 0 1 6,6" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m 32,20 a 6,6 0 0 1 -6,6 6,6 0 0 1 -6,-6 6,6 0 0 1 6,-6 6,6 0 0 1 6,6" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-motor",
    title: "电机",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2.025%20-2.025%2044.05%2044.05%22%3E%0A%20%20%3Cellipse%20cx%3D%2220%22%20cy%3D%2220%22%20rx%3D%2220.5%22%20ry%3D%2220.5%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.05%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2020%2C1%2040%2C20.25%2020%2C39.5%20Z%22%20fill%3D%22var(--mt-hp-static%2C%235B6570)%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.05%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2.025 -2.025 44.05 44.05">
  <ellipse cx="20" cy="20" rx="20.5" ry="20.5" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 20,1 40,20.25 20,39.5 Z" fill="var(--mt-hp-static,#5B6570)" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-pumpturbi",
    title: "涡轮泵",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2.055%20-1.675%2080.11%2050.35%22%3E%0A%20%20%3Cpath%20d%3D%22M%20-0.38%2017.23%20L%206.67%2017.23%20L%206.67%2011.75%20L%2069.33%200%20L%2069.33%2017.23%20L%2076.38%2017.23%20L%2076.38%2029.77%20L%2069.33%2029.77%20L%2069.33%2047%20L%206.67%2035.25%20L%206.67%2029.77%20L%20-0.38%2029.77%20Z%20M%206.67%2017.23%20L%206.67%2029.77%20M%2069.33%2017.23%20L%2069.33%2029.77%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.35%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2.055 -1.675 80.11 50.35">
  <path d="M -0.38 17.23 L 6.67 17.23 L 6.67 11.75 L 69.33 0 L 69.33 17.23 L 76.38 17.23 L 76.38 29.77 L 69.33 29.77 L 69.33 47 L 6.67 35.25 L 6.67 29.77 L -0.38 29.77 Z M 6.67 17.23 L 6.67 29.77 M 69.33 17.23 L 69.33 29.77" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-pumpcentri1",
    title: "离心泵(卧式)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.229%20-1.658%2052.887%2049.657%22%3E%0A%20%20%3Cpath%20d%3D%22M%200.43%2018.66%20C%202.16%207.93%2011.02%200.07%2021.43%200%20L%2050%200%20L%2050%2014.93%20L%2041.75%2014.93%20C%2044.47%2022.91%2042.65%2031.81%2037.04%2037.93%20C%2031.43%2044.05%2022.99%2046.34%2015.24%2043.84%20C%207.49%2041.34%201.76%2034.48%200.43%2026.12%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.317%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.229 -1.658 52.887 49.657">
  <path d="M 0.43 18.66 C 2.16 7.93 11.02 0.07 21.43 0 L 50 0 L 50 14.93 L 41.75 14.93 C 44.47 22.91 42.65 31.81 37.04 37.93 C 31.43 44.05 22.99 46.34 15.24 43.84 C 7.49 41.34 1.76 34.48 0.43 26.12" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.317" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-pumpvacuum",
    title: "真空泵",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.114%20-1.614%2093.228%2047.778%22%3E%0A%20%20%3Cpath%20d%3D%22M%200.5%2020.49%20L%2013.68%2020.49%20L%2013.68%2013.35%20L%2024.68%2013.35%20C%2028.3%205.24%2036.47%200%2045.5%200%20C%2054.53%200%2062.7%205.24%2066.32%2013.35%20L%2077.32%2013.35%20L%2077.32%2020.49%20L%2090.5%2020.49%20L%2090.5%2024.06%20L%2077.32%2024.06%20L%2077.32%2031.2%20L%2066.32%2031.2%20C%2062.7%2039.31%2054.53%2044.55%2045.5%2044.55%20C%2036.47%2044.55%2028.3%2039.31%2024.68%2031.2%20L%2013.68%2031.2%20L%2013.68%2024.06%20L%200.5%2024.06%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.228%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2013.68%2020.49%20L%2013.68%2024.06%20M%2077.32%2020.49%20L%2077.32%2024.06%20M%2024.68%2031.2%20C%2022.15%2025.51%2022.15%2019.04%2024.68%2013.35%20M%2066.32%2013.35%20C%2068.85%2019.04%2068.85%2025.51%2066.32%2031.2%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.228%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.114 -1.614 93.228 47.778">
  <path d="M 0.5 20.49 L 13.68 20.49 L 13.68 13.35 L 24.68 13.35 C 28.3 5.24 36.47 0 45.5 0 C 54.53 0 62.7 5.24 66.32 13.35 L 77.32 13.35 L 77.32 20.49 L 90.5 20.49 L 90.5 24.06 L 77.32 24.06 L 77.32 31.2 L 66.32 31.2 C 62.7 39.31 54.53 44.55 45.5 44.55 C 36.47 44.55 28.3 39.31 24.68 31.2 L 13.68 31.2 L 13.68 24.06 L 0.5 24.06 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.228" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 13.68 20.49 L 13.68 24.06 M 77.32 20.49 L 77.32 24.06 M 24.68 31.2 C 22.15 25.51 22.15 19.04 24.68 13.35 M 66.32 13.35 C 68.85 19.04 68.85 25.51 66.32 31.2" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.228" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-pumpcentri2",
    title: "离心泵(立式)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.609%20-1.609%2052.788%2047.568%22%3E%0A%20%20%3Cpath%20d%3D%22M%2049.57%2017.86%20C%2047.84%207.6%2038.98%200.06%2028.57%200%20L%200%200%20L%200%2014.29%20L%208.25%2014.29%20C%205.53%2021.93%207.35%2030.45%2012.96%2036.31%20C%2018.57%2042.17%2027.01%2044.35%2034.76%2041.96%20C%2042.51%2039.57%2048.24%2033%2049.57%2025%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.218%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.609 -1.609 52.788 47.568">
  <path d="M 49.57 17.86 C 47.84 7.6 38.98 0.06 28.57 0 L 0 0 L 0 14.29 L 8.25 14.29 C 5.53 21.93 7.35 30.45 12.96 36.31 C 18.57 42.17 27.01 44.35 34.76 41.96 C 42.51 39.57 48.24 33 49.57 25" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.218" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-pumpscreew",
    title: "螺杆泵",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.375%20-1.375%20125.75%2037.75%22%3E%0A%20%20%3Cpath%20d%3D%22M%2086.46%200%20C%2082.18%203.8%2079.73%209.26%2079.73%2015%20C%2079.73%2020.74%2082.18%2026.2%2086.46%2030%20L%20116.27%2030%20C%20120.55%2026.2%20123%2020.74%20123%2015%20C%20123%209.26%20120.55%203.8%20116.27%200%20Z%20M%2074.53%2015%20L%2079.5%2015%20M%2014.91%2025%20L%2014.91%2035%20M%2059.63%2025%20L%2059.63%2035%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.75%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%200%2C5%20H%2074.529999%20V%2025%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.75%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%204.47%2015%20C%205.42%2011.35%207.57%209%209.94%209%20C%2012.31%209%2014.46%2011.35%2015.4%2015%20C%2016.35%2018.65%2018.5%2021%2020.87%2021%20C%2023.24%2021%2025.39%2018.65%2026.34%2015%20C%2027.28%2011.35%2029.43%209%2031.8%209%20C%2034.17%209%2036.32%2011.35%2037.27%2015%20C%2038.21%2018.65%2040.36%2021%2042.73%2021%20C%2045.1%2021%2047.25%2018.65%2048.2%2015%20C%2049.15%2011.35%2051.29%209%2053.66%209%20C%2056.04%209%2058.18%2011.35%2059.13%2015%20C%2060.08%2018.65%2062.22%2021%2064.6%2021%20C%2066.97%2021%2069.11%2018.65%2070.06%2015%20M%2086.46%200%20L%2086.46%2030%20M%20116.27%200%20L%20116.27%2030%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.75%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.375 -1.375 125.75 37.75">
  <path d="M 86.46 0 C 82.18 3.8 79.73 9.26 79.73 15 C 79.73 20.74 82.18 26.2 86.46 30 L 116.27 30 C 120.55 26.2 123 20.74 123 15 C 123 9.26 120.55 3.8 116.27 0 Z M 74.53 15 L 79.5 15 M 14.91 25 L 14.91 35 M 59.63 25 L 59.63 35" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 0,5 H 74.529999 V 25 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 4.47 15 C 5.42 11.35 7.57 9 9.94 9 C 12.31 9 14.46 11.35 15.4 15 C 16.35 18.65 18.5 21 20.87 21 C 23.24 21 25.39 18.65 26.34 15 C 27.28 11.35 29.43 9 31.8 9 C 34.17 9 36.32 11.35 37.27 15 C 38.21 18.65 40.36 21 42.73 21 C 45.1 21 47.25 18.65 48.2 15 C 49.15 11.35 51.29 9 53.66 9 C 56.04 9 58.18 11.35 59.13 15 C 60.08 18.65 62.22 21 64.6 21 C 66.97 21 69.11 18.65 70.06 15 M 86.46 0 L 86.46 30 M 116.27 0 L 116.27 30" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-pumpblower",
    title: "鼓风机",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.163%20-1.663%2053.327%2049.857%22%3E%0A%20%20%3Cpath%20d%3D%22M%2015.71%2037.5%20L%207.41%2046.53%20L%2048.9%2046.53%20L%2040.61%2037.5%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.327%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%200.5%200%20L%2028.16%200%20C%2037.18%200.07%2045.13%205.98%2047.81%2014.63%20C%2050.5%2023.28%2047.31%2032.68%2039.93%2037.89%20C%2032.54%2043.09%2022.65%2042.91%2015.47%2037.43%20C%208.28%2031.95%205.44%2022.43%208.45%2013.89%20L%200.5%2013.72%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.327%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2035.074673%2C20.83%20A%206.9146729%2C6.9447761%200%200%201%2028.16%2C27.774776%206.9146729%2C6.9447761%200%200%201%2021.245327%2C20.83%206.9146729%2C6.9447761%200%200%201%2028.16%2C13.885224%206.9146729%2C6.9447761%200%200%201%2035.074673%2C20.83%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.327%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.163 -1.663 53.327 49.857">
  <path d="M 15.71 37.5 L 7.41 46.53 L 48.9 46.53 L 40.61 37.5" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.327" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 0.5 0 L 28.16 0 C 37.18 0.07 45.13 5.98 47.81 14.63 C 50.5 23.28 47.31 32.68 39.93 37.89 C 32.54 43.09 22.65 42.91 15.47 37.43 C 8.28 31.95 5.44 22.43 8.45 13.89 L 0.5 13.72 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.327" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 35.074673,20.83 A 6.9146729,6.9447761 0 0 1 28.16,27.774776 6.9146729,6.9447761 0 0 1 21.245327,20.83 6.9146729,6.9447761 0 0 1 28.16,13.885224 6.9146729,6.9447761 0 0 1 35.074673,20.83" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.327" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-pumpgear2",
    title: "齿轮泵(二)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.75%20-1.75%2053.5%2083.32%22%3E%0A%20%20%3Cpath%20d%3D%22M%2013.16%2071.93%20L%206.58%2079.82%20L%2043.42%2079.82%20L%2036.75%2071.93%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2042.54%208.77%20L%2042.54%2065.79%20C%2042.54%2070.63%2034.69%2074.56%2025%2074.56%20C%2015.31%2074.56%207.46%2070.63%207.46%2065.79%20L%207.46%208.77%20C%207.46%203.93%2015.31%200%2025%200%20C%2034.69%200%2042.54%203.93%2042.54%208.77%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2039.035088%2C52.630001%20A%2014.035088%2C14.034286%200%200%201%2025%2C66.664287%2014.035088%2C14.034286%200%200%201%2010.964912%2C52.630001%2014.035088%2C14.034286%200%200%201%2025%2C38.595716%2014.035088%2C14.034286%200%200%201%2039.035088%2C52.630001%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2039.035088%2C20.17%20A%2014.035088%2C14.034286%200%200%201%2025%2C34.204286%2014.035088%2C14.034286%200%200%201%2010.964912%2C20.17%2014.035088%2C14.034286%200%200%201%2025%2C6.1357145%2014.035088%2C14.034286%200%200%201%2039.035088%2C20.17%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2050%2027.63%20L%2050%2045.17%20M%2042.54%2036.4%20L%2050%2036.4%20M%200%2028.07%20L%200%2045.61%20M%200%2036.4%20L%207.46%2036.4%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.75 -1.75 53.5 83.32">
  <path d="M 13.16 71.93 L 6.58 79.82 L 43.42 79.82 L 36.75 71.93" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 42.54 8.77 L 42.54 65.79 C 42.54 70.63 34.69 74.56 25 74.56 C 15.31 74.56 7.46 70.63 7.46 65.79 L 7.46 8.77 C 7.46 3.93 15.31 0 25 0 C 34.69 0 42.54 3.93 42.54 8.77 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 39.035088,52.630001 A 14.035088,14.034286 0 0 1 25,66.664287 14.035088,14.034286 0 0 1 10.964912,52.630001 14.035088,14.034286 0 0 1 25,38.595716 14.035088,14.034286 0 0 1 39.035088,52.630001" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 39.035088,20.17 A 14.035088,14.034286 0 0 1 25,34.204286 14.035088,14.034286 0 0 1 10.964912,20.17 14.035088,14.034286 0 0 1 25,6.1357145 14.035088,14.034286 0 0 1 39.035088,20.17" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 50 27.63 L 50 45.17 M 42.54 36.4 L 50 36.4 M 0 28.07 L 0 45.61 M 0 36.4 L 7.46 36.4" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-pumphorizo",
    title: "卧式泵",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2.555%20-2.555%2087.3%20105.11%22%3E%0A%20%20%3Cpath%20d%3D%22m%2039.73%2C70.360001%20h%202.74%20V%2079.56%20h%20-2.74%20z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%224.11%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2030.82%204.61%20C%2033.42%201.68%2037.16%200%2041.09%200%20C%2045.03%200%2048.77%201.68%2051.37%204.61%20L%2051.37%2065.93%20C%2048.77%2068.87%2045.03%2070.55%2041.1%2070.55%20C%2037.16%2070.55%2033.42%2068.87%2030.82%2065.93%20Z%20M%2071.92%2079.56%20C%2074.86%2082.15%2076.55%2085.87%2076.55%2089.78%20C%2076.55%2093.69%2074.86%2097.41%2071.92%20100%20L%2010.27%20100%20C%207.33%2097.41%205.64%2093.69%205.64%2089.78%20C%205.64%2085.87%207.33%2082.15%2010.27%2079.56%20Z%20M%2076.37%2089.78%20L%2082.19%2089.78%20M%2082.19%2082.97%20L%2082.19%2096.59%20M%200%2089.78%20L%205.82%2089.78%20M%200%2082.97%20L%200%2096.59%20M%2030.82%2065.93%20L%2051.37%2065.93%20M%2030.82%204.61%20L%2051.37%204.61%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%224.11%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2.555 -2.555 87.3 105.11">
  <path d="m 39.73,70.360001 h 2.74 V 79.56 h -2.74 z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="4.11" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 30.82 4.61 C 33.42 1.68 37.16 0 41.09 0 C 45.03 0 48.77 1.68 51.37 4.61 L 51.37 65.93 C 48.77 68.87 45.03 70.55 41.1 70.55 C 37.16 70.55 33.42 68.87 30.82 65.93 Z M 71.92 79.56 C 74.86 82.15 76.55 85.87 76.55 89.78 C 76.55 93.69 74.86 97.41 71.92 100 L 10.27 100 C 7.33 97.41 5.64 93.69 5.64 89.78 C 5.64 85.87 7.33 82.15 10.27 79.56 Z M 76.37 89.78 L 82.19 89.78 M 82.19 82.97 L 82.19 96.59 M 0 89.78 L 5.82 89.78 M 0 82.97 L 0 96.59 M 30.82 65.93 L 51.37 65.93 M 30.82 4.61 L 51.37 4.61" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="4.11" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-pumpscreew2",
    title: "螺杆泵(二)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.679%20-1.679%2053.358%2050.518%22%3E%0A%20%20%3Cpath%20d%3D%22M%208.57%2038.01%20L%200%2047.16%20L%2042.86%2047.16%20L%2034.29%2038.01%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.358%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%200.43%2017.58%20C%202.18%207.43%2011.11%200%2021.55%200%20C%2032%200%2040.93%207.43%2042.68%2017.58%20L%2050%2017.58%20L%2050%2024.63%20L%2042.68%2024.63%20C%2040.93%2034.78%2032%2042.21%2021.55%2042.21%20C%2011.11%2042.21%202.18%2034.78%200.43%2024.63%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.358%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.679 -1.679 53.358 50.518">
  <path d="M 8.57 38.01 L 0 47.16 L 42.86 47.16 L 34.29 38.01" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.358" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 0.43 17.58 C 2.18 7.43 11.11 0 21.55 0 C 32 0 40.93 7.43 42.68 17.58 L 50 17.58 L 50 24.63 L 42.68 24.63 C 40.93 34.78 32 42.21 21.55 42.21 C 11.11 42.21 2.18 34.78 0.43 24.63" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.358" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-pumpperis",
    title: "屏蔽泵",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.7%20-1.42%2051.4%2058.6%22%3E%0A%20%20%3Cpath%20d%3D%22M%209.6%2045.08%20L%200%2055.48%20L%2048%2055.48%20L%2038.4%2045.08%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22m%2048%2C25.879999%20a%2024%2C24%200%200%201%20-24%2C24%2024%2C24%200%200%201%20-24%2C-24%20A%2024%2C24%200%200%201%2024%2C1.8799992%2024%2C24%200%200%201%2048%2C25.879999%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2032%2C9.8800001%20A%208%2C8%200%200%201%2024%2C17.88%208%2C8%200%200%201%2016%2C9.8800001%20a%208%2C8%200%200%201%208%2C-8%208%2C8%200%200%201%208%2C8%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22m%2018.88%2C35.080002%20a%208%2C8%200%200%201%20-8%2C8%208%2C8%200%200%201%20-7.9999999%2C-8%208%2C8%200%200%201%207.9999999%2C-8%208%2C8%200%200%201%208%2C8%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22m%2045.119999%2C35.080002%20a%208%2C8%200%200%201%20-8%2C8%208%2C8%200%200%201%20-8%2C-8%208%2C8%200%200%201%208%2C-8%208%2C8%200%200%201%208%2C8%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2017.04%206.04%20L%203.68%2031.48%20M%2030.96%206.04%20L%2044.32%2031.48%20M%2010.88%2043.08%20L%2037.12%2043.08%20M%2016%200.28%20L%2016%209.88%20M%2032%200.28%20L%2032%209.88%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.7 -1.42 51.4 58.6">
  <path d="M 9.6 45.08 L 0 55.48 L 48 55.48 L 38.4 45.08" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m 48,25.879999 a 24,24 0 0 1 -24,24 24,24 0 0 1 -24,-24 A 24,24 0 0 1 24,1.8799992 24,24 0 0 1 48,25.879999" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 32,9.8800001 A 8,8 0 0 1 24,17.88 8,8 0 0 1 16,9.8800001 a 8,8 0 0 1 8,-8 8,8 0 0 1 8,8" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m 18.88,35.080002 a 8,8 0 0 1 -8,8 8,8 0 0 1 -7.9999999,-8 8,8 0 0 1 7.9999999,-8 8,8 0 0 1 8,8" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m 45.119999,35.080002 a 8,8 0 0 1 -8,8 8,8 0 0 1 -8,-8 8,8 0 0 1 8,-8 8,8 0 0 1 8,8" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 17.04 6.04 L 3.68 31.48 M 30.96 6.04 L 44.32 31.48 M 10.88 43.08 L 37.12 43.08 M 16 0.28 L 16 9.88 M 32 0.28 L 32 9.88" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-pumpfeed",
    title: "进料泵",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-0.8%20-1.3%2082.6%2034.6%22%3E%0A%20%20%3Cpath%20d%3D%22M%200.5%200%20L%2052.5%200%20L%2052.5%208%20L%2080.5%208%20L%2080.5%2024%20L%2052.5%2024%20L%2052.5%2032%20L%200.5%2032%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-0.8 -1.3 82.6 34.6">
  <path d="M 0.5 0 L 52.5 0 L 52.5 8 L 80.5 8 L 80.5 24 L 52.5 24 L 52.5 32 L 0.5 32 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-compvoid",
    title: "真空压缩机",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-0.5%2043%2043%22%3E%0A%20%20%3Cpath%20d%3D%22m%2010%2C3.3%2028%2C8.4%20m%20-28%2C26%2028%2C-8.4%20M%2040%2C21%20A%2020%2C20%200%200%201%2020%2C41%2020%2C20%200%200%201%200%2C21%2020%2C20%200%200%201%2020%2C1%2020%2C20%200%200%201%2040%2C21%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -0.5 43 43">
  <path d="m 10,3.3 28,8.4 m -28,26 28,-8.4 M 40,21 A 20,20 0 0 1 20,41 20,20 0 0 1 0,21 20,20 0 0 1 20,1 20,20 0 0 1 40,21 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-compfan",
    title: "风扇压缩机",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-0.5%20-1.5%2043%2043%22%3E%0A%20%20%3Cpath%20d%3D%22m%2017.41%2C14.62%20c%202.15%2C2.52%203.49%2C4.91%202.99%2C5.34%20-0.24%2C0.21%20-0.88%2C-0.07%20-1.79%2C-0.78%20-0.9%2C-0.71%20-1.99%2C-1.79%20-3.02%2C-3%20-2.15%2C-2.52%20-3.49%2C-4.91%20-2.99%2C-5.34%200.24%2C-0.21%200.88%2C0.07%201.79%2C0.78%200.9%2C0.71%201.99%2C1.79%203.02%2C3%20z%20m%20-1.83%2C9.27%20c%201.03%2C-1.22%202.11%2C-2.3%203%2C-3.02%200.9%2C-0.72%201.54%2C-1%201.78%2C-0.79%200.25%2C0.2%200.08%2C0.88%20-0.48%2C1.88%20-0.55%2C1.01%20-1.43%2C2.26%20-2.46%2C3.48%20-1.03%2C1.22%20-2.11%2C2.31%20-3%2C3.02%20-0.9%2C0.72%20-1.54%2C1%20-1.78%2C0.8%20-0.25%2C-0.21%20-0.08%2C-0.89%200.48%2C-1.89%200.55%2C-1.01%201.43%2C-2.26%202.46%2C-3.48%20z%20M%2033%2C20%20A%206%2C1.2%200%200%201%2027%2C21.2%206%2C1.2%200%200%201%2021%2C20%206%2C1.2%200%200%201%2027%2C18.8%206%2C1.2%200%200%201%2033%2C20%20M%2010.5%2C2.8%20l%2028%2C8.4%20m%20-28%2C26%2028%2C-8.4%20M%2041%2C20%20A%2020%2C20%200%200%201%2021%2C40%2020%2C20%200%200%201%201%2C20%2020%2C20%200%200%201%2021%2C0%2020%2C20%200%200%201%2041%2C20%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-0.5 -1.5 43 43">
  <path d="m 17.41,14.62 c 2.15,2.52 3.49,4.91 2.99,5.34 -0.24,0.21 -0.88,-0.07 -1.79,-0.78 -0.9,-0.71 -1.99,-1.79 -3.02,-3 -2.15,-2.52 -3.49,-4.91 -2.99,-5.34 0.24,-0.21 0.88,0.07 1.79,0.78 0.9,0.71 1.99,1.79 3.02,3 z m -1.83,9.27 c 1.03,-1.22 2.11,-2.3 3,-3.02 0.9,-0.72 1.54,-1 1.78,-0.79 0.25,0.2 0.08,0.88 -0.48,1.88 -0.55,1.01 -1.43,2.26 -2.46,3.48 -1.03,1.22 -2.11,2.31 -3,3.02 -0.9,0.72 -1.54,1 -1.78,0.8 -0.25,-0.21 -0.08,-0.89 0.48,-1.89 0.55,-1.01 1.43,-2.26 2.46,-3.48 z M 33,20 A 6,1.2 0 0 1 27,21.2 6,1.2 0 0 1 21,20 6,1.2 0 0 1 27,18.8 6,1.2 0 0 1 33,20 M 10.5,2.8 l 28,8.4 m -28,26 28,-8.4 M 41,20 A 20,20 0 0 1 21,40 20,20 0 0 1 1,20 20,20 0 0 1 21,0 20,20 0 0 1 41,20 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-comppiston",
    title: "活塞压缩机",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1.5%2043%2043%22%3E%0A%20%20%3Cpath%20d%3D%22m%2010%2C2.8%2028%2C8.4%20m%20-28%2C26%2028%2C-8.4%20M%2014%2C20%20h%2012%20m%200%2C-6%20V%2026%20M%2040%2C20%20A%2020%2C20%200%200%201%2020%2C40%2020%2C20%200%200%201%200%2C20%2020%2C20%200%200%201%2020%2C0%2020%2C20%200%200%201%2040%2C20%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1.5 43 43">
  <path d="m 10,2.8 28,8.4 m -28,26 28,-8.4 M 14,20 h 12 m 0,-6 V 26 M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-compring",
    title: "环状压缩机",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1.5%2043%2043%22%3E%0A%20%20%3Cpath%20d%3D%22M%2040%2C20%20A%2020%2C20%200%200%201%2020%2C40%2020%2C20%200%200%201%200%2C20%2020%2C20%200%200%201%2020%2C0%2020%2C20%200%200%201%2040%2C20%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22m%2028%2C20%20a%208%2C8%200%200%201%20-8%2C8%208%2C8%200%200%201%20-8%2C-8%208%2C8%200%200%201%208%2C-8%208%2C8%200%200%201%208%2C8%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2010%202.8%20L%2038%2011.2%20M%2010%2037.2%20L%2038%2028.8%20M%2013.76%209.6%20L%2015.92%2013.2%20M%2013.76%2030.4%20L%2015.92%2026.8%20M%2026.24%2030.4%20L%2024.08%2026.8%20M%2026.24%209.6%20L%2024.08%2013.2%20M%208%2020%20L%2012%2020%20M%2028%2020%20L%2032%2020%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1.5 43 43">
  <path d="M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m 28,20 a 8,8 0 0 1 -8,8 8,8 0 0 1 -8,-8 8,8 0 0 1 8,-8 8,8 0 0 1 8,8" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 10 2.8 L 38 11.2 M 10 37.2 L 38 28.8 M 13.76 9.6 L 15.92 13.2 M 13.76 30.4 L 15.92 26.8 M 26.24 30.4 L 24.08 26.8 M 26.24 9.6 L 24.08 13.2 M 8 20 L 12 20 M 28 20 L 32 20" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-compejector",
    title: "喷射器",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1.5%2043%2043%22%3E%0A%20%20%3Cpath%20d%3D%22M%2040%2C20%20A%2020%2C20%200%200%201%2020%2C40%2020%2C20%200%200%201%200%2C20%2020%2C20%200%200%201%2020%2C0%2020%2C20%200%200%201%2040%2C20%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2010%202.8%20L%2038%2011.2%20M%2010%2037.2%20L%2038%2028.8%20M%202.6%2010%20C%2010.45%2015.51%2021.11%2014.67%2028%208%20M%202.6%2030%20C%2010.45%2024.49%2021.11%2025.33%2028%2032%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1.5 43 43">
  <path d="M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 10 2.8 L 38 11.2 M 10 37.2 L 38 28.8 M 2.6 10 C 10.45 15.51 21.11 14.67 28 8 M 2.6 30 C 10.45 24.49 21.11 25.33 28 32" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-compdiaph",
    title: "隔膜压缩机",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1.5%2043%2043%22%3E%0A%20%20%3Cpath%20d%3D%22M%2040%2C20%20A%2020%2C20%200%200%201%2020%2C40%2020%2C20%200%200%201%200%2C20%2020%2C20%200%200%201%2020%2C0%2020%2C20%200%200%201%2040%2C20%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2010%202.8%20L%2038%2011.2%20M%2010%2037.2%20L%2038%2028.8%20M%2010%202.8%20C%204.82%2013.68%204.82%2026.32%2010%2037.2%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1.5 43 43">
  <path d="M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 10 2.8 L 38 11.2 M 10 37.2 L 38 28.8 M 10 2.8 C 4.82 13.68 4.82 26.32 10 37.2" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-comprotary",
    title: "旋转压缩机",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1.5%2043%2043%22%3E%0A%20%20%3Cpath%20d%3D%22M%2040%2C20%20A%2020%2C20%200%200%201%2020%2C40%2020%2C20%200%200%201%200%2C20%2020%2C20%200%200%201%2020%2C0%2020%2C20%200%200%201%2040%2C20%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2010%202.8%20L%2038%2011.2%20M%2010%2037.2%20L%2038%2028.8%20M%2012%2020%20L%2028%2020%20M%2026%2014.8%20C%2028.56%2017.79%2028.56%2022.21%2026%2025.2%20M%2014%2014.8%20C%2011.44%2017.79%2011.44%2022.21%2014%2025.2%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1.5 43 43">
  <path d="M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 10 2.8 L 38 11.2 M 10 37.2 L 38 28.8 M 12 20 L 28 20 M 26 14.8 C 28.56 17.79 28.56 22.21 26 25.2 M 14 14.8 C 11.44 17.79 11.44 22.21 14 25.2" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-compscrew",
    title: "螺杆压缩机",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1.5%2043%2043%22%3E%0A%20%20%3Cpath%20d%3D%22M%2040%2C20%20A%2020%2C20%200%200%201%2020%2C40%2020%2C20%200%200%201%200%2C20%2020%2C20%200%200%201%2020%2C0%2020%2C20%200%200%201%2040%2C20%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2010%202.8%20L%2038%2011.2%20M%2010%2037.2%20L%2038%2028.8%20M%2010%2018%20L%2012%2016%20L%2016%2020%20L%2020%2016%20L%2024%2020%20L%2028%2016%20L%2030%2018%20M%2010%2022%20L%2012%2020%20L%2016%2024%20L%2020%2020%20L%2024%2024%20L%2028%2020%20L%2030%2022%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1.5 43 43">
  <path d="M 40,20 A 20,20 0 0 1 20,40 20,20 0 0 1 0,20 20,20 0 0 1 20,0 20,20 0 0 1 40,20" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 10 2.8 L 38 11.2 M 10 37.2 L 38 28.8 M 10 18 L 12 16 L 16 20 L 20 16 L 24 20 L 28 16 L 30 18 M 10 22 L 12 20 L 16 24 L 20 20 L 24 24 L 28 20 L 30 22" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-compair",
    title: "空压机",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2.125%20-1.645%20104.25%2069.25%22%3E%0A%20%20%3Cpath%20d%3D%22M%207.79%2025.33%20L%2092.21%2025.33%20C%20100%2037.64%20100%2053.17%2092.21%2065.48%20L%207.79%2065.48%20C%200%2053.17%200%2037.64%207.79%2025.33%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223.25%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%207.9899998%2C25.33%20H%2091.809999%20V%2065.480001%20H%207.9899998%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223.25%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22m%2040.186186%2C18.639999%20a%203.9261878%2C3.8235295%200%200%201%20-3.926188%2C3.82353%203.9261878%2C3.8235295%200%200%201%20-3.926187%2C-3.82353%203.9261878%2C3.8235295%200%200%201%203.926187%2C-3.823529%203.9261878%2C3.8235295%200%200%201%203.926188%2C3.823529%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223.25%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2074.052372%2C15.77%20A%207.8523755%2C7.647059%200%200%201%2066.199997%2C23.417059%207.8523755%2C7.647059%200%200%201%2058.347621%2C15.77%207.8523755%2C7.647059%200%200%201%2066.199997%2C8.1229415%207.8523755%2C7.647059%200%200%201%2074.052372%2C15.77%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223.25%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2035.4%2014.91%20L%2064.09%208.53%20M%2036.29%2022.6%20L%2066.05%2023.49%20M%2017.12%2025.33%20L%2017.12%2021.03%20M%2012.7%2021.03%20L%2017.12%2016.25%20M%2017.12%200.48%20L%2017.12%2016.25%20M%2013.68%208.51%20L%2020.75%2014.53%20M%2014.66%205.93%20L%2020.26%2010.52%20M%2015.25%203.35%20L%2019.57%207.17%20M%2086.81%2025.33%20L%2086.81%2021.99%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223.25%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2012.7%2011.95%20L%2022.03%2021.03%20L%2012.7%2021.03%20Z%20M%2083.86%2011.95%20L%2089.75%2011.95%20L%2083.86%2021.99%20L%2089.75%2021.99%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223.25%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2.125 -1.645 104.25 69.25">
  <path d="M 7.79 25.33 L 92.21 25.33 C 100 37.64 100 53.17 92.21 65.48 L 7.79 65.48 C 0 53.17 0 37.64 7.79 25.33 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3.25" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 7.9899998,25.33 H 91.809999 V 65.480001 H 7.9899998 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3.25" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m 40.186186,18.639999 a 3.9261878,3.8235295 0 0 1 -3.926188,3.82353 3.9261878,3.8235295 0 0 1 -3.926187,-3.82353 3.9261878,3.8235295 0 0 1 3.926187,-3.823529 3.9261878,3.8235295 0 0 1 3.926188,3.823529" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3.25" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 74.052372,15.77 A 7.8523755,7.647059 0 0 1 66.199997,23.417059 7.8523755,7.647059 0 0 1 58.347621,15.77 7.8523755,7.647059 0 0 1 66.199997,8.1229415 7.8523755,7.647059 0 0 1 74.052372,15.77" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3.25" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 35.4 14.91 L 64.09 8.53 M 36.29 22.6 L 66.05 23.49 M 17.12 25.33 L 17.12 21.03 M 12.7 21.03 L 17.12 16.25 M 17.12 0.48 L 17.12 16.25 M 13.68 8.51 L 20.75 14.53 M 14.66 5.93 L 20.26 10.52 M 15.25 3.35 L 19.57 7.17 M 86.81 25.33 L 86.81 21.99" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3.25" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 12.7 11.95 L 22.03 21.03 L 12.7 21.03 Z M 83.86 11.95 L 89.75 11.95 L 83.86 21.99 L 89.75 21.99 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3.25" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-compreci",
    title: "往复压缩机",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1.52%20103%2043%22%3E%0A%20%20%3Cpath%20d%3D%22M%2014.8%2039.98%20L%2014.8%20-0.02%20L%2035.2%20-0.02%20L%2035.2%2012.98%20L%2076.02%2012.98%20L%2076.02%2039.98%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22m%200%2C22.98%20h%2014.29%20v%204%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2076.02%2022.98%20L%2089.29%2022.98%20L%2089.29%2021.48%20L%20100%2024.98%20L%2089.29%2028.48%20L%2089.29%2026.98%20L%2076.02%2026.98%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1.52 103 43">
  <path d="M 14.8 39.98 L 14.8 -0.02 L 35.2 -0.02 L 35.2 12.98 L 76.02 12.98 L 76.02 39.98 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m 0,22.98 h 14.29 v 4 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 76.02 22.98 L 89.29 22.98 L 89.29 21.48 L 100 24.98 L 89.29 28.48 L 89.29 26.98 L 76.02 26.98 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-compreci2",
    title: "往复压缩机(二)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1.5%2043%2055%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2C0%20H%2040%20V%2040%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%200%2018.4%20L%2040%2018.4%20M%200%2021.6%20L%2040%2021.6%20M%2020%2021.6%20L%2020%2052%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1.5 43 55">
  <path d="M 0,0 H 40 V 40 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 0 18.4 L 40 18.4 M 0 21.6 L 40 21.6 M 20 21.6 L 20 52" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-compsilence",
    title: "消音压缩机",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2%20-2.02%2095%2085%22%3E%0A%20%20%3Cpath%20d%3D%22M%2039.5%2074.52%20L%2035.5%2080.48%20L%2055.5%2080.48%20L%2051.5%2074.52%20M%2020.5%206%20L%2020.5%2070.55%20C%2020.5%2073.6%2016.02%2076.07%2010.5%2076.07%20C%204.98%2076.07%200.5%2073.6%200.5%2070.55%20L%200.5%206%20C%200.5%202.95%204.98%200.48%2010.5%200.48%20C%2016.02%200.48%2020.5%202.95%2020.5%206%20Z%20M%2070.5%206%20L%2070.5%2070.55%20C%2070.5%2073.6%2074.98%2076.07%2080.5%2076.07%20C%2086.02%2076.07%2090.5%2073.6%2090.5%2070.55%20L%2090.5%206%20C%2090.5%202.95%2086.02%200.48%2080.5%200.48%20C%2074.98%200.48%2070.5%202.95%2070.5%206%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2055.5%2035.79%20L%2055.5%2070.55%20C%2055.5%2073.6%2051.02%2076.07%2045.5%2076.07%20C%2039.98%2076.07%2035.5%2073.6%2035.5%2070.55%20L%2035.5%2035.79%20C%2035.5%2032.75%2039.98%2030.28%2045.5%2030.28%20C%2051.02%2030.28%2055.5%2032.75%2055.5%2035.79%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22m%2053.5%2C63.599998%20a%208%2C7.9443893%200%200%201%20-8%2C7.94439%208%2C7.9443893%200%200%201%20-8%2C-7.94439%208%2C7.9443893%200%200%201%208%2C-7.944389%208%2C7.9443893%200%200%201%208%2C7.944389%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22m%2053.5%2C43.740002%20a%208%2C7.9443893%200%200%201%20-8%2C7.944389%208%2C7.9443893%200%200%201%20-8%2C-7.944389%208%2C7.9443893%200%200%201%208%2C-7.94439%208%2C7.9443893%200%200%201%208%2C7.94439%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2020.5%2053.67%20L%2035.5%2053.67%20M%2055.5%2053.67%20L%2070.5%2053.67%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2028%2045.72%20L%2028%2061.61%20M%2063%2045.72%20L%2063%2061.61%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2 -2.02 95 85">
  <path d="M 39.5 74.52 L 35.5 80.48 L 55.5 80.48 L 51.5 74.52 M 20.5 6 L 20.5 70.55 C 20.5 73.6 16.02 76.07 10.5 76.07 C 4.98 76.07 0.5 73.6 0.5 70.55 L 0.5 6 C 0.5 2.95 4.98 0.48 10.5 0.48 C 16.02 0.48 20.5 2.95 20.5 6 Z M 70.5 6 L 70.5 70.55 C 70.5 73.6 74.98 76.07 80.5 76.07 C 86.02 76.07 90.5 73.6 90.5 70.55 L 90.5 6 C 90.5 2.95 86.02 0.48 80.5 0.48 C 74.98 0.48 70.5 2.95 70.5 6 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 55.5 35.79 L 55.5 70.55 C 55.5 73.6 51.02 76.07 45.5 76.07 C 39.98 76.07 35.5 73.6 35.5 70.55 L 35.5 35.79 C 35.5 32.75 39.98 30.28 45.5 30.28 C 51.02 30.28 55.5 32.75 55.5 35.79 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m 53.5,63.599998 a 8,7.9443893 0 0 1 -8,7.94439 8,7.9443893 0 0 1 -8,-7.94439 8,7.9443893 0 0 1 8,-7.944389 8,7.9443893 0 0 1 8,7.944389" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m 53.5,43.740002 a 8,7.9443893 0 0 1 -8,7.944389 8,7.9443893 0 0 1 -8,-7.944389 8,7.9443893 0 0 1 8,-7.94439 8,7.9443893 0 0 1 8,7.94439" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 20.5 53.67 L 35.5 53.67 M 55.5 53.67 L 70.5 53.67" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 28 45.72 L 28 61.61 M 63 45.72 L 63 61.61" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-compturbo",
    title: "透平压缩机",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2.25%20-2.25%20104.5%2074.5%22%3E%0A%20%20%3Cpath%20d%3D%22M%2065.82%202.09%20L%2089.29%202.09%20L%2089.29%200%20L%20100%204.7%20L%2089.29%209.4%20L%2089.29%207.31%20L%2070.92%207.31%20L%2070.92%2027.16%20L%2065.82%2026.12%20Z%20M%2025%2017.76%20L%2076.02%2028.21%20L%2076.02%2059.55%20L%2025%2070%20Z%20M%2019.9%2033.43%20L%2019.9%2054.33%20L%200.51%2049.1%20L%200.51%2038.66%20Z%20M%200%202.09%20L%2040.31%202.09%20L%2040.31%2020.9%20L%2035.2%2019.85%20L%2035.2%207.31%20L%200%207.31%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2019.9%2040.75%20L%2025%2040.75%20M%2019.9%2047.01%20L%2025%2047.01%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2.25 -2.25 104.5 74.5">
  <path d="M 65.82 2.09 L 89.29 2.09 L 89.29 0 L 100 4.7 L 89.29 9.4 L 89.29 7.31 L 70.92 7.31 L 70.92 27.16 L 65.82 26.12 Z M 25 17.76 L 76.02 28.21 L 76.02 59.55 L 25 70 Z M 19.9 33.43 L 19.9 54.33 L 0.51 49.1 L 0.51 38.66 Z M 0 2.09 L 40.31 2.09 L 40.31 20.9 L 35.2 19.85 L 35.2 7.31 L 0 7.31 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 19.9 40.75 L 25 40.75 M 19.9 47.01 L 25 47.01" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-comprotary2",
    title: "旋转压缩机(二)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.55%20-1.55%2045.1%2094.1%22%3E%0A%20%20%3Cpath%20d%3D%22M%207.5%2082%20L%200%2091%20L%2042%2091%20L%2034.4%2082%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.1%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2041%2010%20L%2041%2075%20C%2041%2080.52%2032.05%2085%2021%2085%20C%209.95%2085%201%2080.52%201%2075%20L%201%2010%20C%201%204.48%209.95%200%2021%200%20C%2032.05%200%2041%204.48%2041%2010%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.1%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2037%2C23%20A%2016%2C16%200%200%201%2021%2C39%2016%2C16%200%200%201%205%2C23%2016%2C16%200%200%201%2021%2C7%2016%2C16%200%200%201%2037%2C23%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.1%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2037%2C60%20A%2016%2C16%200%200%201%2021%2C76%2016%2C16%200%200%201%205%2C60%2016%2C16%200%200%201%2021%2C44%2016%2C16%200%200%201%2037%2C60%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.1%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.55 -1.55 45.1 94.1">
  <path d="M 7.5 82 L 0 91 L 42 91 L 34.4 82" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 41 10 L 41 75 C 41 80.52 32.05 85 21 85 C 9.95 85 1 80.52 1 75 L 1 10 C 1 4.48 9.95 0 21 0 C 32.05 0 41 4.48 41 10 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 37,23 A 16,16 0 0 1 21,39 16,16 0 0 1 5,23 16,16 0 0 1 21,7 16,16 0 0 1 37,23" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 37,60 A 16,16 0 0 1 21,76 16,16 0 0 1 5,60 16,16 0 0 1 21,44 16,16 0 0 1 37,60" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-compring2",
    title: "环状压缩机(二)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-2%2064%2064%22%3E%0A%20%20%3Cpath%20d%3D%22m%2060.5%2C30%20a%2030%2C30%200%200%201%20-30%2C30%2030%2C30%200%200%201%20-30%2C-30%2030%2C30%200%200%201%2030%2C-30%2030%2C30%200%200%201%2030%2C30%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2030.5%203.33%20C%2037.29%2010.93%2037.29%2022.41%2030.5%2030%20C%2023.71%2037.59%2023.71%2049.07%2030.5%2056.67%20M%2049.37%2011.13%20C%2048.8%2021.31%2040.68%2029.44%2030.5%2030%20C%2020.32%2030.56%2012.2%2038.69%2011.63%2048.87%20M%2057.17%2030%20C%2049.57%2036.79%2038.09%2036.79%2030.5%2030%20C%2022.91%2023.21%2011.43%2023.21%203.83%2030%20M%2049.37%2048.87%20C%2039.19%2048.3%2031.06%2040.18%2030.5%2030%20C%2030%2019.72%2021.78%2011.5%2011.5%2011%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22m%2032.5%2C30%20a%202%2C2%200%200%201%20-2%2C2%202%2C2%200%200%201%20-2%2C-2%202%2C2%200%200%201%202%2C-2%202%2C2%200%200%201%202%2C2%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -2 64 64">
  <path d="m 60.5,30 a 30,30 0 0 1 -30,30 30,30 0 0 1 -30,-30 30,30 0 0 1 30,-30 30,30 0 0 1 30,30" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 30.5 3.33 C 37.29 10.93 37.29 22.41 30.5 30 C 23.71 37.59 23.71 49.07 30.5 56.67 M 49.37 11.13 C 48.8 21.31 40.68 29.44 30.5 30 C 20.32 30.56 12.2 38.69 11.63 48.87 M 57.17 30 C 49.57 36.79 38.09 36.79 30.5 30 C 22.91 23.21 11.43 23.21 3.83 30 M 49.37 48.87 C 39.19 48.3 31.06 40.18 30.5 30 C 30 19.72 21.78 11.5 11.5 11" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m 32.5,30 a 2,2 0 0 1 -2,2 2,2 0 0 1 -2,-2 2,2 0 0 1 2,-2 2,2 0 0 1 2,2" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-valveax",
    title: "轴流阀",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.1%20-1.1%2042.2%2026.2%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%200%20L%2020%2012%20L%200%2024%20Z%20M%2040%200%20L%2020%2012%20L%2040%2024%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.2%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.1 -1.1 42.2 26.2">
  <path d="M 0 0 L 20 12 L 0 24 Z M 40 0 L 20 12 L 40 24 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-valvebx",
    title: "角阀",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%226.7%20-1.3%2034.6%2034.6%22%3E%0A%20%20%3Cpath%20d%3D%22M%2020%2012%20L%2040%200%20L%2040%2024%20Z%20M%2020%2012%20L%2032%2032%20L%208%2032%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="6.7 -1.3 34.6 34.6">
  <path d="M 20 12 L 40 0 L 40 24 Z M 20 12 L 32 32 L 8 32 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-valvecx",
    title: "截止阀",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.3%20-1.3%2042.6%2034.6%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%200%20L%2020%2012%20L%200%2024%20Z%20M%2040%200%20L%2020%2012%20L%2040%2024%20Z%20M%2020%2012%20L%2032%2032%20L%208%2032%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.3 -1.3 42.6 34.6">
  <path d="M 0 0 L 20 12 L 0 24 Z M 40 0 L 20 12 L 40 24 Z M 20 12 L 32 32 L 8 32 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-exchtube",
    title: "套管换热器",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1.5%2091%2043%22%3E%0A%20%20%3Cpath%20d%3D%22M%207.04%2C0%20V%2040%20M%2080.96%2C0%20V%2040%20M%207.04%2C5%20H%2080.96%20M%207.04%2C10%20H%2080.96%20M%207.04%2C15%20H%2080.96%20M%207.04%2C20%20H%2080.96%20M%207.04%2C25%20H%2080.96%20M%207.04%2C30%20H%2080.96%20M%207.04%2C35%20H%2080.96%20M%200%2C0%20H%2088%20V%2040%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1.5 91 43">
  <path d="M 7.04,0 V 40 M 80.96,0 V 40 M 7.04,5 H 80.96 M 7.04,10 H 80.96 M 7.04,15 H 80.96 M 7.04,20 H 80.96 M 7.04,25 H 80.96 M 7.04,30 H 80.96 M 7.04,35 H 80.96 M 0,0 H 88 V 40 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-agitator-prop",
    title: "推进式搅拌器",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2%20-2%2064%2090.1%22%3E%0A%20%20%3Cpath%20d%3D%22M%2030%200%20L%2030%2078.2%20M%2049.41%2071.68%20C%2052.4%2070.31%2055.93%2071.17%2057.97%2073.77%20C%2060%2076.37%2060%2080.03%2057.97%2082.64%20C%2055.93%2085.24%2052.4%2086.1%2049.41%2084.72%20L%2010.59%2071.68%20C%207.6%2070.31%204.07%2071.17%202.03%2073.77%20C%200%2076.37%200%2080.03%202.03%2082.64%20C%204.07%2085.24%207.6%2086.1%2010.59%2084.72%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2 -2 64 90.1">
  <path d="M 30 0 L 30 78.2 M 49.41 71.68 C 52.4 70.31 55.93 71.17 57.97 73.77 C 60 76.37 60 80.03 57.97 82.64 C 55.93 85.24 52.4 86.1 49.41 84.72 L 10.59 71.68 C 7.6 70.31 4.07 71.17 2.03 73.77 C 0 76.37 0 80.03 2.03 82.64 C 4.07 85.24 7.6 86.1 10.59 84.72 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-agitator-turbo",
    title: "涡轮式搅拌器",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2%20-2%2064%2091.58%22%3E%0A%20%20%3Cpath%20d%3D%22M%2030%200%20L%2030%2068.12%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%200%2C68.120003%20H%2015%20V%2087.580002%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2045%2C68.120003%20H%2060%20V%2087.580002%20H%2045%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2015%2C68.120003%20H%2030%20V%2087.580002%20H%2015%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2030%2C68.120003%20H%2045%20V%2087.580002%20H%2030%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2 -2 64 91.58">
  <path d="M 30 0 L 30 68.12" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 0,68.120003 H 15 V 87.580002 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 45,68.120003 H 60 V 87.580002 H 45 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 15,68.120003 H 30 V 87.580002 H 15 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 30,68.120003 H 45 V 87.580002 H 30 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-agitator-disc",
    title: "圆盘式搅拌器",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2%20-2%2064%2091.58%22%3E%0A%20%20%3Cpath%20d%3D%22M%2030%200%20L%2030%2077.85%20M%2015%2077.85%20L%2045%2077.85%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%200%2C68.120003%20H%2015%20V%2087.580002%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2045%2C67.790001%20H%2060%20V%2087.25%20H%2045%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2 -2 64 91.58">
  <path d="M 30 0 L 30 77.85 M 15 77.85 L 45 77.85" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 0,68.120003 H 15 V 87.580002 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 45,67.790001 H 60 V 87.25 H 45 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-agitator-paddle",
    title: "桨式搅拌器",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2%20-2.21%2064%2094%22%3E%0A%20%20%3Cpath%20d%3D%22m%200%2C59.790001%20h%2060%20v%2030%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2030%20-0.21%20L%2030%2059.79%20M%200%2089.79%20L%2030%2059.79%20L%2030%2089.79%20L%2060%2059.79%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2 -2.21 64 94">
  <path d="m 0,59.790001 h 60 v 30 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 30 -0.21 L 30 59.79 M 0 89.79 L 30 59.79 L 30 89.79 L 60 59.79" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-centrifuge1",
    title: "离心机(一)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2%20-2%2070%2064%22%3E%0A%20%20%3Cpath%20d%3D%22M%206%2C0%20H%2066%20V%2060%20H%206%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2060%206%20L%2012%206%20L%2012%2054%20L%2060%2054%20M%200%2030%20L%2060%2030%20M%2018%2030%20L%2027%2015%20L%2045%2045%20L%2054%2030%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2 -2 70 64">
  <path d="M 6,0 H 66 V 60 H 6 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 60 6 L 12 6 L 12 54 L 60 54 M 0 30 L 60 30 M 18 30 L 27 15 L 45 45 L 54 30" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-centrifuge2",
    title: "离心机(二)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2%20-2%2064%2070%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2C0%20H%2060%20V%2060%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2021%2015%20L%206%2054%20L%2054%2054%20L%2039%2015%20M%2030%2054%20L%2030%2066%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2 -2 64 70">
  <path d="M 0,0 H 60 V 60 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 21 15 L 6 54 L 54 54 L 39 15 M 30 54 L 30 66" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-centrifuge3",
    title: "离心机(三)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2%20-2%2064%2070%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2C0%20H%2060%20V%2060%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2030%2054%20L%2030%2066%20M%206%206%20L%206%2054%20L%2054%2054%20L%2054%206%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2 -2 64 70">
  <path d="M 0,0 H 60 V 60 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 30 54 L 30 66 M 6 6 L 6 54 L 54 54 L 54 6" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-centrifuge4",
    title: "离心机(四)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2%20-2%2064%2070%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2C0%20H%2060%20V%2060%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2030%206%20L%2030%2066%20M%206%2054%20L%2054%2054%20M%206%2021%20L%2030%206%20L%2054%2021%20M%206%2030%20L%2030%2015%20L%2054%2030%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2 -2 64 70">
  <path d="M 0,0 H 60 V 60 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 30 6 L 30 66 M 6 54 L 54 54 M 6 21 L 30 6 L 54 21 M 6 30 L 30 15 L 54 30" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-crusher1",
    title: "破碎机(颚式)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.7%20-1.7%2083.4%2051.4%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%200%20L%2080%200%20L%2064%2048%20L%2016%2048%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2016%200%20L%2016%2048%20M%2064%200%20L%2064%2048%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.7 -1.7 83.4 51.4">
  <path d="M 0 0 L 80 0 L 64 48 L 16 48 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 16 0 L 16 48 M 64 0 L 64 48" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-crusher2",
    title: "破碎机(圆锥)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.7%20-1.7%2083.4%2051.4%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%200%20L%2080%200%20L%2064%2048%20L%2016%2048%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2016%200%20L%2016%2048%20M%2064%200%20L%2064%2048%20M%2024%2036%20L%2032%208%20L%2048%208%20L%2056%2036%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.7 -1.7 83.4 51.4">
  <path d="M 0 0 L 80 0 L 64 48 L 16 48 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 16 0 L 16 48 M 64 0 L 64 48 M 24 36 L 32 8 L 48 8 L 56 36 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-crusher3",
    title: "破碎机(辊式)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.7%20-1.7%2083.4%2051.4%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%200%20L%2080%200%20L%2064%2048%20L%2016%2048%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2016%200%20L%2016%2048%20M%2064%200%20L%2064%2048%20M%2032%2032%20L%2048%2016%20M%2032%2016%20L%2048%2032%20M%2034.4%2013.6%20L%2029.6%2018.4%20M%2029.6%2029.6%20L%2034.4%2034.4%20M%2050.4%2029.6%20L%2045.6%2034.4%20M%2045.6%2013.6%20L%2050.4%2018.4%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.7 -1.7 83.4 51.4">
  <path d="M 0 0 L 80 0 L 64 48 L 16 48 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 16 0 L 16 48 M 64 0 L 64 48 M 32 32 L 48 16 M 32 16 L 48 32 M 34.4 13.6 L 29.6 18.4 M 29.6 29.6 L 34.4 34.4 M 50.4 29.6 L 45.6 34.4 M 45.6 13.6 L 50.4 18.4" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-crusher4",
    title: "破碎机(锤式)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.2%20-1.7%2083.4%2051.4%22%3E%0A%20%20%3Cpath%20d%3D%22M%200.5%200%20L%2080.5%200%20L%2064.5%2048%20L%2016.5%2048%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2016.5%200%20L%2016.5%2048%20M%2064.5%200%20L%2064.5%2048%20M%2024.5%208%20L%2034.9%2018.4%20M%2056.5%208%20L%2046.1%2018.4%20M%2034.9%2029.6%20L%2024.5%2040%20M%2046.1%2029.6%20L%2056.5%2040%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22m%2048.5%2C24%20a%208%2C8%200%200%201%20-8%2C8%208%2C8%200%200%201%20-8%2C-8%208%2C8%200%200%201%208%2C-8%208%2C8%200%200%201%208%2C8%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.2 -1.7 83.4 51.4">
  <path d="M 0.5 0 L 80.5 0 L 64.5 48 L 16.5 48 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 16.5 0 L 16.5 48 M 64.5 0 L 64.5 48 M 24.5 8 L 34.9 18.4 M 56.5 8 L 46.1 18.4 M 34.9 29.6 L 24.5 40 M 46.1 29.6 L 56.5 40" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m 48.5,24 a 8,8 0 0 1 -8,8 8,8 0 0 1 -8,-8 8,8 0 0 1 8,-8 8,8 0 0 1 8,8" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-crusher5",
    title: "破碎机(冲击)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.7%20-1.7%2083.4%2051.4%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%200%20L%2080%200%20L%2064%2048%20L%2016%2048%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2016%200%20L%2016%2048%20M%2064%200%20L%2064%2048%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22m%2056%2C24%20a%208%2C8%200%200%201%20-8%2C8%208%2C8%200%200%201%20-8%2C-8%208%2C8%200%200%201%208%2C-8%208%2C8%200%200%201%208%2C8%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22m%2040%2C24%20a%208%2C8%200%200%201%20-8%2C8%208%2C8%200%200%201%20-8%2C-8%208%2C8%200%200%201%208%2C-8%208%2C8%200%200%201%208%2C8%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.7 -1.7 83.4 51.4">
  <path d="M 0 0 L 80 0 L 64 48 L 16 48 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 16 0 L 16 48 M 64 0 L 64 48" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m 56,24 a 8,8 0 0 1 -8,8 8,8 0 0 1 -8,-8 8,8 0 0 1 8,-8 8,8 0 0 1 8,8" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m 40,24 a 8,8 0 0 1 -8,8 8,8 0 0 1 -8,-8 8,8 0 0 1 8,-8 8,8 0 0 1 8,8" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-crusher6",
    title: "破碎机(环锤)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.7%20-1.7%2083.4%2051.4%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%200%20L%2080%200%20L%2064%2048%20L%2016%2048%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2020%200%20L%206.4%2020%20M%2060%200%20L%2073.6%2020%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.7 -1.7 83.4 51.4">
  <path d="M 0 0 L 80 0 L 64 48 L 16 48 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 20 0 L 6.4 20 M 60 0 L 73.6 20" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-crusher7",
    title: "破碎机(选)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.2%20-1.7%2083.4%2051.4%22%3E%0A%20%20%3Cpath%20d%3D%22M%200.5%200%20L%2080.5%200%20L%2064.5%2048%20L%2016.5%2048%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2020.5%200%20L%206.9%2020%20M%2060.5%200%20L%2074.1%2020%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2040.5%2020%20L%2048.5%2020%20M%2032.5%2028%20L%2040.5%2028%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22m%2056.5%2C24%20a%2016%2C16%200%200%201%20-16%2C16%2016%2C16%200%200%201%20-16%2C-16%2016%2C16%200%200%201%2016%2C-16%2016%2C16%200%200%201%2016%2C16%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2040.5%2018%20L%2040.5%2022%20L%2034.1%2020%20Z%20M%2040.5%2026%20L%2040.5%2030%20L%2046.9%2028%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.2 -1.7 83.4 51.4">
  <path d="M 0.5 0 L 80.5 0 L 64.5 48 L 16.5 48 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 20.5 0 L 6.9 20 M 60.5 0 L 74.1 20" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 40.5 20 L 48.5 20 M 32.5 28 L 40.5 28" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m 56.5,24 a 16,16 0 0 1 -16,16 16,16 0 0 1 -16,-16 16,16 0 0 1 16,-16 16,16 0 0 1 16,16" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 40.5 18 L 40.5 22 L 34.1 20 Z M 40.5 26 L 40.5 30 L 46.9 28 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-drier1",
    title: "干燥器(滚筒)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2%20-2%2064%2088%22%3E%0A%20%20%3Cpath%20d%3D%22M%206%200%20L%2054%200%20L%2060%2015%20L%2060%2084%20L%200%2084%20L%200%2015%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2 -2 64 88">
  <path d="M 6 0 L 54 0 L 60 15 L 60 84 L 0 84 L 0 15 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-drier2",
    title: "干燥器(箱式)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2%20-2%2064%2088%22%3E%0A%20%20%3Cpath%20d%3D%22M%206%200%20L%2054%200%20L%2060%2015%20L%2060%2084%20L%200%2084%20L%200%2015%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2019.8%2015.24%20C%2025.94%2011.01%2034.06%2011.01%2040.2%2015.24%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2042%2C30%20A%2012%2C12%200%200%201%2030%2C42%2012%2C12%200%200%201%2018%2C30%2012%2C12%200%200%201%2030%2C18%2012%2C12%200%200%201%2042%2C30%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2 -2 64 88">
  <path d="M 6 0 L 54 0 L 60 15 L 60 84 L 0 84 L 0 15 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 19.8 15.24 C 25.94 11.01 34.06 11.01 40.2 15.24" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 42,30 A 12,12 0 0 1 30,42 12,12 0 0 1 18,30 12,12 0 0 1 30,18 12,12 0 0 1 42,30" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-drier3",
    title: "干燥器(喷雾)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2%20-2%2064%2088%22%3E%0A%20%20%3Cpath%20d%3D%22M%206%200%20L%2054%200%20L%2060%2015%20L%2060%2084%20L%200%2084%20L%200%2015%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%200%2024%20L%2060%2024%20M%200%2042%20L%2060%2042%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2015.3%2C30%20A%200.30000001%2C0.30000001%200%200%201%2015%2C30.3%200.30000001%2C0.30000001%200%200%201%2014.7%2C30%200.30000001%2C0.30000001%200%200%201%2015%2C29.7%200.30000001%2C0.30000001%200%200%201%2015.3%2C30%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%207.8%2C36%20A%200.30000001%2C0.30000001%200%200%201%207.5%2C36.3%200.30000001%2C0.30000001%200%200%201%207.2%2C36%200.30000001%2C0.30000001%200%200%201%207.5%2C35.7%200.30000001%2C0.30000001%200%200%201%207.8%2C36%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2022.8%2C36%20A%200.30000001%2C0.30000001%200%200%201%2022.5%2C36.3%200.30000001%2C0.30000001%200%200%201%2022.2%2C36%200.30000001%2C0.30000001%200%200%201%2022.5%2C35.7%200.30000001%2C0.30000001%200%200%201%2022.8%2C36%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2030.3%2C30%20A%200.30000001%2C0.30000001%200%200%201%2030%2C30.3%200.30000001%2C0.30000001%200%200%201%2029.7%2C30%200.30000001%2C0.30000001%200%200%201%2030%2C29.7%200.30000001%2C0.30000001%200%200%201%2030.3%2C30%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2037.8%2C36%20A%200.30000001%2C0.30000001%200%200%201%2037.5%2C36.3%200.30000001%2C0.30000001%200%200%201%2037.2%2C36%200.30000001%2C0.30000001%200%200%201%2037.5%2C35.7%200.30000001%2C0.30000001%200%200%201%2037.8%2C36%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2045.3%2C30%20A%200.30000001%2C0.30000001%200%200%201%2045%2C30.3%200.30000001%2C0.30000001%200%200%201%2044.7%2C30%200.30000001%2C0.30000001%200%200%201%2045%2C29.7%200.30000001%2C0.30000001%200%200%201%2045.3%2C30%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2052.8%2C36%20A%200.30000001%2C0.30000001%200%200%201%2052.5%2C36.3%200.30000001%2C0.30000001%200%200%201%2052.2%2C36%200.30000001%2C0.30000001%200%200%201%2052.5%2C35.7%200.30000001%2C0.30000001%200%200%201%2052.8%2C36%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2 -2 64 88">
  <path d="M 6 0 L 54 0 L 60 15 L 60 84 L 0 84 L 0 15 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 0 24 L 60 24 M 0 42 L 60 42" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 15.3,30 A 0.30000001,0.30000001 0 0 1 15,30.3 0.30000001,0.30000001 0 0 1 14.7,30 0.30000001,0.30000001 0 0 1 15,29.7 0.30000001,0.30000001 0 0 1 15.3,30" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 7.8,36 A 0.30000001,0.30000001 0 0 1 7.5,36.3 0.30000001,0.30000001 0 0 1 7.2,36 0.30000001,0.30000001 0 0 1 7.5,35.7 0.30000001,0.30000001 0 0 1 7.8,36" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 22.8,36 A 0.30000001,0.30000001 0 0 1 22.5,36.3 0.30000001,0.30000001 0 0 1 22.2,36 0.30000001,0.30000001 0 0 1 22.5,35.7 0.30000001,0.30000001 0 0 1 22.8,36" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 30.3,30 A 0.30000001,0.30000001 0 0 1 30,30.3 0.30000001,0.30000001 0 0 1 29.7,30 0.30000001,0.30000001 0 0 1 30,29.7 0.30000001,0.30000001 0 0 1 30.3,30" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 37.8,36 A 0.30000001,0.30000001 0 0 1 37.5,36.3 0.30000001,0.30000001 0 0 1 37.2,36 0.30000001,0.30000001 0 0 1 37.5,35.7 0.30000001,0.30000001 0 0 1 37.8,36" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 45.3,30 A 0.30000001,0.30000001 0 0 1 45,30.3 0.30000001,0.30000001 0 0 1 44.7,30 0.30000001,0.30000001 0 0 1 45,29.7 0.30000001,0.30000001 0 0 1 45.3,30" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 52.8,36 A 0.30000001,0.30000001 0 0 1 52.5,36.3 0.30000001,0.30000001 0 0 1 52.2,36 0.30000001,0.30000001 0 0 1 52.5,35.7 0.30000001,0.30000001 0 0 1 52.8,36" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-drier4",
    title: "干燥器(流化床)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2%20-2%2064%2088%22%3E%0A%20%20%3Cpath%20d%3D%22M%206%200%20L%2054%200%20L%2060%2015%20L%2060%2084%20L%200%2084%20L%200%2015%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22m%2054%2C27%20a%206%2C6%200%200%201%20-6%2C6%206%2C6%200%200%201%20-6%2C-6%206%2C6%200%200%201%206%2C-6%206%2C6%200%200%201%206%2C6%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22m%2018%2C27%20a%206%2C6%200%200%201%20-6%2C6%206%2C6%200%200%201%20-6%2C-6%206%2C6%200%200%201%206%2C-6%206%2C6%200%200%201%206%2C6%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2012%2021%20L%2048%2021%20M%2012%2033%20L%2048%2033%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2 -2 64 88">
  <path d="M 6 0 L 54 0 L 60 15 L 60 84 L 0 84 L 0 15 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m 54,27 a 6,6 0 0 1 -6,6 6,6 0 0 1 -6,-6 6,6 0 0 1 6,-6 6,6 0 0 1 6,6" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m 18,27 a 6,6 0 0 1 -6,6 6,6 0 0 1 -6,-6 6,6 0 0 1 6,-6 6,6 0 0 1 6,6" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 12 21 L 48 21 M 12 33 L 48 33" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-drier5",
    title: "干燥器(选)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2%20-2%2064%2088%22%3E%0A%20%20%3Cpath%20d%3D%22M%206%200%20L%2054%200%20L%2060%2015%20L%2060%2084%20L%200%2084%20L%200%2015%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2030%200%20L%2030%2042%20M%2015%2042%20L%2045%2042%20M%2015%2024%20L%2045%2024%20M%2039%2033%20L%2060%2033%20M%2021%2033%20L%200%2033%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2 -2 64 88">
  <path d="M 6 0 L 54 0 L 60 15 L 60 84 L 0 84 L 0 15 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 30 0 L 30 42 M 15 42 L 45 42 M 15 24 L 45 24 M 39 33 L 60 33 M 21 33 L 0 33" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-nozzle",
    title: "喷嘴",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1.5%2083%2043%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2040%20L%2040%200%20L%2080%2040%20M%2040%200%20L%2040%2040%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1.5 83 43">
  <path d="M 0 40 L 40 0 L 80 40 M 40 0 L 40 40" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-nozzle2",
    title: "喷嘴(二)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2062%2022%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%200%20L%2035%200%20L%2035%2010%20M%2010%2020%20L%2035%2010%20L%2060%2020%20M%2025%2020%20L%2035%2010%20L%2045%2020%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 62 22">
  <path d="M 0 0 L 35 0 L 35 10 M 10 20 L 35 10 L 60 20 M 25 20 L 35 10 L 45 20" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-feeder",
    title: "给料机",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.79%202.41%2063.58%2055.18%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2030%20L%2060%2030%20M%2045.48%204.2%20L%2014.52%2055.8%20M%2014.52%204.2%20L%2045.48%2055.8%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.58%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%200%2030%20L%2060%2030%20M%2045.48%204.2%20L%2014.52%2055.8%20M%2014.52%204.2%20L%2045.48%2055.8%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.58%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22m%2033%2C30%20a%203%2C3%200%200%201%20-3%2C3%203%2C3%200%200%201%20-3%2C-3%203%2C3%200%200%201%203%2C-3%203%2C3%200%200%201%203%2C3%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.58%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.79 2.41 63.58 55.18">
  <path d="M 0 30 L 60 30 M 45.48 4.2 L 14.52 55.8 M 14.52 4.2 L 45.48 55.8" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.58" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 0 30 L 60 30 M 45.48 4.2 L 14.52 55.8 M 14.52 4.2 L 45.48 55.8" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.58" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m 33,30 a 3,3 0 0 1 -3,3 3,3 0 0 1 -3,-3 3,3 0 0 1 3,-3 3,3 0 0 1 3,3" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.58" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-feeder2",
    title: "给料机(二)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-2%2064%2064%22%3E%0A%20%20%3Cpath%20d%3D%22m%2060.5%2C30%20a%2030%2C30%200%200%201%20-30%2C30%2030%2C30%200%200%201%20-30%2C-30%2030%2C30%200%200%201%2030%2C-30%2030%2C30%200%200%201%2030%2C30%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%206.5%2012%20L%2054.5%2012%20L%206.5%2048%20L%2054.5%2048%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -2 64 64">
  <path d="m 60.5,30 a 30,30 0 0 1 -30,30 30,30 0 0 1 -30,-30 30,30 0 0 1 30,-30 30,30 0 0 1 30,30" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 6.5 12 L 54.5 12 L 6.5 48 L 54.5 48" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-feeder3",
    title: "给料机(三)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.75%20-1.75%20303.5%2053.5%22%3E%0A%20%20%3Cpath%20d%3D%22M%2080%200%20C%2080%2022.09%2062.09%2040%2040%2040%20C%2017.91%2040%200%2022.09%200%200%20L%20300%200%20C%20300%2022.09%20282.09%2040%20260%2040%20C%20237.91%2040%20220%2022.09%20220%200%20Z%20M%20150%201%20L%20180%2050%20L%20120%2050%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.75 -1.75 303.5 53.5">
  <path d="M 80 0 C 80 22.09 62.09 40 40 40 C 17.91 40 0 22.09 0 0 L 300 0 C 300 22.09 282.09 40 260 40 C 237.91 40 220 22.09 220 0 Z M 150 1 L 180 50 L 120 50 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-exchheat",
    title: "加热器",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1.5%2073%2043%22%3E%0A%20%20%3Cpath%20d%3D%22M%2070%2C0%200%2C40%20M%200%2C0%20H%2070%20V%2040%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1.5 73 43">
  <path d="M 70,0 0,40 M 0,0 H 70 V 40 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-filter2",
    title: "过滤器(一)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.75%20-1.75%2053.5%20103.5%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2C0%20H%2050%20V%20100%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%200%2020%20L%2050%2020%20M%200%2070%20L%2025%2099.5%20L%2050%2070%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.75 -1.75 53.5 103.5">
  <path d="M 0,0 H 50 V 100 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 0 20 L 50 20 M 0 70 L 25 99.5 L 50 70" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-filter3",
    title: "过滤器(二)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.75%20-1.75%20103.5%2053.5%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2C0%20H%20100%20V%2050%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2010%2010%20L%2010%2040%20M%2030%2010%20L%2030%2040%20M%2050%2010%20L%2050%2040%20M%2070%2010%20L%2070%2040%20M%2090%2010%20L%2090%2040%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2020%200%20L%2020%2050%20M%2040%200%20L%2040%2050%20M%2060%200%20L%2060%2050%20M%2080%200%20L%2080%2050%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.75 -1.75 103.5 53.5">
  <path d="M 0,0 H 100 V 50 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 10 10 L 10 40 M 30 10 L 30 40 M 50 10 L 50 40 M 70 10 L 70 40 M 90 10 L 90 40" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 20 0 L 20 50 M 40 0 L 40 50 M 60 0 L 60 50 M 80 0 L 80 50" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-fitting1",
    title: "管件(法兰)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.823%20-1.823%2056.648%2056.648%22%3E%0A%20%20%3Cpath%20d%3D%22M%2050.497713%2C25.25%20A%2025.247713%2C25.247713%200%200%201%2025.25%2C50.497713%2025.247713%2C25.247713%200%200%201%200.00228691%2C25.25%2025.247713%2C25.247713%200%200%201%2025.25%2C0.00228691%2025.247713%2C25.247713%200%200%201%2050.497713%2C25.25%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.65%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2043.12%207.37%20C%2053%2017.24%2053%2033.25%2043.12%2043.12%20C%2033.25%2053%2017.24%2053%207.37%2043.12%20Z%22%20fill%3D%22var(--mt-hp-static%2C%235B6570)%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.65%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.823 -1.823 56.648 56.648">
  <path d="M 50.497713,25.25 A 25.247713,25.247713 0 0 1 25.25,50.497713 25.247713,25.247713 0 0 1 0.00228691,25.25 25.247713,25.247713 0 0 1 25.25,0.00228691 25.247713,25.247713 0 0 1 50.497713,25.25" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.65" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 43.12 7.37 C 53 17.24 53 33.25 43.12 43.12 C 33.25 53 17.24 53 7.37 43.12 Z" fill="var(--mt-hp-static,#5B6570)" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.65" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-fitting2",
    title: "管件(弯头)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1.45%2053.5%2074.9%22%3E%0A%20%20%3Cpath%20d%3D%22M%200.25%2025.29%20L%2043.11%200.3%20L%2043.11%2071.7%20L%200.25%2046.71%20Z%20M%2050.25%2036%20L%2043.11%2036%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1.45 53.5 74.9">
  <path d="M 0.25 25.29 L 43.11 0.3 L 43.11 71.7 L 0.25 46.71 Z M 50.25 36 L 43.11 36" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-fitting3",
    title: "管件(三通)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1.2%2043%2083%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2C0.30000001%20H%2040%20V%2080.3%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%200%2C0.30000001%20H%2040%20V%2080.3%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2020%200.3%20L%2020%2080.3%20M%200%2020.3%20L%2040%2020.3%20M%200%2040.3%20L%2040%2040.3%20M%200%2060.3%20L%2040%2060.3%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1.2 43 83">
  <path d="M 0,0.30000001 H 40 V 80.3 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 0,0.30000001 H 40 V 80.3 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 20 0.3 L 20 80.3 M 0 20.3 L 40 20.3 M 0 40.3 L 40 40.3 M 0 60.3 L 40 60.3" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-fitting4",
    title: "管件(四通)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1%2083%2043%22%3E%0A%20%20%3Cpath%20d%3D%22m%200%2C0.5%20h%2040%20v%2040%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2040%2010.5%20L%2080%200.5%20L%2080%2040.5%20L%2040%2030.5%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1 83 43">
  <path d="m 0,0.5 h 40 v 40 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 40 10.5 L 80 0.5 L 80 40.5 L 40 30.5 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-fitting5",
    title: "管件(变径)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.75%20-1.45%2053.5%20103.5%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2C0.30000001%20H%2050%20V%20100.3%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2010%200.3%20L%2010%2020.3%20C%2026.57%2020.3%2040%2033.73%2040%2050.3%20C%2040%2066.87%2026.57%2080.3%2010%2080.3%20L%2010%20100.3%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.75 -1.45 53.5 103.5">
  <path d="M 0,0.30000001 H 50 V 100.3 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 10 0.3 L 10 20.3 C 26.57 20.3 40 33.73 40 50.3 C 40 66.87 26.57 80.3 10 80.3 L 10 100.3" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-fitting6",
    title: "管件(堵头)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.93%20-1.93%2083.86%2061.06%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2C0%20H%2080%20V%2057.200001%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.86%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2020%2028.6%20L%2020%2057.2%20M%2040%200%20L%2040%2028.6%20M%2060%2028.6%20L%2060%2057.2%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.86%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.93 -1.93 83.86 61.06">
  <path d="M 0,0 H 80 V 57.200001 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.86" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 20 28.6 L 20 57.2 M 40 0 L 40 28.6 M 60 28.6 L 60 57.2" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.86" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-fitting7",
    title: "管件(选一)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.31%20-1.9%2053%2043%22%3E%0A%20%20%3Cpath%20d%3D%22M%200.19%20-0.4%20C%2016.06%206.88%2034.32%206.88%2050.19%20-0.4%20L%2050.19%2039.6%20C%2034.32%2032.32%2016.06%2032.32%200.19%2039.6%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.31 -1.9 53 43">
  <path d="M 0.19 -0.4 C 16.06 6.88 34.32 6.88 50.19 -0.4 L 50.19 39.6 C 34.32 32.32 16.06 32.32 0.19 39.6 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-fitting8",
    title: "管件(选二)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.75%20-2.15%2053.5%2053.5%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%20-0.4%20L%200%2049.6%20L%2050%2049.6%20L%2050%20-0.4%20L%2025%2014.6%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.75 -2.15 53.5 53.5">
  <path d="M 0 -0.4 L 0 49.6 L 50 49.6 L 50 -0.4 L 25 14.6 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-fitting9",
    title: "管件(选三)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.125%20-1.325%2052.25%2027.25%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%20-0.2%20C%206.79%204.13%2027.32%207.01%2050%206.8%20L%2050%2017.8%20C%2027.32%2017.59%206.79%2020.47%200%2024.8%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.25%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.125 -1.325 52.25 27.25">
  <path d="M 0 -0.2 C 6.79 4.13 27.32 7.01 50 6.8 L 50 17.8 C 27.32 17.59 6.79 20.47 0 24.8 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-fitting10",
    title: "管件(选四)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.25%20-1.25%2078.5%2053.5%22%3E%0A%20%20%3Cpath%20d%3D%22M%2037%204.5%20L%200.5%2025.5%20L%2037%2046.5%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22m%2075.5%2C25.5%20a%2025%2C25%200%200%201%20-25%2C25%2025%2C25%200%200%201%20-25%2C-25%2025%2C25%200%200%201%2025%2C-25%2025%2C25%200%200%201%2025%2C25%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.25 -1.25 78.5 53.5">
  <path d="M 37 4.5 L 0.5 25.5 L 37 46.5" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m 75.5,25.5 a 25,25 0 0 1 -25,25 25,25 0 0 1 -25,-25 25,25 0 0 1 25,-25 25,25 0 0 1 25,25" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-fitting11",
    title: "管件(选五)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.25%20-1.25%2052.5%2032.5%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2C0%20H%2050%20V%2030%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2025%2C15%20A%2012.5%2C12.5%200%200%201%2012.5%2C27.5%2012.5%2C12.5%200%200%201%200%2C15%2012.5%2C12.5%200%200%201%2012.5%2C2.5%2012.5%2C12.5%200%200%201%2025%2C15%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2050%2C15%20A%2012.5%2C12.5%200%200%201%2037.5%2C27.5%2012.5%2C12.5%200%200%201%2025%2C15%2012.5%2C12.5%200%200%201%2037.5%2C2.5%2012.5%2C12.5%200%200%201%2050%2C15%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.25 -1.25 52.5 32.5">
  <path d="M 0,0 H 50 V 30 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 25,15 A 12.5,12.5 0 0 1 12.5,27.5 12.5,12.5 0 0 1 0,15 12.5,12.5 0 0 1 12.5,2.5 12.5,12.5 0 0 1 25,15" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 50,15 A 12.5,12.5 0 0 1 37.5,27.5 12.5,12.5 0 0 1 25,15 12.5,12.5 0 0 1 37.5,2.5 12.5,12.5 0 0 1 50,15" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-fitting12",
    title: "管件(选六)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.75%20-2.15%2053.5%2053.5%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2C-0.40000001%20H%2050%20V%2049.6%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%200%2049.6%20L%2025%2039.6%20L%2050%2049.6%20M%200%2019.6%20L%2025%2029.6%20L%2050%2019.6%20M%2025%2029.6%20L%2025%20-0.4%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.75 -2.15 53.5 53.5">
  <path d="M 0,-0.40000001 H 50 V 49.6 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 0 49.6 L 25 39.6 L 50 49.6 M 0 19.6 L 25 29.6 L 50 19.6 M 25 29.6 L 25 -0.4" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-fitting13",
    title: "管件(选七)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-0.75%20-1.25%20182.5%2032.5%22%3E%0A%20%20%3Cpath%20d%3D%22M%200.5%2015%20C%200.5%206.72%207.22%200%2015.5%200%20C%2023.78%200%2030.5%206.72%2030.5%2015%20C%2030.5%2023.28%2037.22%2030%2045.5%2030%20C%2053.78%2030%2060.5%2023.28%2060.5%2015%20C%2060.5%206.72%2067.22%200%2075.5%200%20C%2083.78%200%2090.5%206.72%2090.5%2015%20C%2090.5%2023.28%2097.22%2030%20105.5%2030%20C%20113.78%2030%20120.5%2023.28%20120.5%2015%20C%20120.5%206.72%20127.22%200%20135.5%200%20C%20143.78%200%20150.5%206.72%20150.5%2015%20C%20150.5%2023.28%20157.22%2030%20165.5%2030%20C%20173.78%2030%20180.5%2023.28%20180.5%2015%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-0.75 -1.25 182.5 32.5">
  <path d="M 0.5 15 C 0.5 6.72 7.22 0 15.5 0 C 23.78 0 30.5 6.72 30.5 15 C 30.5 23.28 37.22 30 45.5 30 C 53.78 30 60.5 23.28 60.5 15 C 60.5 6.72 67.22 0 75.5 0 C 83.78 0 90.5 6.72 90.5 15 C 90.5 23.28 97.22 30 105.5 30 C 113.78 30 120.5 23.28 120.5 15 C 120.5 6.72 127.22 0 135.5 0 C 143.78 0 150.5 6.72 150.5 15 C 150.5 23.28 157.22 30 165.5 30 C 173.78 30 180.5 23.28 180.5 15" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-misc1",
    title: "辅件(一)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2.5%20-2.5%2085%2085%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2C60%20H%2080%20V%2080%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%208%2060%20L%2040%200%20L%2072%2060%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2020%2060%20L%2040%2024%20L%2060%2060%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2.5 -2.5 85 85">
  <path d="M 0,60 H 80 V 80 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 8 60 L 40 0 L 72 60 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 20 60 L 40 24 L 60 60" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-misc2",
    title: "辅件(二)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2%20-2%2064%2079%22%3E%0A%20%20%3Cpath%20d%3D%22M%2060%200%20L%2060%2045%20C%2060%2061.57%2046.57%2075%2030%2075%20C%2013.43%2075%200%2061.57%200%2045%20L%200%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2032.32%2045.48%20C%2032.3%2051.69%2031.29%2056.72%2030.05%2056.72%20C%2029.45%2056.73%2028.88%2055.54%2028.46%2053.43%20C%2028.04%2051.32%2027.81%2048.46%2027.82%2045.47%20C%2027.82%2042.48%2028.07%2039.62%2028.5%2037.51%20C%2028.92%2035.4%2029.5%2034.22%2030.1%2034.22%20C%2031.34%2034.24%2032.33%2039.27%2032.32%2045.48%20Z%20M%2040.2%2028.45%20C%2035.47%2032.48%2030.98%2034.98%2030.17%2034.04%20C%2029.37%2033.09%2032.55%2029.06%2037.28%2025.04%20C%2042.01%2021.01%2046.5%2018.51%2047.31%2019.45%20C%2048.11%2020.4%2044.93%2024.43%2040.2%2028.45%20Z%20M%2022.82%2024.99%20C%2027.55%2028.99%2030.74%2033.01%2029.95%2033.97%20C%2029.57%2034.43%2028.3%2034.1%2026.41%2033.06%20C%2024.53%2032.02%2022.19%2030.35%2019.91%2028.42%20C%2017.63%2026.5%2015.6%2024.47%2014.26%2022.78%20C%2012.92%2021.1%2012.39%2019.9%2012.77%2019.44%20C%2013.58%2018.5%2018.08%2020.98%2022.82%2024.99%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2 -2 64 79">
  <path d="M 60 0 L 60 45 C 60 61.57 46.57 75 30 75 C 13.43 75 0 61.57 0 45 L 0 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 32.32 45.48 C 32.3 51.69 31.29 56.72 30.05 56.72 C 29.45 56.73 28.88 55.54 28.46 53.43 C 28.04 51.32 27.81 48.46 27.82 45.47 C 27.82 42.48 28.07 39.62 28.5 37.51 C 28.92 35.4 29.5 34.22 30.1 34.22 C 31.34 34.24 32.33 39.27 32.32 45.48 Z M 40.2 28.45 C 35.47 32.48 30.98 34.98 30.17 34.04 C 29.37 33.09 32.55 29.06 37.28 25.04 C 42.01 21.01 46.5 18.51 47.31 19.45 C 48.11 20.4 44.93 24.43 40.2 28.45 Z M 22.82 24.99 C 27.55 28.99 30.74 33.01 29.95 33.97 C 29.57 34.43 28.3 34.1 26.41 33.06 C 24.53 32.02 22.19 30.35 19.91 28.42 C 17.63 26.5 15.6 24.47 14.26 22.78 C 12.92 21.1 12.39 19.9 12.77 19.44 C 13.58 18.5 18.08 20.98 22.82 24.99 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-misc3",
    title: "辅件(三)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2%20-2%2064%20104%22%3E%0A%20%20%3Cpath%20d%3D%22M%2010%20100%20L%2020%200%20L%2040%200%20L%2050%20100%20Z%20M%200%20100%20L%2060%20100%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2 -2 64 104">
  <path d="M 10 100 L 20 0 L 40 0 L 50 100 Z M 0 100 L 60 100" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-misc4",
    title: "辅件(四)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-0.5%2072%2022%22%3E%0A%20%20%3Cpath%20d%3D%22m%200%2C0.5%20h%2070%20v%2020%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2010%2014.5%20L%2060%206.5%20C%2062.21%206.5%2064%208.29%2064%2010.5%20C%2064%2012.71%2062.21%2014.5%2060%2014.5%20L%2010%206.5%20C%207.79%206.5%206%208.29%206%2010.5%20C%206%2012.71%207.79%2014.5%2010%2014.5%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -0.5 72 22">
  <path d="m 0,0.5 h 70 v 20 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 10 14.5 L 60 6.5 C 62.21 6.5 64 8.29 64 10.5 C 64 12.71 62.21 14.5 60 14.5 L 10 6.5 C 7.79 6.5 6 8.29 6 10.5 C 6 12.71 7.79 14.5 10 14.5 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-misc5",
    title: "辅件(五)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2.5%20-2%2085%20105%22%3E%0A%20%20%3Cpath%20d%3D%22M%2015%20100.5%20L%200%2085.5%20L%200%200.5%20L%2080%200.5%20L%2080%2085.5%20L%2065%20100.5%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2010%200.5%20L%2010%2080.5%20L%2020%2090.5%20L%2060%2090.5%20L%2070%2080.5%20L%2070%200.5%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2.5 -2 85 105">
  <path d="M 15 100.5 L 0 85.5 L 0 0.5 L 80 0.5 L 80 85.5 L 65 100.5 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 10 0.5 L 10 80.5 L 20 90.5 L 60 90.5 L 70 80.5 L 70 0.5" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-misc6",
    title: "辅件(六)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2.75%20-2.25%2095.5%20105.5%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%20100.5%20L%200%2083.83%20L%2022.5%200.5%20L%2067.5%200.5%20L%2090%2083.83%20L%2090%20100.5%20Z%20M%2090%2083.83%20L%200%2083.83%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%224.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2.75 -2.25 95.5 105.5">
  <path d="M 0 100.5 L 0 83.83 L 22.5 0.5 L 67.5 0.5 L 90 83.83 L 90 100.5 Z M 90 83.83 L 0 83.83" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-misc7",
    title: "辅件(七)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2%20-2%20124%2064%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2060%20L%200%200%20L%207.5%200%20L%207.5%2052%20L%2056.25%2052%20L%2056.25%200%20L%2063.75%200%20L%2063.75%2052%20L%20112.5%2052%20L%20112.5%200%20L%20120%200%20L%20120%2060%20Z%20M%200%204%20L%203.75%200%20M%200%2012%20L%207.5%204%20M%200%2020%20L%207.5%2012%20M%200%2028%20L%207.5%2020%20M%200%2036%20L%207.5%2028%20M%200%2044%20L%207.5%2036%20M%2030%2060%20L%2037.5%2052%20M%200%2052%20L%207.5%2044%20M%200%2060%20L%207.5%2052%20M%207.5%2060%20L%2015%2052%20M%2015%2060%20L%2022.5%2052%20M%2022.5%2060%20L%2030%2052%20M%2037.5%2060%20L%2045%2052%20M%2045%2060%20L%2052.5%2052%20M%2052.5%2060%20L%2063.75%2048%20M%2060%2060%20L%2067.5%2052%20M%2067.5%2060%20L%2075%2052%20M%2082.5%2060%20L%2090%2052%20M%2090%2060%20L%2097.5%2052%20M%2097.5%2060%20L%20105%2052%20M%20105%2060%20L%20120%2044%20M%20112.5%2060%20L%20120%2052%20M%20112.5%2044%20L%20120%2036%20M%20112.5%2036%20L%20120%2028%20M%20112.5%2028%20L%20120%2020%20M%20112.5%2020%20L%20120%2012%20M%20112.5%2012%20L%20120%204%20M%20112.5%204%20L%20116.25%200%20M%2075%2060%20L%2082.5%2052%20M%2056.25%2048%20L%2063.75%2040%20M%2056.25%2040%20L%2063.75%2032%20M%2056.25%2032%20L%2063.75%2024%20M%2056.25%2024%20L%2063.75%2016%20M%2056.25%2016%20L%2063.75%208%20M%2056.25%208%20L%2063.75%200%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2 -2 124 64">
  <path d="M 0 60 L 0 0 L 7.5 0 L 7.5 52 L 56.25 52 L 56.25 0 L 63.75 0 L 63.75 52 L 112.5 52 L 112.5 0 L 120 0 L 120 60 Z M 0 4 L 3.75 0 M 0 12 L 7.5 4 M 0 20 L 7.5 12 M 0 28 L 7.5 20 M 0 36 L 7.5 28 M 0 44 L 7.5 36 M 30 60 L 37.5 52 M 0 52 L 7.5 44 M 0 60 L 7.5 52 M 7.5 60 L 15 52 M 15 60 L 22.5 52 M 22.5 60 L 30 52 M 37.5 60 L 45 52 M 45 60 L 52.5 52 M 52.5 60 L 63.75 48 M 60 60 L 67.5 52 M 67.5 60 L 75 52 M 82.5 60 L 90 52 M 90 60 L 97.5 52 M 97.5 60 L 105 52 M 105 60 L 120 44 M 112.5 60 L 120 52 M 112.5 44 L 120 36 M 112.5 36 L 120 28 M 112.5 28 L 120 20 M 112.5 20 L 120 12 M 112.5 12 L 120 4 M 112.5 4 L 116.25 0 M 75 60 L 82.5 52 M 56.25 48 L 63.75 40 M 56.25 40 L 63.75 32 M 56.25 32 L 63.75 24 M 56.25 24 L 63.75 16 M 56.25 16 L 63.75 8 M 56.25 8 L 63.75 0" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-misc8",
    title: "辅件(八)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.81%20-2%20124%2064%22%3E%0A%20%20%3Cpath%20d%3D%22M%200.19%200%20L%207.69%200%20L%207.69%2052%20L%20112.69%2052%20L%20112.69%200%20L%20120.19%200%20L%20120.19%2060%20L%200.19%2060%20Z%20M%200.19%204%20L%203.94%200%20M%200.19%2012%20L%207.69%204%20M%200.19%2020%20L%207.69%2012%20M%200.19%2028%20L%207.69%2020%20M%200.19%2036%20L%207.69%2028%20M%200.19%2044%20L%207.69%2036%20M%2030.19%2060%20L%2037.69%2052%20M%200.19%2052%20L%207.69%2044%20M%200.19%2060%20L%207.69%2052%20M%207.69%2060%20L%2015.19%2052%20M%2015.19%2060%20L%2022.69%2052%20M%2022.69%2060%20L%2030.19%2052%20M%2037.69%2060%20L%2045.19%2052%20M%2045.19%2060%20L%2052.69%2052%20M%2052.69%2060%20L%2060.19%2052%20M%2060.19%2060%20L%2067.69%2052%20M%2067.69%2060%20L%2075.19%2052%20M%2082.69%2060%20L%2090.19%2052%20M%2090.19%2060%20L%2097.69%2052%20M%2097.69%2060%20L%20105.19%2052%20M%20105.19%2060%20L%20120.19%2044%20M%20112.69%2060%20L%20120.19%2052%20M%20112.69%2044%20L%20120.19%2036%20M%20112.69%2036%20L%20120.19%2028%20M%20112.69%2028%20L%20120.19%2020%20M%20112.69%2020%20L%20120.19%2012%20M%20112.69%2012%20L%20120.19%204%20M%20112.69%204%20L%20116.44%200%20M%2075.19%2060%20L%2082.69%2052%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.81 -2 124 64">
  <path d="M 0.19 0 L 7.69 0 L 7.69 52 L 112.69 52 L 112.69 0 L 120.19 0 L 120.19 60 L 0.19 60 Z M 0.19 4 L 3.94 0 M 0.19 12 L 7.69 4 M 0.19 20 L 7.69 12 M 0.19 28 L 7.69 20 M 0.19 36 L 7.69 28 M 0.19 44 L 7.69 36 M 30.19 60 L 37.69 52 M 0.19 52 L 7.69 44 M 0.19 60 L 7.69 52 M 7.69 60 L 15.19 52 M 15.19 60 L 22.69 52 M 22.69 60 L 30.19 52 M 37.69 60 L 45.19 52 M 45.19 60 L 52.69 52 M 52.69 60 L 60.19 52 M 60.19 60 L 67.69 52 M 67.69 60 L 75.19 52 M 82.69 60 L 90.19 52 M 90.19 60 L 97.69 52 M 97.69 60 L 105.19 52 M 105.19 60 L 120.19 44 M 112.69 60 L 120.19 52 M 112.69 44 L 120.19 36 M 112.69 36 L 120.19 28 M 112.69 28 L 120.19 20 M 112.69 20 L 120.19 12 M 112.69 12 L 120.19 4 M 112.69 4 L 116.44 0 M 75.19 60 L 82.69 52" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-tank1",
    title: "贮罐(立式)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1.75%20104%2064%22%3E%0A%20%20%3Cpath%20d%3D%22M%200.5%200.25%20L%2080.5%200.25%20L%2090.5%2020.25%20L%20100.5%2020.25%20L%20100.5%2040.25%20L%2090.5%2040.25%20L%2080.5%2060.25%20L%200.5%2060.25%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1.75 104 64">
  <path d="M 0.5 0.25 L 80.5 0.25 L 90.5 20.25 L 100.5 20.25 L 100.5 40.25 L 90.5 40.25 L 80.5 60.25 L 0.5 60.25 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-tank2",
    title: "贮罐(卧式)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.876%20-1.946%2098.772%2058.792%22%3E%0A%20%20%3Cpath%20d%3D%22M%2087.34%2014.93%20C%2091.57%2014.93%2095.01%2023.88%2095.01%2034.93%20C%2095.02%2045.97%2091.59%2054.93%2087.36%2054.93%20L%207.68%2054.97%20C%203.45%2054.97%200.01%2046.02%200.01%2034.97%20C%200%2023.93%203.43%2014.97%207.66%2014.97%20L%2052.48%2014.94%20L%2052.47%204.94%20C%2052.47%202.18%2056.93%20-0.06%2062.43%20-0.07%20C%2067.93%20-0.07%2072.39%202.17%2072.39%204.93%20L%2072.4%2014.93%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.752%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.876 -1.946 98.772 58.792">
  <path d="M 87.34 14.93 C 91.57 14.93 95.01 23.88 95.01 34.93 C 95.02 45.97 91.59 54.93 87.36 54.93 L 7.68 54.97 C 3.45 54.97 0.01 46.02 0.01 34.97 C 0 23.93 3.43 14.97 7.66 14.97 L 52.48 14.94 L 52.47 4.94 C 52.47 2.18 56.93 -0.06 62.43 -0.07 C 67.93 -0.07 72.39 2.17 72.39 4.93 L 72.4 14.93 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.752" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-tank3",
    title: "贮罐(球罐)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2%20-1.25%2053.5%20100.5%22%3E%0A%20%20%3Cpath%20d%3D%22M%209.75%2015.42%20C%209.75%207.18%2016.47%200.5%2024.75%200.5%20C%2033.03%200.5%2039.75%207.18%2039.75%2015.42%20L%2039.75%2040.29%20L%2049.75%2050.24%20L%2049.75%2085.06%20C%2049.75%2091.93%2038.56%2097.5%2024.75%2097.5%20C%2010.94%2097.5%20-0.25%2091.93%20-0.25%2085.06%20L%20-0.25%2050.49%20L%209.75%2040.29%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2 -1.25 53.5 100.5">
  <path d="M 9.75 15.42 C 9.75 7.18 16.47 0.5 24.75 0.5 C 33.03 0.5 39.75 7.18 39.75 15.42 L 39.75 40.29 L 49.75 50.24 L 49.75 85.06 C 49.75 91.93 38.56 97.5 24.75 97.5 C 10.94 97.5 -0.25 91.93 -0.25 85.06 L -0.25 50.49 L 9.75 40.29 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-tank4",
    title: "贮罐(锥顶)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.75%20-1.75%2053.5%20123.5%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2015%20C%200%206.72%2011.19%200%2025%200%20C%2038.81%200%2050%206.72%2050%2015%20L%2050%20105%20C%2050%20113.28%2038.81%20120%2025%20120%20C%2011.19%20120%200%20113.28%200%20105%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.75 -1.75 53.5 123.5">
  <path d="M 0 15 C 0 6.72 11.19 0 25 0 C 38.81 0 50 6.72 50 15 L 50 105 C 50 113.28 38.81 120 25 120 C 11.19 120 0 113.28 0 105 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-tank5",
    title: "贮罐(浮顶)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1%2043%2098%22%3E%0A%20%20%3Cpath%20d%3D%22M%2040%208.16%20L%2040%2087.84%20C%2040%2092.07%2031.05%2095.5%2020%2095.5%20C%208.95%2095.5%200%2092.07%200%2087.84%20L%200%208.16%20C%200%203.93%208.95%200.5%2020%200.5%20C%2031.05%200.5%2040%203.93%2040%208.16%20Z%20M%200%208.16%20L%2040%208.16%20M%200%2087.84%20L%2040%2087.84%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1 43 98">
  <path d="M 40 8.16 L 40 87.84 C 40 92.07 31.05 95.5 20 95.5 C 8.95 95.5 0 92.07 0 87.84 L 0 8.16 C 0 3.93 8.95 0.5 20 0.5 C 31.05 0.5 40 3.93 40 8.16 Z M 0 8.16 L 40 8.16 M 0 87.84 L 40 87.84" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-tank6",
    title: "贮罐(选一)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2.875%20-2.875%20105.75%20100.75%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2C25.34%20H%20100%20V%2095.000004%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%224.75%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%200%2025.34%20C%2028.47%200%2071.53%200%20100%2025.34%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%224.75%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2.875 -2.875 105.75 100.75">
  <path d="M 0,25.34 H 100 V 95.000004 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="4.75" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 0 25.34 C 28.47 0 71.53 0 100 25.34 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="4.75" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-tank7",
    title: "贮罐(选二)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2.75%20-2.75%20105.5%2095.5%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2020%20L%200%2090%20L%20100%2090%20L%20100%2020%20L%2050%200%20Z%20M%200%2020%20L%20100%2020%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%224.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2.75 -2.75 105.5 95.5">
  <path d="M 0 20 L 0 90 L 100 90 L 100 20 L 50 0 Z M 0 20 L 100 20" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-tank8",
    title: "贮罐(选三)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2.137%203.172%2069.775%2099.655%22%3E%0A%20%20%3Cpath%20d%3D%22M%2053%2023%20L%2061.5%2023%20M%2061.5%2013%20L%2061.5%2033%20M%2065.5%2013%20L%2065.5%2033%20M%2013%2083%20L%204.5%2083%20M%204.5%2073%20L%204.5%2093%20M%200%2073%20L%200%2093%20M%2053%2013%20L%2053%2093%20C%2053%2097.25%2044.05%20100.69%2033%20100.69%20C%2021.95%20100.69%2013%2097.25%2013%2093%20L%2013%2013%20C%2013%208.75%2021.95%205.31%2033%205.31%20C%2044.05%205.31%2053%208.75%2053%2013%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223.275%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2.137 3.172 69.775 99.655">
  <path d="M 53 23 L 61.5 23 M 61.5 13 L 61.5 33 M 65.5 13 L 65.5 33 M 13 83 L 4.5 83 M 4.5 73 L 4.5 93 M 0 73 L 0 93 M 53 13 L 53 93 C 53 97.25 44.05 100.69 33 100.69 C 21.95 100.69 13 97.25 13 93 L 13 13 C 13 8.75 21.95 5.31 33 5.31 C 44.05 5.31 53 8.75 53 13 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3.275" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-tank9",
    title: "贮罐(选四)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-3.375%20-2.875%20161.75%20121.75%22%3E%0A%20%20%3Cpath%20d%3D%22M%20147.39%2012.95%20C%20151.6%2012.95%20155%2021.86%20155%2032.86%20C%20155%2043.86%20151.6%2052.77%20147.39%2052.77%20L%2018.8%2052.77%20C%2014.59%2052.77%2011.19%2043.86%2011.19%2032.86%20C%2011.19%2021.86%2014.59%2012.95%2018.8%2012.95%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%225.75%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%20147.39%2072.69%20C%20151.6%2072.69%20155%2081.6%20155%2092.6%20C%20155%20103.6%20151.6%20112.51%20147.39%20112.51%20L%2018.8%20112.51%20C%2014.59%20112.51%2011.19%20103.6%2011.19%2092.6%20C%2011.19%2081.6%2014.59%2072.69%2018.8%2072.69%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%225.75%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%203.96%2079.66%20L%2012.86%2079.66%20M%203.96%20105.54%20L%2012.86%20105.54%20M%203.96%2069.7%20L%203.96%2089.61%20M%200%2069.7%20L%200%2089.61%20M%203.96%2095.59%20L%203.96%20115.5%20M%200%2095.59%20L%200%20115.5%20M%20137.5%2012.95%20L%20137.5%204.48%20M%20127.61%204.48%20L%20147.39%204.48%20M%20127.61%200.5%20L%20147.39%200.5%20M%2028.69%2012.95%20L%2028.69%204.48%20M%2018.8%204.48%20L%2038.58%204.48%20M%2018.8%200.5%20L%2038.58%200.5%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%225.75%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22m%2033.630001%2C52.77%20h%209.89%20v%2019.91%20h%20-9.89%20z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%225.75%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22m%20117.72%2C52.77%20h%209.89%20v%2019.91%20h%20-9.89%20z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%225.75%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-3.375 -2.875 161.75 121.75">
  <path d="M 147.39 12.95 C 151.6 12.95 155 21.86 155 32.86 C 155 43.86 151.6 52.77 147.39 52.77 L 18.8 52.77 C 14.59 52.77 11.19 43.86 11.19 32.86 C 11.19 21.86 14.59 12.95 18.8 12.95 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="5.75" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 147.39 72.69 C 151.6 72.69 155 81.6 155 92.6 C 155 103.6 151.6 112.51 147.39 112.51 L 18.8 112.51 C 14.59 112.51 11.19 103.6 11.19 92.6 C 11.19 81.6 14.59 72.69 18.8 72.69 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="5.75" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 3.96 79.66 L 12.86 79.66 M 3.96 105.54 L 12.86 105.54 M 3.96 69.7 L 3.96 89.61 M 0 69.7 L 0 89.61 M 3.96 95.59 L 3.96 115.5 M 0 95.59 L 0 115.5 M 137.5 12.95 L 137.5 4.48 M 127.61 4.48 L 147.39 4.48 M 127.61 0.5 L 147.39 0.5 M 28.69 12.95 L 28.69 4.48 M 18.8 4.48 L 38.58 4.48 M 18.8 0.5 L 38.58 0.5" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="5.75" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m 33.630001,52.77 h 9.89 v 19.91 h -9.89 z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="5.75" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m 117.72,52.77 h 9.89 v 19.91 h -9.89 z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="5.75" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-exchanger1",
    title: "换热器(一)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.25%20-1.25%20102.5%2032.5%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2C0%20H%20100%20V%2030%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2015%200%20L%2015%2030%20M%2085%200%20L%2085%2030%20M%2085%207.5%20L%2015%207.5%20M%2085%2015%20L%2015%2015%20M%2085%2022.5%20L%2015%2022.5%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.25 -1.25 102.5 32.5">
  <path d="M 0,0 H 100 V 30 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 15 0 L 15 30 M 85 0 L 85 30 M 85 7.5 L 15 7.5 M 85 15 L 15 15 M 85 22.5 L 15 22.5" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-exchanger2",
    title: "换热器(二)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.25%20-0.75%20102.5%2032.5%22%3E%0A%20%20%3Cpath%20d%3D%22m%200%2C0.5%20h%20100%20v%2030%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2015%200.5%20L%2015%2030.5%20M%2085%200.5%20L%2085%2030.5%20M%2026%2010.5%20L%2026%2020.5%20M%2042%2010.5%20L%2042%2020.5%20M%2058%2010.5%20L%2058%2020.5%20M%2074%2010.5%20L%2074%2020.5%20M%2066%2010.5%20L%2066%2020.5%20M%2050%2010.5%20L%2050%2020.5%20M%2034%2010.5%20L%2034%2020.5%20M%2015.12%2015.5%20L%2085%2015.5%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.25 -0.75 102.5 32.5">
  <path d="m 0,0.5 h 100 v 30 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 15 0.5 L 15 30.5 M 85 0.5 L 85 30.5 M 26 10.5 L 26 20.5 M 42 10.5 L 42 20.5 M 58 10.5 L 58 20.5 M 74 10.5 L 74 20.5 M 66 10.5 L 66 20.5 M 50 10.5 L 50 20.5 M 34 10.5 L 34 20.5 M 15.12 15.5 L 85 15.5" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-exchanger3",
    title: "换热器(三)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.25%20-0.75%2092.5%2032.5%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2030.5%20L%2015%2030.5%20L%2015%2024.5%20L%2075%2024.5%20L%2075%2030.5%20L%2090%2030.5%20L%2090%200.5%20L%2075%200.5%20L%2075%206.5%20L%2015%206.5%20L%2015%200.5%20L%200%200.5%20Z%20M%2015%206.5%20L%2015%2024.5%20M%2075%206.5%20L%2075%2024.5%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.25 -0.75 92.5 32.5">
  <path d="M 0 30.5 L 15 30.5 L 15 24.5 L 75 24.5 L 75 30.5 L 90 30.5 L 90 0.5 L 75 0.5 L 75 6.5 L 15 6.5 L 15 0.5 L 0 0.5 Z M 15 6.5 L 15 24.5 M 75 6.5 L 75 24.5" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-exchanger4",
    title: "换热器(四)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.25%20-0.75%2093.5%2032.5%22%3E%0A%20%20%3Cpath%20d%3D%22M%2014.88%2024.5%20L%2014.88%2030.5%20L%200%2030.5%20L%200%200.5%20L%2014.88%200.5%20L%2014.88%206.5%20L%2084.31%206.5%20C%2088%206.5%2091%2010.53%2091%2015.5%20C%2091%2020.47%2088%2024.5%2084.31%2024.5%20L%2014.88%2024.5%20Z%20M%2014.88%206.5%20L%2014.88%2024.5%20M%200%2015.5%20L%2014.88%2015.5%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.25 -0.75 93.5 32.5">
  <path d="M 14.88 24.5 L 14.88 30.5 L 0 30.5 L 0 0.5 L 14.88 0.5 L 14.88 6.5 L 84.31 6.5 C 88 6.5 91 10.53 91 15.5 C 91 20.47 88 24.5 84.31 24.5 L 14.88 24.5 Z M 14.88 6.5 L 14.88 24.5 M 0 15.5 L 14.88 15.5" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-exchanger5",
    title: "换热器(五)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.325%20-1.325%2093.65%2035.65%22%3E%0A%20%20%3Cpath%20d%3D%22M%204.48%2015%20L%2016.41%2015%20L%2016.41%2030%20L%204.48%2030%20C%202%2030%200%2026.64%200%2022.5%20C%200%2018.36%202%2015%204.48%2015%20M%2019.39%2015%20L%2026.36%2015%20L%2041.27%200%20L%2086.03%200%20C%2088.77%200%2091%206.72%2091%2015%20C%2091%2023.28%2088.77%2030%2086.03%2030%20L%2019.39%2030%20Z%20M%204.48%2015%20L%204.48%2030%20M%2041.27%200%20L%2041.27%2030%20M%2086.03%200%20L%2086.03%2030%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.65%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22m%2016.41%2C12%20h%202.98%20v%2021%20h%20-2.98%20z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.65%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.325 -1.325 93.65 35.65">
  <path d="M 4.48 15 L 16.41 15 L 16.41 30 L 4.48 30 C 2 30 0 26.64 0 22.5 C 0 18.36 2 15 4.48 15 M 19.39 15 L 26.36 15 L 41.27 0 L 86.03 0 C 88.77 0 91 6.72 91 15 C 91 23.28 88.77 30 86.03 30 L 19.39 30 Z M 4.48 15 L 4.48 30 M 41.27 0 L 41.27 30 M 86.03 0 L 86.03 30" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="m 16.41,12 h 2.98 v 21 h -2.98 z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-exchanger6",
    title: "换热器(六)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2.5%20-2.5%2085%20125%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2010%20L%2080%2010%20L%2080%2080%20L%2040%20120%20L%200%2080%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2025%2030%20L%2025%2095%20M%2055%2030%20L%2055%2095%20M%2025%2040%20L%2055%2040%20M%2025%2085%20L%2055%2085%20M%2040%200%20L%2040%2040%20M%200%2030%20L%2015%2030%20L%2015%2095%20M%2080%2030%20L%2065%2030%20L%2065%2095%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2.5 -2.5 85 125">
  <path d="M 0 10 L 80 10 L 80 80 L 40 120 L 0 80 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 25 30 L 25 95 M 55 30 L 55 95 M 25 40 L 55 40 M 25 85 L 55 85 M 40 0 L 40 40 M 0 30 L 15 30 L 15 95 M 80 30 L 65 30 L 65 95" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-exchanger7",
    title: "换热器(七)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.25%20-0.75%20102.5%2032.5%22%3E%0A%20%20%3Cpath%20d%3D%22M%203%2010.5%20L%2020%2010.5%20C%2020%204.98%2024.48%200.5%2030%200.5%20L%2070%200.5%20C%2075.52%200.5%2080%204.98%2080%2010.5%20L%2097%2010.5%20L%2097%2020.5%20L%2080%2020.5%20C%2080%2026.02%2075.52%2030.5%2070%2030.5%20L%2030%2030.5%20C%2024.48%2030.5%2020%2026.02%2020%2020.5%20L%203%2020.5%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%200%205.5%20L%200%2025.5%20M%203%205.5%20L%203%2025.5%20M%20100%205.5%20L%20100%2025.5%20M%2097%205.5%20L%2097%2025.5%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.25 -0.75 102.5 32.5">
  <path d="M 3 10.5 L 20 10.5 C 20 4.98 24.48 0.5 30 0.5 L 70 0.5 C 75.52 0.5 80 4.98 80 10.5 L 97 10.5 L 97 20.5 L 80 20.5 C 80 26.02 75.52 30.5 70 30.5 L 30 30.5 C 24.48 30.5 20 26.02 20 20.5 L 3 20.5 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 0 5.5 L 0 25.5 M 3 5.5 L 3 25.5 M 100 5.5 L 100 25.5 M 97 5.5 L 97 25.5" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-exchanger8",
    title: "换热器(八)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1.5%20103%2043%22%3E%0A%20%20%3Cpath%20d%3D%22M%2020%200%20L%2080%200%20L%2088.5%2020%20L%2080%2040%20L%2020%2040%20L%2011.5%2020%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%200%2010%20L%200%2030%20M%203%2010%20L%203%2030%20M%203%2020%20L%2011.5%2020%20M%20100%2010%20L%20100%2030%20M%2097%2010%20L%2097%2030%20M%2097%2020%20L%2088.5%2020%20M%2020%200%20L%2020%2040%20M%2030%200%20L%2030%2040%20M%2040%200%20L%2040%2040%20M%2050%200%20L%2050%2040%20M%2060%200%20L%2060%2040%20M%2070%200%20L%2070%2040%20M%2080%200%20L%2080%2040%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1.5 103 43">
  <path d="M 20 0 L 80 0 L 88.5 20 L 80 40 L 20 40 L 11.5 20 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 0 10 L 0 30 M 3 10 L 3 30 M 3 20 L 11.5 20 M 100 10 L 100 30 M 97 10 L 97 30 M 97 20 L 88.5 20 M 20 0 L 20 40 M 30 0 L 30 40 M 40 0 L 40 40 M 50 0 L 50 40 M 60 0 L 60 40 M 70 0 L 70 40 M 80 0 L 80 40" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-exchanger9",
    title: "换热器(九)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1.5%20103%2043%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2C0%20H%20100%20V%2040%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%208%200%20L%208%2040%20M%2092%200%20L%2092%2040%20M%208%205%20L%2092%205%20M%208%2010%20L%2092%2010%20M%208%2015%20L%2092%2015%20M%208%2020%20L%2092%2020%20M%208%2025%20L%2092%2025%20M%208%2030%20L%2092%2030%20M%208%2035%20L%2092%2035%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1.5 103 43">
  <path d="M 0,0 H 100 V 40 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 8 0 L 8 40 M 92 0 L 92 40 M 8 5 L 92 5 M 8 10 L 92 10 M 8 15 L 92 15 M 8 20 L 92 20 M 8 25 L 92 25 M 8 30 L 92 30 M 8 35 L 92 35" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-exchfilter",
    title: "过滤式换热器",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-2.25%20-2.25%2074.5%2074.5%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2C0%2070%2C70%20M%2014%2C0%2070%2C56%20M%2028%2C0%2070%2C42%20M%2042%2C0%2070%2C28%20M%2056%2C0%2070%2C14%20M%200%2C14%2056%2C70%20M%200%2C28%2042%2C70%20M%200%2C42%2028%2C70%20M%200%2C56%2014%2C70%20M%200%2C14%2014%2C0%20M%200%2C28%2028%2C0%20M%200%2C42%2042%2C0%20M%200%2C56%2056%2C0%20M%200%2C70%2070%2C0%20M%2070%2C14%2014%2C70%20M%2028%2C70%2070%2C28%20M%2070%2C42%2042%2C70%20M%2056%2C70%2070%2C56%20M%200%2C0%20H%2070%20V%2070%20H%200%20Z%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%223.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-2.25 -2.25 74.5 74.5">
  <path d="M 0,0 70,70 M 14,0 70,56 M 28,0 70,42 M 42,0 70,28 M 56,0 70,14 M 0,14 56,70 M 0,28 42,70 M 0,42 28,70 M 0,56 14,70 M 0,14 14,0 M 0,28 28,0 M 0,42 42,0 M 0,56 56,0 M 0,70 70,0 M 70,14 14,70 M 28,70 70,28 M 70,42 42,70 M 56,70 70,56 M 0,0 H 70 V 70 H 0 Z" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-pipi1",
    title: "管段(一)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.375%20-1.379%2052.75%2037.754%22%3E%0A%20%20%3Cpath%20d%3D%22M%2035%2C10.29%20A%2010%2C10.294118%200%200%201%2025%2C20.584118%2010%2C10.294118%200%200%201%2015%2C10.29%2010%2C10.294118%200%200%201%2025%2C-0.00411797%2010%2C10.294118%200%200%201%2035%2C10.29%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.75%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%200%2010.29%20L%2050%2010.29%20M%2050%200%20L%2050%2020.59%20M%200%200%20L%200%2020.59%20M%2040%2035%20L%2050%2026.25%20M%2045%2030.88%20L%2032.2%2017.5%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.75%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.375 -1.379 52.75 37.754">
  <path d="M 35,10.29 A 10,10.294118 0 0 1 25,20.584118 10,10.294118 0 0 1 15,10.29 10,10.294118 0 0 1 25,-0.00411797 10,10.294118 0 0 1 35,10.29" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 0 10.29 L 50 10.29 M 50 0 L 50 20.59 M 0 0 L 0 20.59 M 40 35 L 50 26.25 M 45 30.88 L 32.2 17.5" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-pipi2",
    title: "管段(二)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.5%20-1.5%2053%2043%22%3E%0A%20%20%3Cpath%20d%3D%22M%2035%2C30%20A%2010%2C10%200%200%201%2025%2C40%2010%2C10%200%200%201%2015%2C30%2010%2C10%200%200%201%2025%2C20%2010%2C10%200%200%201%2035%2C30%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2035%2C10%20A%2010%2C10%200%200%201%2025%2C20%2010%2C10%200%200%201%2015%2C10%2010%2C10%200%200%201%2025%2C0%2010%2C10%200%200%201%2035%2C10%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%200%2020%20L%2050%2020%20M%2050%2010%20L%2050%2030%20M%200%2010%20L%200%2030%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.5 -1.5 53 43">
  <path d="M 35,30 A 10,10 0 0 1 25,40 10,10 0 0 1 15,30 10,10 0 0 1 25,20 10,10 0 0 1 35,30" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 35,10 A 10,10 0 0 1 25,20 10,10 0 0 1 15,10 10,10 0 0 1 25,0 10,10 0 0 1 35,10" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 0 20 L 50 20 M 50 10 L 50 30 M 0 10 L 0 30" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-pipi3",
    title: "管段(三)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.375%20-0.875%2052.75%2037.75%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%2010.79%20L%2050%2010.79%20M%2050%200.5%20L%2050%2021.09%20M%200%200.5%20L%200%2021.09%20M%2025%2010.79%20L%2045%2031.38%20M%2040%2035.5%20L%2050%2026.75%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.75%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.375 -0.875 52.75 37.75">
  <path d="M 0 10.79 L 50 10.79 M 50 0.5 L 50 21.09 M 0 0.5 L 0 21.09 M 25 10.79 L 45 31.38 M 40 35.5 L 50 26.75" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-pipi4",
    title: "管段(四)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.625%20-1.625%2053.25%2048.25%22%3E%0A%20%20%3Cpath%20d%3D%22M%2040%200%20L%2040%2030%20C%2040%2038.28%2033.28%2045%2025%2045%20C%2016.72%2045%2010%2038.28%2010%2030%20L%2010%200%20Z%20M%2050%2015%20L%2050%2035%20M%200%2015%20L%200%2035%20M%200%2025%20L%2010%2025%20M%2040%2025%20L%2050%2025%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222.25%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.625 -1.625 53.25 48.25">
  <path d="M 40 0 L 40 30 C 40 38.28 33.28 45 25 45 C 16.72 45 10 38.28 10 30 L 10 0 Z M 50 15 L 50 35 M 0 15 L 0 35 M 0 25 L 10 25 M 40 25 L 50 25" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-pipi5",
    title: "管段(五)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1.25%20-1.25%2032.5%2032.5%22%3E%0A%20%20%3Cpath%20d%3D%22M%2030%2C15%20A%2015%2C15%200%200%201%2015%2C30%2015%2C15%200%200%201%200%2C15%2015%2C15%200%200%201%2015%2C0%2015%2C15%200%200%201%2030%2C15%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%2024%203%20L%200%2015%20L%2024%2027%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1.25 -1.25 32.5 32.5">
  <path d="M 30,15 A 15,15 0 0 1 15,30 15,15 0 0 1 0,15 15,15 0 0 1 15,0 15,15 0 0 1 30,15" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 24 3 L 0 15 L 24 27" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-pipi6",
    title: "管段(六)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2052%2022%22%3E%0A%20%20%3Cpath%20d%3D%22M%200%206%20L%207%206%20C%207%203.51%209.01%201.5%2011.5%201.5%20C%2013.99%201.5%2016%203.51%2016%206%20C%2016%203.51%2018.01%201.5%2020.5%201.5%20C%2022.99%201.5%2025%203.51%2025%206%20C%2025%203.51%2027.01%201.5%2029.5%201.5%20C%2031.99%201.5%2034%203.51%2034%206%20C%2034%203.51%2036.01%201.5%2038.5%201.5%20C%2040.99%201.5%2043%203.51%2043%206%20L%2050%206%20L%2050%2014%20L%2043%2014%20C%2043%2016.49%2040.99%2018.5%2038.5%2018.5%20C%2036.01%2018.5%2034%2016.49%2034%2014%20C%2034%2016.49%2031.99%2018.5%2029.5%2018.5%20C%2027.01%2018.5%2025%2016.49%2025%2014%20C%2025%2016.49%2022.99%2018.5%2020.5%2018.5%20C%2018.01%2018.5%2016%2016.49%2016%2014%20C%2016%2016.49%2013.99%2018.5%2011.5%2018.5%20C%209.01%2018.5%207%2016.49%207%2014%20L%200%2014%20Z%20Z%20M%2050%200%20L%2050%2020%20M%200%200%20L%200%2020%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 52 22">
  <path d="M 0 6 L 7 6 C 7 3.51 9.01 1.5 11.5 1.5 C 13.99 1.5 16 3.51 16 6 C 16 3.51 18.01 1.5 20.5 1.5 C 22.99 1.5 25 3.51 25 6 C 25 3.51 27.01 1.5 29.5 1.5 C 31.99 1.5 34 3.51 34 6 C 34 3.51 36.01 1.5 38.5 1.5 C 40.99 1.5 43 3.51 43 6 L 50 6 L 50 14 L 43 14 C 43 16.49 40.99 18.5 38.5 18.5 C 36.01 18.5 34 16.49 34 14 C 34 16.49 31.99 18.5 29.5 18.5 C 27.01 18.5 25 16.49 25 14 C 25 16.49 22.99 18.5 20.5 18.5 C 18.01 18.5 16 16.49 16 14 C 16 16.49 13.99 18.5 11.5 18.5 C 9.01 18.5 7 16.49 7 14 L 0 14 Z Z M 50 0 L 50 20 M 0 0 L 0 20" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-pipi7",
    title: "管段(七)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-0.5%2052%2022%22%3E%0A%20%20%3Cpath%20d%3D%22m%2035%2C10.5%20a%2010%2C10%200%200%201%20-10%2C10%2010%2C10%200%200%201%20-10%2C-10%2010%2C10%200%200%201%2010%2C-10%2010%2C10%200%200%201%2010%2C10%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M%200%2010.5%20L%2015%2010.5%20M%2035%2010.5%20L%2050%2010.5%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -0.5 52 22">
  <path d="m 35,10.5 a 10,10 0 0 1 -10,10 10,10 0 0 1 -10,-10 10,10 0 0 1 10,-10 10,10 0 0 1 10,10" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M 0 10.5 L 15 10.5 M 35 10.5 L 50 10.5" fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: "hp-webcam",
    title: "摄像头",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%220.284%20-1.064%2024.687%2025.472%22%3E%0A%20%20%3Cpath%20d%3D%22M%2011.351562%2019.464844%20L%209.113281%2023.34375%20L%201.347656%2018.863281%20L%203.589844%2014.980469%20L%202.296875%2014.234375%20L%2010.511719%200%20L%2020.863281%205.976562%20L%2017.238281%2012.253906%20L%2017.796875%2015.035156%20L%2022.414062%2015.035156%20L%2022.414062%2012.046875%20L%2023.90625%2012.046875%20L%2023.90625%2019.515625%20L%2022.414062%2019.515625%20L%2022.414062%2016.527344%20L%2016.570312%2016.527344%20L%2016.109375%2014.214844%20L%2012.648438%2020.210938%20Z%20M%208.566406%2021.304688%20L%2010.804688%2017.421875%20L%2012.101562%2018.167969%20L%2018.824219%206.523438%20L%2011.058594%202.042969%20L%204.335938%2013.6875%20L%205.628906%2014.433594%20L%203.390625%2018.316406%20Z%20M%208.566406%2021.304688%20%22%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%221.128%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0.284 -1.064 24.687 25.472">
  <path d="M 11.351562 19.464844 L 9.113281 23.34375 L 1.347656 18.863281 L 3.589844 14.980469 L 2.296875 14.234375 L 10.511719 0 L 20.863281 5.976562 L 17.238281 12.253906 L 17.796875 15.035156 L 22.414062 15.035156 L 22.414062 12.046875 L 23.90625 12.046875 L 23.90625 19.515625 L 22.414062 19.515625 L 22.414062 16.527344 L 16.570312 16.527344 L 16.109375 14.214844 L 12.648438 20.210938 Z M 8.566406 21.304688 L 10.804688 17.421875 L 12.101562 18.167969 L 18.824219 6.523438 L 11.058594 2.042969 L 4.335938 13.6875 L 5.628906 14.433594 L 3.390625 18.316406 Z M 8.566406 21.304688 " fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="1.128" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  }
];
function a() {
  return r.map((t) => ({
    id: t.id,
    title: t.title,
    type: "svg",
    thumbnail: t.thumbnail,
    svg: t.svg,
    props: {
      "--mt-hp-line": { title: "线色", type: "color", val: "#8A939D" },
      "--mt-hp-static": { title: "填充色", type: "color", val: "#5B6570" }
    }
  }));
}
const s = [
  {
    id: "pi-column",
    title: "精馏塔",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M17%206%20Q24%201%2031%206%20V42%20Q24%2047%2017%2042%20Z%22%2F%3E%3Cpath%20class%3D%22pid-dash%22%20stroke-dasharray%3D%224%203%22%20d%3D%22M17%2014%20H31%20M17%2021%20H31%20M17%2028%20H31%20M17%2035%20H31%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path class="pid-fill" d="M17 6 Q24 1 31 6 V42 Q24 47 17 42 Z"/><path class="pid-dash" stroke-dasharray="4 3" d="M17 14 H31 M17 21 H31 M17 28 H31 M17 35 H31"/>
</g>
</svg>`
  },
  {
    id: "pi-compressor",
    title: "压缩机",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M40%2024%20H46%22%2F%3E%3Ccircle%20class%3D%22pid-fill%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2216%22%2F%3E%3Cpath%20d%3D%22M13%2012%20L37%2019%20M13%2036%20L37%2029%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H8 M40 24 H46"/><circle class="pid-fill" cx="24" cy="24" r="16"/><path d="M13 12 L37 19 M13 36 L37 29"/>
</g>
</svg>`
  },
  {
    id: "pi-fan",
    title: "风机",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Ccircle%20class%3D%22pid-fill%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2217%22%2F%3E%3Cg%20class%3D%22pid-rotor%22%3E%3Cpath%20transform%3D%22rotate(0%2024%2024)%22%20d%3D%22M24%2024%20C19%2019%2020%2011%2024%209%20C28%2011%2029%2019%2024%2024%20Z%22%2F%3E%3Cpath%20transform%3D%22rotate(120%2024%2024)%22%20d%3D%22M24%2024%20C19%2019%2020%2011%2024%209%20C28%2011%2029%2019%2024%2024%20Z%22%2F%3E%3Cpath%20transform%3D%22rotate(240%2024%2024)%22%20d%3D%22M24%2024%20C19%2019%2020%2011%2024%209%20C28%2011%2029%2019%2024%2024%20Z%22%2F%3E%3C%2Fg%3E%3Ccircle%20class%3D%22pid-solid%22%20fill%3D%22var(--mt-hp-line%2C%238A939D)%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%222%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle class="pid-fill" cx="24" cy="24" r="17"/><g class="pid-rotor"><path transform="rotate(0 24 24)" d="M24 24 C19 19 20 11 24 9 C28 11 29 19 24 24 Z"/><path transform="rotate(120 24 24)" d="M24 24 C19 19 20 11 24 9 C28 11 29 19 24 24 Z"/><path transform="rotate(240 24 24)" d="M24 24 C19 19 20 11 24 9 C28 11 29 19 24 24 Z"/></g><circle class="pid-solid" fill="var(--mt-hp-line,#8A939D)" cx="24" cy="24" r="2"/>
</g>
</svg>`
  },
  {
    id: "pi-filter",
    title: "过滤器",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H6%20M42%2024%20H46%22%2F%3E%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M24%206%20L42%2024%20L24%2042%20L6%2024%20Z%22%2F%3E%3Cpath%20class%3D%22pid-dash%22%20stroke-dasharray%3D%224%203%22%20d%3D%22M24%208%20V40%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H6 M42 24 H46"/><path class="pid-fill" d="M24 6 L42 24 L24 42 L6 24 Z"/><path class="pid-dash" stroke-dasharray="4 3" d="M24 8 V40"/>
</g>
</svg>`
  },
  {
    id: "pi-flange",
    title: "法兰",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H20%20M28%2024%20H46%22%2F%3E%3Cpath%20class%3D%22pid-thick%22%20stroke-width%3D%223.5%22%20d%3D%22M20%2014%20V34%20M28%2014%20V34%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H20 M28 24 H46"/><path class="pid-thick" stroke-width="3.5" d="M20 14 V34 M28 14 V34"/>
</g>
</svg>`
  },
  {
    id: "pi-heat-exchanger-plate",
    title: "板式换热器",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Crect%20class%3D%22pid-fill%22%20x%3D%2210%22%20y%3D%226%22%20width%3D%2228%22%20height%3D%2236%22%20rx%3D%221%22%2F%3E%3Cpath%20d%3D%22M15%206%20V42%20M20%206%20V42%20M25%206%20V42%20M30%206%20V42%20M35%206%20V42%22%20class%3D%22pid-thin%22%20stroke-width%3D%221%22%2F%3E%3Cpath%20d%3D%22M2%2012%20H10%20M38%2036%20H46%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<rect class="pid-fill" x="10" y="6" width="28" height="36" rx="1"/><path d="M15 6 V42 M20 6 V42 M25 6 V42 M30 6 V42 M35 6 V42" class="pid-thin" stroke-width="1"/><path d="M2 12 H10 M38 36 H46"/>
</g>
</svg>`
  },
  {
    id: "pi-heat-exchanger",
    title: "换热器",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Ccircle%20class%3D%22pid-fill%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2216%22%2F%3E%3Cpath%20d%3D%22M2%2024%20H11%20L16%2016%20L22%2032%20L28%2016%20L33%2032%20L37%2024%20H46%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle class="pid-fill" cx="24" cy="24" r="16"/><path d="M2 24 H11 L16 16 L22 32 L28 16 L33 32 L37 24 H46"/>
</g>
</svg>`
  },
  {
    id: "pi-instrument-field",
    title: "现场仪表",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Ccircle%20class%3D%22pid-fill%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2214%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle class="pid-fill" cx="24" cy="24" r="14"/>
</g>
</svg>`
  },
  {
    id: "pi-line-electric",
    title: "电气线路",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20class%3D%22pid-dash%22%20stroke-dasharray%3D%224%203%22%20d%3D%22M2%2024%20H46%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path class="pid-dash" stroke-dasharray="4 3" d="M2 24 H46"/>
</g>
</svg>`
  },
  {
    id: "pi-line-process",
    title: "工艺管线",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20class%3D%22pid-thick%20pid-line%22%20stroke-width%3D%223.5%22%20d%3D%22M2%2024%20H46%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path class="pid-thick pid-line" stroke-width="3.5" d="M2 24 H46"/>
</g>
</svg>`
  },
  {
    id: "pi-motor",
    title: "电机",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Ccircle%20class%3D%22pid-fill%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2215%22%2F%3E%3Ctext%20class%3D%22pid-text%22%20fill%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke%3D%22none%22%20font-family%3D%22Arial%2C%20Helvetica%2C%20sans-serif%22%20font-weight%3D%22700%22%20font-size%3D%2212%22%20x%3D%2224%22%20y%3D%2229.5%22%20text-anchor%3D%22middle%22%3EM%3C%2Ftext%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle class="pid-fill" cx="24" cy="24" r="15"/><text class="pid-text" fill="var(--mt-hp-line,#8A939D)" stroke="none" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="12" x="24" y="29.5" text-anchor="middle">M</text>
</g>
</svg>`
  },
  {
    id: "pi-pump-centrifugal",
    title: "离心泵",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2026%20H10%20M24%2012%20H46%22%2F%3E%3Ccircle%20class%3D%22pid-fill%22%20cx%3D%2224%22%20cy%3D%2226%22%20r%3D%2214%22%2F%3E%3Cpath%20d%3D%22M14%2040%20L10%2046%20H38%20L34%2040%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 26 H10 M24 12 H46"/><circle class="pid-fill" cx="24" cy="26" r="14"/><path d="M14 40 L10 46 H38 L34 40"/>
</g>
</svg>`
  },
  {
    id: "pi-pump-metering",
    title: "计量泵",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H10%20M38%2024%20H46%22%2F%3E%3Ccircle%20class%3D%22pid-fill%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2214%22%2F%3E%3Cpath%20d%3D%22M14%2034%20L34%2014%20M30%2014%20H34%20V18%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H10 M38 24 H46"/><circle class="pid-fill" cx="24" cy="24" r="14"/><path d="M14 34 L34 14 M30 14 H34 V18"/>
</g>
</svg>`
  },
  {
    id: "pi-reducer",
    title: "减速机",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H14%20M34%2024%20H46%22%2F%3E%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M14%2013%20L34%2018%20V30%20L14%2035%20Z%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H14 M34 24 H46"/><path class="pid-fill" d="M14 13 L34 18 V30 L14 35 Z"/>
</g>
</svg>`
  },
  {
    id: "pi-strainer-y",
    title: "Y 型过滤器",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2016%20H14%20M34%2016%20H46%22%2F%3E%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M14%2010%20H34%20V22%20H30%20L36%2038%20L28%2042%20L20%2022%20H14%20Z%22%2F%3E%3Cpath%20class%3D%22pid-dash%22%20stroke-dasharray%3D%224%203%22%20d%3D%22M24%2022%20L31%2039%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 16 H14 M34 16 H46"/><path class="pid-fill" d="M14 10 H34 V22 H30 L36 38 L28 42 L20 22 H14 Z"/><path class="pid-dash" stroke-dasharray="4 3" d="M24 22 L31 39"/>
</g>
</svg>`
  },
  {
    id: "pi-tag-ft",
    title: "流量变送器(FT)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Ccircle%20class%3D%22pid-fill%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2214%22%2F%3E%3Ctext%20class%3D%22pid-text%22%20fill%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke%3D%22none%22%20font-family%3D%22Arial%2C%20Helvetica%2C%20sans-serif%22%20font-weight%3D%22700%22%20font-size%3D%2212%22%20x%3D%2224%22%20y%3D%2228.5%22%20text-anchor%3D%22middle%22%3EFT%3C%2Ftext%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle class="pid-fill" cx="24" cy="24" r="14"/><text class="pid-text" fill="var(--mt-hp-line,#8A939D)" stroke="none" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="12" x="24" y="28.5" text-anchor="middle">FT</text>
</g>
</svg>`
  },
  {
    id: "pi-tag-lt",
    title: "液位变送器(LT)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Ccircle%20class%3D%22pid-fill%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2214%22%2F%3E%3Ctext%20class%3D%22pid-text%22%20fill%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke%3D%22none%22%20font-family%3D%22Arial%2C%20Helvetica%2C%20sans-serif%22%20font-weight%3D%22700%22%20font-size%3D%2212%22%20x%3D%2224%22%20y%3D%2228.5%22%20text-anchor%3D%22middle%22%3ELT%3C%2Ftext%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle class="pid-fill" cx="24" cy="24" r="14"/><text class="pid-text" fill="var(--mt-hp-line,#8A939D)" stroke="none" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="12" x="24" y="28.5" text-anchor="middle">LT</text>
</g>
</svg>`
  },
  {
    id: "pi-tag-pt",
    title: "压力变送器(PT)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Ccircle%20class%3D%22pid-fill%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2214%22%2F%3E%3Ctext%20class%3D%22pid-text%22%20fill%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke%3D%22none%22%20font-family%3D%22Arial%2C%20Helvetica%2C%20sans-serif%22%20font-weight%3D%22700%22%20font-size%3D%2212%22%20x%3D%2224%22%20y%3D%2228.5%22%20text-anchor%3D%22middle%22%3EPT%3C%2Ftext%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle class="pid-fill" cx="24" cy="24" r="14"/><text class="pid-text" fill="var(--mt-hp-line,#8A939D)" stroke="none" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="12" x="24" y="28.5" text-anchor="middle">PT</text>
</g>
</svg>`
  },
  {
    id: "pi-tag-tt",
    title: "温度变送器(TT)",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Ccircle%20class%3D%22pid-fill%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2214%22%2F%3E%3Ctext%20class%3D%22pid-text%22%20fill%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke%3D%22none%22%20font-family%3D%22Arial%2C%20Helvetica%2C%20sans-serif%22%20font-weight%3D%22700%22%20font-size%3D%2212%22%20x%3D%2224%22%20y%3D%2228.5%22%20text-anchor%3D%22middle%22%3ETT%3C%2Ftext%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<circle class="pid-fill" cx="24" cy="24" r="14"/><text class="pid-text" fill="var(--mt-hp-line,#8A939D)" stroke="none" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="12" x="24" y="28.5" text-anchor="middle">TT</text>
</g>
</svg>`
  },
  {
    id: "pi-tank-horizontal",
    title: "卧式贮罐",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M11%2014%20H37%20Q46%2024%2037%2034%20H11%20Q2%2024%2011%2014%20Z%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path class="pid-fill" d="M11 14 H37 Q46 24 37 34 H11 Q2 24 11 14 Z"/>
</g>
</svg>`
  },
  {
    id: "pi-tank-open",
    title: "敞口贮罐",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M8%2010%20V40%20H40%20V10%22%2F%3E%3Cpath%20class%3D%22pid-dash%22%20stroke-dasharray%3D%224%203%22%20d%3D%22M8%2018%20H40%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path class="pid-fill" d="M8 10 V40 H40 V10"/><path class="pid-dash" stroke-dasharray="4 3" d="M8 18 H40"/>
</g>
</svg>`
  },
  {
    id: "pi-tank-vertical",
    title: "立式贮罐",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M13%2010%20Q24%201%2035%2010%20V38%20Q24%2047%2013%2038%20Z%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path class="pid-fill" d="M13 10 Q24 1 35 10 V38 Q24 47 13 38 Z"/>
</g>
</svg>`
  },
  {
    id: "pi-valve-ball",
    title: "球阀",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M40%2024%20H46%22%2F%3E%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M8%2014%20L24%2024%20L8%2034%20Z%20M40%2014%20L24%2024%20L40%2034%20Z%22%2F%3E%3Ccircle%20class%3D%22pid-knock%22%20style%3D%22fill%3A%20var(--mt-hp-static%2C%235B6570)%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%226%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H8 M40 24 H46"/><path class="pid-fill" d="M8 14 L24 24 L8 34 Z M40 14 L24 24 L40 34 Z"/><circle class="pid-knock" style="fill: var(--mt-hp-static,#5B6570)" cx="24" cy="24" r="6"/>
</g>
</svg>`
  },
  {
    id: "pi-valve-butterfly",
    title: "蝶阀",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H14%20M34%2024%20H46%22%2F%3E%3Cpath%20d%3D%22M14%2012%20V36%20M34%2012%20V36%22%2F%3E%3Cpath%20d%3D%22M18%2033%20L30%2015%22%2F%3E%3Ccircle%20class%3D%22pid-solid%22%20fill%3D%22var(--mt-hp-line%2C%238A939D)%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%222.5%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H14 M34 24 H46"/><path d="M14 12 V36 M34 12 V36"/><path d="M18 33 L30 15"/><circle class="pid-solid" fill="var(--mt-hp-line,#8A939D)" cx="24" cy="24" r="2.5"/>
</g>
</svg>`
  },
  {
    id: "pi-valve-check",
    title: "止回阀",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M40%2024%20H46%22%2F%3E%3Cpath%20class%3D%22pid-solid%22%20fill%3D%22var(--mt-hp-line%2C%238A939D)%22%20d%3D%22M8%2014%20L24%2024%20L8%2034%20Z%22%2F%3E%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M40%2014%20L24%2024%20L40%2034%20Z%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H8 M40 24 H46"/><path class="pid-solid" fill="var(--mt-hp-line,#8A939D)" d="M8 14 L24 24 L8 34 Z"/><path class="pid-fill" d="M40 14 L24 24 L40 34 Z"/>
</g>
</svg>`
  },
  {
    id: "pi-valve-control",
    title: "调节阀",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M40%2024%20H46%22%2F%3E%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M8%2014%20L24%2024%20L8%2034%20Z%20M40%2014%20L24%2024%20L40%2034%20Z%22%2F%3E%3Cpath%20d%3D%22M24%2024%20V12%22%2F%3E%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M14%2012%20A10%2010%200%200%201%2034%2012%20Z%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H8 M40 24 H46"/><path class="pid-fill" d="M8 14 L24 24 L8 34 Z M40 14 L24 24 L40 34 Z"/><path d="M24 24 V12"/><path class="pid-fill" d="M14 12 A10 10 0 0 1 34 12 Z"/>
</g>
</svg>`
  },
  {
    id: "pi-valve-gate",
    title: "闸阀",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M40%2024%20H46%22%2F%3E%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M8%2014%20L24%2024%20L8%2034%20Z%20M40%2014%20L24%2024%20L40%2034%20Z%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H8 M40 24 H46"/><path class="pid-fill" d="M8 14 L24 24 L8 34 Z M40 14 L24 24 L40 34 Z"/>
</g>
</svg>`
  },
  {
    id: "pi-valve-globe",
    title: "截止阀",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M40%2024%20H46%22%2F%3E%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M8%2014%20L24%2024%20L8%2034%20Z%20M40%2014%20L24%2024%20L40%2034%20Z%22%2F%3E%3Ccircle%20class%3D%22pid-solid%22%20fill%3D%22var(--mt-hp-line%2C%238A939D)%22%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%223.5%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H8 M40 24 H46"/><path class="pid-fill" d="M8 14 L24 24 L8 34 Z M40 14 L24 24 L40 34 Z"/><circle class="pid-solid" fill="var(--mt-hp-line,#8A939D)" cx="24" cy="24" r="3.5"/>
</g>
</svg>`
  },
  {
    id: "pi-valve-relief",
    title: "安全阀",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M24%2040%20V46%22%2F%3E%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M8%2014%20L24%2024%20L8%2034%20Z%20M14%2040%20L24%2024%20L34%2040%20Z%22%2F%3E%3Cpath%20d%3D%22M24%2024%20V21%20L19%2019%20L29%2016%20L19%2013%20L29%2010%20L24%208%20V4%20M18%204%20H30%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H8 M24 40 V46"/><path class="pid-fill" d="M8 14 L24 24 L8 34 Z M14 40 L24 24 L34 40 Z"/><path d="M24 24 V21 L19 19 L29 16 L19 13 L29 10 L24 8 V4 M18 4 H30"/>
</g>
</svg>`
  },
  {
    id: "pi-valve-three-way",
    title: "三通阀",
    thumbnail: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22100%22%20height%3D%22100%22%20viewBox%3D%22-1%20-1%2050%2050%22%3E%0A%3Cg%20fill%3D%22none%22%20stroke%3D%22var(--mt-hp-line%2C%238A939D)%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%0A%3Cpath%20d%3D%22M2%2024%20H8%20M40%2024%20H46%20M24%2040%20V46%22%2F%3E%3Cpath%20class%3D%22pid-fill%22%20d%3D%22M8%2014%20L24%2024%20L8%2034%20Z%20M40%2014%20L24%2024%20L40%2034%20Z%20M14%2040%20L24%2024%20L34%2040%20Z%22%2F%3E%0A%3C%2Fg%3E%0A%3C%2Fsvg%3E",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="-1 -1 50 50">
<g fill="none" stroke="var(--mt-hp-line,#8A939D)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
<path d="M2 24 H8 M40 24 H46 M24 40 V46"/><path class="pid-fill" d="M8 14 L24 24 L8 34 Z M40 14 L24 24 L40 34 Z M14 40 L24 24 L34 40 Z"/>
</g>
</svg>`
  }
];
function p() {
  return s.map((t) => ({
    id: t.id,
    title: t.title,
    type: "svg",
    thumbnail: t.thumbnail,
    svg: t.svg,
    props: {
      "--mt-hp-line": { title: "线色", type: "color", val: "#8A939D" },
      "--mt-hp-static": { title: "填充色", type: "color", val: "#5B6570" }
    }
  }));
}
const w = [
  { title: "泵类", ids: [
    "hp-centrifugal",
    "hp-diaph",
    "hp-pumphidra",
    "hp-pumpjet",
    "hp-pumpgear",
    "hp-pumpturbi",
    "hp-pumpcentri1",
    "hp-pumpvacuum",
    "hp-pumpcentri2",
    "hp-pumpscreew",
    "hp-pumpblower",
    "hp-pumpgear2",
    "hp-pumphorizo",
    "hp-pumpscreew2",
    "hp-pumpperis",
    "hp-pumpfeed",
    "pi-pump-centrifugal",
    "pi-pump-metering"
  ] },
  { title: "压缩机与风机", ids: [
    "hp-compvoid",
    "hp-compfan",
    "hp-comppiston",
    "hp-compring",
    "hp-compejector",
    "hp-compdiaph",
    "hp-comprotary",
    "hp-compscrew",
    "hp-compair",
    "hp-compreci",
    "hp-compreci2",
    "hp-compsilence",
    "hp-compturbo",
    "hp-comprotary2",
    "hp-compring2",
    "pi-compressor",
    "pi-fan"
  ] },
  { title: "阀门", ids: [
    "hp-valveax",
    "hp-valvebx",
    "hp-valvecx",
    "pi-valve-ball",
    "pi-valve-butterfly",
    "pi-valve-check",
    "pi-valve-control",
    "pi-valve-gate",
    "pi-valve-globe",
    "pi-valve-relief",
    "pi-valve-three-way"
  ] },
  { title: "换热器", ids: [
    "hp-exchtube",
    "hp-exchheat",
    "hp-exchanger1",
    "hp-exchanger2",
    "hp-exchanger3",
    "hp-exchanger4",
    "hp-exchanger5",
    "hp-exchanger6",
    "hp-exchanger7",
    "hp-exchanger8",
    "hp-exchanger9",
    "hp-exchfilter",
    "pi-heat-exchanger-plate",
    "pi-heat-exchanger"
  ] },
  { title: "储罐与塔器", ids: [
    "hp-tank1",
    "hp-tank2",
    "hp-tank3",
    "hp-tank4",
    "hp-tank5",
    "hp-tank6",
    "hp-tank7",
    "hp-tank8",
    "hp-tank9",
    "pi-column",
    "pi-tank-horizontal",
    "pi-tank-open",
    "pi-tank-vertical"
  ] },
  { title: "分离与干燥", ids: [
    "hp-centrifuge1",
    "hp-centrifuge2",
    "hp-centrifuge3",
    "hp-centrifuge4",
    "hp-crusher1",
    "hp-crusher2",
    "hp-crusher3",
    "hp-crusher4",
    "hp-crusher5",
    "hp-crusher6",
    "hp-crusher7",
    "hp-drier1",
    "hp-drier2",
    "hp-drier3",
    "hp-drier4",
    "hp-drier5",
    "hp-filter2",
    "hp-filter3",
    "pi-filter",
    "pi-strainer-y"
  ] },
  { title: "搅拌与输送", ids: [
    "hp-agitator-prop",
    "hp-agitator-turbo",
    "hp-agitator-disc",
    "hp-agitator-paddle",
    "hp-nozzle",
    "hp-nozzle2",
    "hp-feeder",
    "hp-feeder2",
    "hp-feeder3"
  ] },
  { title: "管件与管线", ids: [
    "hp-fitting1",
    "hp-fitting2",
    "hp-fitting3",
    "hp-fitting4",
    "hp-fitting5",
    "hp-fitting6",
    "hp-fitting7",
    "hp-fitting8",
    "hp-fitting9",
    "hp-fitting10",
    "hp-fitting11",
    "hp-fitting12",
    "hp-fitting13",
    "hp-pipi1",
    "hp-pipi2",
    "hp-pipi3",
    "hp-pipi4",
    "hp-pipi5",
    "hp-pipi6",
    "hp-pipi7",
    "pi-flange",
    "pi-line-electric",
    "pi-line-process"
  ] },
  { title: "仪表与变送器", ids: [
    "pi-instrument-field",
    "pi-tag-ft",
    "pi-tag-lt",
    "pi-tag-pt",
    "pi-tag-tt"
  ] },
  { title: "动力与辅件", ids: [
    "hp-motor",
    "hp-misc1",
    "hp-misc2",
    "hp-misc3",
    "hp-misc4",
    "hp-misc5",
    "hp-misc6",
    "hp-misc7",
    "hp-misc8",
    "hp-webcam",
    "pi-motor",
    "pi-reducer"
  ] }
];
function h() {
  return [...r, ...s];
}
function k() {
  const t = new Map(h().map((e) => [e.id, e])), n = /* @__PURE__ */ new Set(), d = w.map((e) => {
    const D = e.ids.map((i) => {
      const o = t.get(i);
      if (!o) throw new Error(`symbolPackGroupedItems: 组「${e.title}」引用了不存在的图元 ${i}`);
      if (n.has(i)) throw new Error(`symbolPackGroupedItems: 图元 ${i} 出现在多个组`);
      return n.add(i), {
        id: o.id,
        title: o.title,
        type: "svg",
        thumbnail: o.thumbnail,
        svg: o.svg,
        props: {
          "--mt-hp-line": { title: "线色", type: "color", val: "#8A939D" },
          "--mt-hp-static": { title: "填充色", type: "color", val: "#5B6570" }
        }
      };
    });
    return { title: e.title, items: D };
  }), l = h().filter((e) => !n.has(e.id)).map((e) => e.id);
  if (l.length) throw new Error(`symbolPackGroupedItems: 有图元未分组：${l.join(", ")}`);
  return d;
}
function g() {
  return a();
}
function v() {
  return p();
}
const C = r.length + s.length;
export {
  s as PID_INSTRUMENT_PACK,
  r as PROC_EQUIPMENT_PACK,
  w as SYMBOL_PACK_GROUP_DEFS,
  C as SYMBOL_PACK_TOTAL,
  p as pidInstrumentItems,
  v as pidInstrumentPackItems,
  a as procEquipmentItems,
  g as procEquipmentPackItems,
  k as symbolPackGroupedItems
};
