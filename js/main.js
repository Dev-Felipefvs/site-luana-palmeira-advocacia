// Config única do WhatsApp
const WA = '5582981937234';
document.querySelectorAll('[data-wa]').forEach(a => {
  a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(a.dataset.wa);
  a.target = '_blank';
  a.rel = 'noopener';
});

// Borda do topo ao rolar
const topo = document.getElementById('topo');
addEventListener('scroll', () => topo.classList.toggle('rolou', scrollY > 8), { passive: true });

// Revelação ao rolar
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// WhatsApp flutuante: só depois do hero e escondido no CTA final/rodapé
const fl = document.getElementById('waFlutua');
const vis = new Set();
const io2 = new IntersectionObserver(es => {
  es.forEach(e => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target));
  fl.classList.toggle('on', vis.size === 0);
});
['inicio', 'final'].forEach(id => io2.observe(document.getElementById(id)));
io2.observe(document.querySelector('.rodape'));

document.getElementById('ano').textContent = new Date().getFullYear();
