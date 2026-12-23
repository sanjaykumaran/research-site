// Local files have no HTTP referrer, which YouTube requires for its embedded player.
const demo = document.querySelector('.movie');
if (demo && location.protocol.startsWith('http')) {
  demo.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const frame = document.createElement('div');
    frame.className = 'frame';
    const player = document.createElement('iframe');
    player.title = 'Eco-Mode team demonstration';
    player.allow = 'autoplay; fullscreen; picture-in-picture';
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.src = 'https://www.youtube-nocookie.com/embed/xw1cjE3D4Fg?autoplay=1';
    frame.append(player);
    const link = document.createElement('a');
    link.href = demo.href;
    link.textContent = 'Open on YouTube ↗';
    demo.replaceWith(frame, link);
    player.focus();
  }, {once: true});
}
