const tabs = document.querySelectorAll('.tabs a[data-tab]');
const underline = document.querySelector('.tab-underline');
const sections = Array.from(tabs).map(t =>
    document.getElementById(t.dataset.tab)
);

function moveUnderlineTo(tab) {
    underline.style.width = tab.offsetWidth + 'px';
    underline.style.transform = `translateX(${tab.offsetLeft}px)`;
}

function setActive(tab) {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    moveUnderlineTo(tab);
}

// Init underline position on load
window.addEventListener('load', () => setActive(tabs[0]));
window.addEventListener('resize', () => {
    const current = document.querySelector('.tabs a.active');
    if (current) moveUnderlineTo(current);
});

// Scroll-spy: highlight tab matching the section in view
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const match = Array.from(tabs).find(
                    t => t.dataset.tab === entry.target.id
                );
                if (match) setActive(match);
            }
        });
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
);

sections.forEach(sec => { if (sec) observer.observe(sec); });

// Click also updates immediately (before scroll settles)
tabs.forEach(tab => {
    tab.addEventListener('click', () => setActive(tab));
});