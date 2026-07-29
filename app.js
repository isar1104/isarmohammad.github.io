const { createApp, reactive, ref, onMounted, onUnmounted } = Vue;

createApp({
  setup() {
    const site = SITE_DATA;
    const year = new Date().getFullYear();

    const navLinks = [
      { id: 'about', label: 'About' },
      { id: 'education', label: 'Education' },
      { id: 'skills', label: 'Skills' },
      { id: 'projects', label: 'Projects' },
      { id: 'experience', label: 'Experience' },
      { id: 'blog', label: 'Blog' },
      { id: 'contact', label: 'Contact' },
    ];

    const tickerItems = [
      'Computer Science @ UT',
      'Honours Entrepreneurship',
      'Networked Systems',
      'Java · Vue · Python',
      '3rd Place — Zynyo Hackathon',
      'Open to internships',
    ];

    const activeSection = ref('hero');

    function scrollTo(id) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }

    function passedIndex(i) {
      const idx = navLinks.findIndex((l) => l.id === activeSection.value);
      return idx > i || (idx === i);
    }

    let observer;

    onMounted(() => {
      // Track which section is active for both the nav and the packet-route indicator.
      const sections = [{ id: 'hero' }, ...navLinks].map((l) => document.getElementById(l.id)).filter(Boolean);

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              activeSection.value = entry.target.id;
            }
          });
        },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
      );
      sections.forEach((s) => observer.observe(s));

      // Reveal-on-scroll for content sections.
      const revealEls = document.querySelectorAll('.reveal');
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    });

    onUnmounted(() => {
      if (observer) observer.disconnect();
    });

    return {
      site,
      year,
      navLinks,
      tickerItems,
      activeSection,
      scrollTo,
      passedIndex,
    };
  },
}).mount('#app');
