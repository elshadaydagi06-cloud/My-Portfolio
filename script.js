
    // Case Study Data for the 6 Selected Works
    const projectsData = {
      'campus-art': {
        title: 'Campus Art Exhibition Series',
        category: 'Visual Art',
        year: '2026',
        type: 'Exhibition',
        role: 'Lead Artist & Curator',
        image: 'images/campus-art-exhibition-large.svg',
        summary:
          'A curated collection of expressive charcoal and acrylic pieces exploring identity, light, and student life. Exhibited on campus to spark dialogue around creative resilience and modern Ethiopian youth aesthetics.',
        tools: ['Charcoal', 'Acrylic on Canvas', 'Lighting Design', 'Curation'],
        highlights: [
          'Featured 8 original large-format artworks across a three-day showcase.',
          'Attracted strong engagement from students, faculty, and local creatives.',
          'Developed an accompanying visual catalog with behind-the-scenes sketches.',
        ],
      },
      'echoes-film': {
        title: 'Short Film: Echoes of Silence',
        category: 'Acting',
        year: '2025',
        type: 'Lead Role',
        role: 'Lead Actor',
        image: 'images/echoes-of-silence-large.svg',
        summary:
          'A dramatic short film portraying a young visionary balancing family expectations with creative ambition. Focused on subtle facial expressions, pacing, and emotionally grounded dialogue.',
        tools: ['Character Study', 'Screen Acting', 'Voice Modulation', 'Rehearsal Direction'],
        highlights: [
          'Carried the central narrative arc across 14 intimate scenes.',
          'Collaborated closely with the director on blocking and emotional continuity.',
          'Praised for natural screen presence during the campus premiere screening.',
        ],
      },
      'student-records': {
        title: 'Student Records Web System',
        category: 'Tech / IS',
        year: '2026',
        type: 'System Analysis',
        role: 'IS Analyst & UI Developer',
        image: 'images/student-records-system-large.svg',
        summary:
          'A relational database and clean web interface designed to streamline course registration, grade tracking, and academic reporting for students and administrators.',
        tools: ['HTML/CSS/JS', 'SQL & ERD', 'System Analysis', 'Wireframing'],
        highlights: [
          'Normalized database schema eliminating redundant student enrollment records.',
          'Designed an intuitive, mobile-friendly dashboard for quick record lookup.',
          'Reduced mock registration workflow steps by focusing on clear UX hierarchy.',
        ],
      },
      'digital-portraits': {
        title: 'Portrait & Digital Illustration Series',
        category: 'Visual Art',
        year: '2025',
        type: 'Digital Art',
        role: 'Digital Illustrator',
        image: 'images/digital-portraits-large.svg',
        summary:
          'A series of warm-toned digital portraits combining expressive brushwork with dramatic rim lighting and modern color harmony to capture authentic human emotion.',
        tools: ['Digital Brushes', 'Color Grading', 'Composition', 'Lighting Studies'],
        highlights: [
          'Created a cohesive visual identity anchored in obsidian shadows and warm orange highlights.',
          'Delivered commissioned portraits tailored for digital profiles and prints.',
          'Refined an iterative sketch-to-render workflow for rapid creative turnaround.',
        ],
      },
      'stage-monologue': {
        title: 'University Stage Monologue Night',
        category: 'Acting',
        year: '2025',
        type: 'Live Stage',
        role: 'Solo Performer',
        image: 'images/stage-monologue-night-large.svg',
        summary:
          'A live theatrical solo performance highlighting vocal projection, emotional nuance, and commanding stage presence in front of a packed university auditorium.',
        tools: ['Stage Presence', 'Script Analysis', 'Vocal Projection', 'Live Pacing'],
        highlights: [
          'Performed an original-adapted dramatic piece completely off-book.',
          'Balanced silence, movement, and timing to keep the audience deeply engaged.',
          'Strengthened live improvisation confidence and theatrical discipline.',
        ],
      },
      'library-ui': {
        title: 'Library Inventory UI Prototype',
        category: 'Tech / IS',
        year: '2026',
        type: 'UI/UX Design',
        role: 'UI/UX Designer',
        image: 'images/library-inventory-ui-large.svg',
        summary:
          'A modern UI/UX concept focused on fast catalog lookup, clean typography, and accessible mobile navigation for university library visitors and staff.',
        tools: ['UI/UX Prototyping', 'Information Architecture', 'Responsive Design', 'Usability Testing'],
        highlights: [
          'Streamlined book search and availability status into a single scannable view.',
          'Built with high-contrast dark and clean typographic hierarchy for readability.',
          'Prioritized large touch targets for effortless mobile browsing.',
        ],
      },
    };

    // Mobile Navigation Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIconOpen = document.getElementById('menuIconOpen');
    const menuIconClose = document.getElementById('menuIconClose');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function toggleMenu() {
      const isHidden = mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden');
      menuIconOpen.classList.toggle('hidden', isHidden);
      menuIconClose.classList.toggle('hidden', !isHidden);
      mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
    }

    mobileMenuBtn.addEventListener('click', toggleMenu);
    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (!mobileMenu.classList.contains('hidden')) toggleMenu();
      });
    });

    // Scroll Progress Bar, Scroll-Spy & Back-to-Top Visibility
    const scrollProgress = document.getElementById('scrollProgress');
    const backToTop = document.getElementById('backToTop');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main section[id]');

    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      scrollProgress.style.width = `${progress}%`;

      // Back to top button toggle
      if (scrollTop > 420) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }

      // Scroll-spy active link
      let currentId = 'home';
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 160;
        if (scrollTop >= sectionTop) {
          currentId = section.getAttribute('id');
        }
      });

      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
      });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Scroll Reveal Observer
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach((el) => revealObserver.observe(el));

    // Hero Animated Counters
    const counters = document.querySelectorAll('.counter');
    counters.forEach((counter) => {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      const suffix = counter.getAttribute('data-suffix') || '';
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 40));

      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          counter.textContent = target + suffix;
          clearInterval(timer);
        } else {
          counter.textContent = current + suffix;
        }
      }, 30);
    });

    // Interactive Spotlight Mouse-Tracking Glow on Expertise Cards
    const expertiseCards = document.querySelectorAll('.expertise-card');
    expertiseCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mouse-x', `${x}%`);
        card.style.setProperty('--mouse-y', `${y}%`);
      });
    });

    // Interactive Work Filter Tabs with Smooth Animation
    const filterButtons = document.querySelectorAll('.filter-btn');
    const workCards = document.querySelectorAll('.work-card');

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        workCards.forEach((card) => {
          const category = card.getAttribute('data-category');
          const matches = filter === 'all' || category === filter;

          if (matches) {
            card.classList.remove('hidden');
            requestAnimationFrame(() => {
              card.classList.remove('is-filtering-out');
              card.classList.add('visible');
            });
          } else {
            card.classList.add('is-filtering-out');
            setTimeout(() => {
              if (card.classList.contains('is-filtering-out')) {
                card.classList.add('hidden');
              }
            }, 220);
          }
        });
      });
    });

    // Interactive Project Case Study Modal
    const projectModal = document.getElementById('projectModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const modalCloseSecondary = document.getElementById('modalCloseSecondary');
    const modalDiscussBtn = document.getElementById('modalDiscussBtn');
    const modalImage = document.getElementById('modalImage');
    const modalCategory = document.getElementById('modalCategory');
    const modalTitle = document.getElementById('modalTitle');
    const modalSummary = document.getElementById('modalSummary');
    const modalRole = document.getElementById('modalRole');
    const modalYear = document.getElementById('modalYear');
    const modalType = document.getElementById('modalType');
    const modalTools = document.getElementById('modalTools');
    const modalHighlights = document.getElementById('modalHighlights');
    const projectDetailsInput = document.getElementById('projectDetails');

    let activeProjectTitle = '';

    function openProjectModal(projectId) {
      const data = projectsData[projectId];
      if (!data) return;

      activeProjectTitle = data.title;
      modalImage.src = data.image;
      modalImage.alt = data.title;
      modalCategory.textContent = data.category;
      modalTitle.textContent = data.title;
      modalSummary.textContent = data.summary;
      modalRole.textContent = data.role;
      modalYear.textContent = data.year;
      modalType.textContent = data.type;

      modalTools.innerHTML = data.tools
        .map(
          (tool) =>
            `<span class="text-xs px-3 py-1 rounded-full bg-obsidian border border-borderDark text-neutral-300">${tool}</span>`
        )
        .join('');

      modalHighlights.innerHTML = data.highlights
        .map(
          (item) =>
            `<li class="flex items-start gap-2.5"><span class="text-accent mt-0.5">•</span><span>${item}</span></li>`
        )
        .join('');

      projectModal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeProjectModal() {
      projectModal.classList.remove('open');
      document.body.style.overflow = '';
    }

    workCards.forEach((card) => {
      const id = card.getAttribute('data-project-id');
      card.addEventListener('click', () => openProjectModal(id));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openProjectModal(id);
        }
      });
    });

    closeModalBtn.addEventListener('click', closeProjectModal);
    modalCloseSecondary.addEventListener('click', closeProjectModal);
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeProjectModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && projectModal.classList.contains('open')) {
        closeProjectModal();
      }
    });

    modalDiscussBtn.addEventListener('click', () => {
      closeProjectModal();
      if (projectDetailsInput) {
        projectDetailsInput.value = `Similar to: ${activeProjectTitle}`;
      }
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        projectDetailsInput && projectDetailsInput.focus();
      }, 600);
    });

    // Toast Helper (no alert/confirm)
    const toast = document.getElementById('toast');
    const toastTitle = document.getElementById('toastTitle');
    const toastDesc = document.getElementById('toastDesc');
    let toastTimeout;

    function showToast(title, description) {
      toastTitle.textContent = title;
      toastDesc.textContent = description;
      toast.classList.remove('translate-y-10', 'opacity-0', 'pointer-events-none');
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        toast.classList.add('translate-y-10', 'opacity-0', 'pointer-events-none');
      }, 4000);
    }

    // Copy-to-Clipboard Email (uses document.execCommand for iframe compatibility)
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    copyEmailBtn.addEventListener('click', () => {
      const email = copyEmailBtn.getAttribute('data-email');
      try {
        const tempInput = document.createElement('textarea');
        tempInput.value = email;
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        showToast('Email Copied!', `${email} is now in your clipboard.`);
      } catch (err) {
        showToast('Copy failed', `Please copy manually: ${email}`);
      }
    });

    // Quick Inquiry Subject Chips
    const inquiryChips = document.querySelectorAll('.inquiry-chip');
    inquiryChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const topic = chip.getAttribute('data-topic');
        inquiryChips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        projectDetailsInput.value = topic;
        projectDetailsInput.focus();
      });
    });

    // Contact Form Submission Handling
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      try {
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message || !contactForm.checkValidity()) {
          showToast('Missing fields', 'Enter your name, a valid email, and a message.');
          return;
        }

        // No server yet: open the visitor's email app with the message filled in
        const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
        const body = encodeURIComponent(`${message}\n\nReply to: ${email}`);
        window.location.href = `mailto:rediet.degis@example.com?subject=${subject}&body=${body}`;
        showToast('Almost done', 'Press send in your email app to deliver your message.');
      } catch (err) {
        showToast('Something went wrong', 'Please try sending your message again.');
      }
    });
  