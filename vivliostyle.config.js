/** @type {import('@vivliostyle/cli').VivliostyleConfigSchema} */
module.exports = {
  title: 'ITIL 5で挑むジュラシック・パーク',
  author: 'ITIL 5 同人誌制作サークル', // TODO: サークルの正式な表記に変更
  language: 'ja',
  theme: './styles/book.css',
  toc: { title: '目次' },
  entry: [
    'manuscript/00-author-comment.md',
    { rel: 'contents' },
    'manuscript/00-introduction.md',
    'manuscript/00-prologue.md',
    'manuscript/01.md',
    'manuscript/02.md',
    'manuscript/03.md',
    'manuscript/04.md',
    'manuscript/05.md',
    'manuscript/06.md',
    'manuscript/07.md',
    'manuscript/08.md',
    'manuscript/09.md',
    'manuscript/10.md',
    'manuscript/11.md',
    'manuscript/12.md',
    'manuscript/99-epilogue.md',
  ],
  workspaceDir: '.vivliostyle',
  output: ['dist/itil5-jurassic-park.pdf'],
};
