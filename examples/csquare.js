// Square a complex number (complex values arrive as { re, im }).
// Example: (1, 2) csquare → (-3, 4)
function csquare(z) {
  return { re: z.re * z.re - z.im * z.im, im: 2 * z.re * z.im }
}
