https://azproduction.me

## CV

The CV source is [`cv/cv.md`](cv/cv.md). `npm run cv` renders it to `public/Mikhail-Davydov-CV.pdf`
(headless Chrome, styling in `scripts/build-cv.ts`). It also runs automatically before `npm run build`
and fails if the PDF is longer than 2 pages. The PDF is generated, not committed.
