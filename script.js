// ===== Header background on scroll =====
const header = document.getElementById('siteHeader');
const onScroll = () => {
  if (window.scrollY > 40) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ===== Scroll reveal =====
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

// ===== Scent pyramid interaction =====
const tiers = document.querySelectorAll('.tier');
const detailLabel = document.getElementById('detailLabel');
const detailTitle = document.getElementById('detailTitle');
const detailDesc = document.getElementById('detailDesc');
const noteList = document.getElementById('noteList');

const tierTitles = {
  top: 'رأس العطر',
  heart: 'قلب العطر',
  base: 'قاعدة العطر'
};
const tierLabels = {
  top: 'النفحة الأولى',
  heart: 'شخصية العطر',
  base: 'الأثر الباقي'
};

function activateTier(tier) {
  tiers.forEach((t) => t.classList.remove('active'));
  tier.classList.add('active');

  const kind = tier.classList.contains('top') ? 'top' : tier.classList.contains('heart') ? 'heart' : 'base';
  const notes = tier.dataset.notes.split(',');
  const desc = tier.dataset.desc;

  detailLabel.textContent = tierLabels[kind];
  detailTitle.textContent = tierTitles[kind];
  detailDesc.textContent = desc;

  noteList.innerHTML = '';
  notes.forEach((note) => {
    const chip = document.createElement('span');
    chip.className = 'note-chip';
    chip.textContent = note;
    noteList.appendChild(chip);
  });
}

tiers.forEach((tier) => {
  tier.addEventListener('mouseenter', () => activateTier(tier));
  tier.addEventListener('click', () => activateTier(tier));
  tier.addEventListener('focus', () => activateTier(tier));
});
