export const getBorder1x1 = (width: number, color: string) => `
  box-shadow:
    ${width}px 0 ${color},
    -${width}px 0 ${color},
    0 -${width}px ${color},
    0 ${width}px ${color} !important;
  margin: ${width}px auto;
`;

export const getBorder2x2 = (width: number, color: string, bgcolor: string) => `
  box-shadow:
    /* Внутренняя заливка */
    ${width}px 0 ${bgcolor},
    -${width}px 0 ${bgcolor},
    0 -${width}px ${bgcolor},
    0 ${width}px ${bgcolor},
    /* Внешний контур */
    ${width * 2}px 0 ${color},
    -${width * 2}px 0 ${color},
    0 -${width * 2}px ${color},
    0 ${width * 2}px ${color},
    0 0 0 ${width}px ${color} !important;
  margin: ${width * 2}px auto;
`;

export const getBorder3x2 = (width: number, color: string, bgcolor: string) => `
  box-shadow:
    /* Слой 1 */
    ${width}px 0 ${bgcolor},
    -${width}px 0 ${bgcolor},
    0 -${width}px ${bgcolor},
    0 ${width}px ${bgcolor},
    /* Слой 2 */
    ${width * 2}px 0 ${bgcolor},
    -${width * 2}px 0 ${bgcolor},
    0 -${width * 2}px ${bgcolor},
    0 ${width * 2}px ${bgcolor},
    0 0 0 ${width}px ${bgcolor},
    /* Слой 3 (внешний) */
    ${width * 3}px 0 ${color},
    -${width * 3}px 0 ${color},
    0 ${width * 3}px ${color},
    0 -${width * 3}px ${color},
    /* Уголки */
    0 -${width}px 0 ${width}px ${color},
    0 ${width}px 0 ${width}px ${color},
    ${width}px 0 0 ${width}px ${color},
    -${width}px 0 0 ${width}px ${color} !important;
  margin: ${width * 3}px auto;
`;
