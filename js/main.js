/**
 * ==============================================================================
 * PORTFOLIO JAVASCRIPT LOGIC
 * Author: Minh - Full Stack Developer
 * Coursera Capstone / Portfolio Assessment
 * 
 * Features & 4 Extras:
 * - Extra 1: Dark / Light Mode Theme Switcher with LocalStorage Persistence
 * - Extra 2: Dynamic Project Filtering & Interactive Detail Modal Popup
 * - Extra 3: Interactive Contact Form with Validation & Feedback Toast
 * - Extra 4: Animated Skills & Counter Stats + Scroll Progress & Back-to-Top
 * ==============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ----------------------------------------------------------------------------
  // EXTRA 1: Dark / Light Mode Theme Switcher with LocalStorage
  // ----------------------------------------------------------------------------
  const themeToggleBtn = document.getElementById('theme-toggle');
  const rootElement = document.documentElement;

  // Initialize theme from LocalStorage or system preference
  const savedTheme = localStorage.getItem('minh_portfolio_theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme) {
    rootElement.setAttribute('data-theme', savedTheme);
  } else if (!systemPrefersDark) {
    rootElement.setAttribute('data-theme', 'light');
  } else {
    rootElement.setAttribute('data-theme', 'dark');
  }

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = rootElement.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    rootElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('minh_portfolio_theme', newTheme);
  });

  // ----------------------------------------------------------------------------
  // EXTRA 4: Top Scroll Progress Indicator & Back to Top Floating Button
  // ----------------------------------------------------------------------------
  const scrollProgressBar = document.getElementById('scroll-progress');
  const backToTopBtn = document.getElementById('back-to-top');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercentage = (scrollTop / scrollHeight) * 100;

    // 1. Update Scroll Progress Bar
    if (scrollProgressBar) {
      scrollProgressBar.style.width = `${scrollPercentage}%`;
    }

    // 2. Show / Hide Back to Top Button
    if (backToTopBtn) {
      if (scrollTop > 350) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }

    // 3. Highlight Active Navigation Menu Link
    let currentSectionId = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  // Back to Top Click
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ----------------------------------------------------------------------------
  // Mobile Navigation Drawer Toggle
  // ----------------------------------------------------------------------------
  const mobileNavToggle = document.getElementById('mobile-nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (mobileNavToggle && navMenu) {
    mobileNavToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      mobileNavToggle.classList.toggle('open');
      mobileNavToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu when clicking nav link
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileNavToggle.classList.remove('open');
        mobileNavToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ----------------------------------------------------------------------------
  // EXTRA 4 (Continued): Animated Skills & Stat Number Counters (Observer)
  // ----------------------------------------------------------------------------
  const skillFills = document.querySelectorAll('.skill-fill');
  const statNumbers = document.querySelectorAll('.stat-number');
  let hasAnimatedStats = false;

  const animateSkillsAndStats = () => {
    // Animate Skill Bars
    skillFills.forEach((fill) => {
      const progress = fill.getAttribute('data-progress');
      fill.style.width = `${progress}%`;
    });

    // Animate Counter Numbers
    if (!hasAnimatedStats) {
      statNumbers.forEach((counter) => {
        const target = parseInt(counter.getAttribute('data-target'), 10);
        let count = 0;
        const duration = 1200;
        const stepTime = Math.max(Math.floor(duration / target), 20);

        const timer = setInterval(() => {
          count += 1;
          const suffix = counter.getAttribute('data-target') === '99' ? '%' : '+';
          counter.textContent = `${count}${suffix}`;
          if (count >= target) {
            clearInterval(timer);
          }
        }, stepTime);
      });
      hasAnimatedStats = true;
    }
  };

  // Intersection Observer for Skills & Hero Stats
  const skillsSection = document.getElementById('skills');
  if ('IntersectionObserver' in window && skillsSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateSkillsAndStats();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    observer.observe(skillsSection);
  } else {
    // Fallback if observer not supported
    animateSkillsAndStats();
  }

  // Also trigger stat counter on hero load
  const heroSection = document.getElementById('home');
  if ('IntersectionObserver' in window && heroSection) {
    const heroObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasAnimatedStats) {
          statNumbers.forEach((counter) => {
            const target = parseInt(counter.getAttribute('data-target'), 10);
            let count = 0;
            const timer = setInterval(() => {
              count += 1;
              const suffix = counter.getAttribute('data-target') === '99' ? '%' : '+';
              counter.textContent = `${count}${suffix}`;
              if (count >= target) {
                clearInterval(timer);
              }
            }, 35);
          });
          hasAnimatedStats = true;
          heroObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    heroObserver.observe(heroSection);
  }

  // ----------------------------------------------------------------------------
  // EXTRA 2: Dynamic Project Category Filtering & Interactive Modal Popup
  // ----------------------------------------------------------------------------
  
  // 1. Category Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Update Active Tab
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('hide');
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.classList.add('hide');
        }
      });
    });
  });

  // 2. Project Data Store for Interactive Modal
  const projectData = {
    1: {
      title: "EcomPro - E-Commerce Analytics Hub",
      category: "Full-Stack Web App",
      image: "assets/images/project1.jpg",
      description: "A comprehensive analytics and e-commerce operations hub engineered for high-volume digital stores. Features live sales revenue telemetry, inventory management, dynamic conversion metrics, and simulated secure customer order processing.",
      features: [
        "Interactive Chart.js real-time revenue & orders graphs",
        "Responsive product catalog with filtering and quick search",
        "Asynchronous checkout flow with order summary calculation",
        "100% W3C HTML5/CSS3 compliant with modern dark UI"
      ],
      tech: ["HTML5", "CSS3 Flexbox/Grid", "JavaScript ES6+", "Chart.js", "REST API"],
      demoUrl: "https://minhne2194.github.io/My-portfolio/#projects",
      repoUrl: "https://github.com/Minhne2194/My-portfolio"
    },
    2: {
      title: "FlowState - Wellness & Productivity App",
      category: "Mobile & Web App",
      image: "assets/images/project2.jpg",
      description: "A mobile-first productivity and wellness web application designed to encourage focus and balanced daily routines. Includes interactive task management with drag/check interactions, hydration tracking, and mindful breathing audio cues.",
      features: [
        "Persistent task management with LocalStorage synchronization",
        "Interactive water intake counter and mood check-in logger",
        "Mindful minute visual breathing guide with SVG animation",
        "Progressive Web App (PWA) ready mobile layout"
      ],
      tech: ["Mobile UI", "JavaScript", "CSS3 Animations", "LocalStorage", "PWA"],
      demoUrl: "https://minhne2194.github.io/My-portfolio/#projects",
      repoUrl: "https://github.com/Minhne2194/My-portfolio"
    },
    3: {
      title: "Neural Analytica - AI Data Visualization",
      category: "Data & Cloud Platform",
      image: "assets/images/project3.jpg",
      description: "An AI model evaluation and dataset inspection dashboard. Provides visual layer-by-layer neural network architecture graphs, real-time loss and accuracy gauges, live inference speed logs, and parameter tuning sliders.",
      features: [
        "Interactive SVG neural network layer graph with live activation nodes",
        "Real-time parameter tuning sliders with instant metric updates",
        "Data distribution scatter plots and throughput timeline",
        "Dark glassmorphism design with accessibility high-contrast mode"
      ],
      tech: ["JavaScript ES6", "SVG Visualizations", "CSS Glassmorphism", "WebSockets"],
      demoUrl: "https://minhne2194.github.io/My-portfolio/#projects",
      repoUrl: "https://github.com/Minhne2194/My-portfolio"
    },
    4: {
      title: "Nexus Cloud Ops - Infrastructure Monitor",
      category: "Data & Cloud Infrastructure",
      image: "assets/images/project4.jpg",
      description: "A mission-critical infrastructure monitoring suite for multi-region cloud services. Tracks cluster CPU/RAM health, network traffic maps, latency spikes, and automated threat alert streams.",
      features: [
        "Global network traffic topology map visualization",
        "Real-time server cluster node health indicators (healthy/warning/critical)",
        "Proactive anomaly alert logs with severity filtering",
        "Responsive multi-column desktop and collapsible mobile dashboard"
      ],
      tech: ["HTML5", "CSS3 Grid", "JavaScript", "SVG Maps", "Cloud Native"],
      demoUrl: "https://minhne2194.github.io/My-portfolio/#projects",
      repoUrl: "https://github.com/Minhne2194/My-portfolio"
    }
  };

  // 3. Modal Opening & Closing
  const projectModal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalBodyContent = document.getElementById('modal-body-content');
  const viewDetailBtns = document.querySelectorAll('.view-details-btn');

  const openProjectModal = (projectId) => {
    const project = projectData[projectId];
    if (!project) return;

    modalBodyContent.innerHTML = `
      <div class="modal-img-wrapper">
        <img src="${project.image}" alt="${project.title}" style="width:100%;height:100%;object-fit:cover;">
      </div>
      <span class="section-tag">${project.category}</span>
      <h3 id="modal-title">${project.title}</h3>
      <p>${project.description}</p>
      
      <div class="modal-meta-grid">
        <div class="meta-item">
          <strong>Architecture</strong>
          <span>Responsive Web App</span>
        </div>
        <div class="meta-item">
          <strong>Status</strong>
          <span>Production Ready</span>
        </div>
      </div>

      <h4 style="font-size:1.05rem; margin-bottom:0.6rem; color:var(--text-primary);">Key Capabilities:</h4>
      <ul style="list-style:disc; margin-left:1.25rem; margin-bottom:1.5rem; color:var(--text-secondary); font-size:0.9rem; display:flex; flex-direction:column; gap:0.4rem;">
        ${project.features.map(f => `<li>${f}</li>`).join('')}
      </ul>

      <div class="project-tech" style="margin-bottom:1.5rem;">
        ${project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
      </div>

      <div class="project-actions">
        <a href="${project.demoUrl}" class="btn btn-primary btn-sm">Live Demo</a>
        <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">GitHub Repository</a>
      </div>
    `;

    projectModal.classList.add('active');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  };

  const closeProjectModal = () => {
    projectModal.classList.remove('active');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  viewDetailBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-id');
      openProjectModal(projectId);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        closeProjectModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && projectModal.classList.contains('active')) {
        closeProjectModal();
      }
    });
  }

  // ----------------------------------------------------------------------------
  // EXTRA 3: Interactive Contact Form with Validation & Feedback Toast
  // ----------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');
  const charCounter = document.getElementById('current-chars');
  const submitBtn = document.getElementById('submit-btn');
  const toast = document.getElementById('toast');
  const toastTitle = document.getElementById('toast-title');
  const toastDesc = document.getElementById('toast-desc');

  // Character Counter for Message Textarea
  if (messageInput && charCounter) {
    messageInput.addEventListener('input', () => {
      charCounter.textContent = messageInput.value.length;
    });
  }

  // Helper validation functions
  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email.trim());
  };

  const setValidationState = (input, isValid) => {
    if (isValid) {
      input.classList.remove('is-invalid');
      input.classList.add('is-valid');
    } else {
      input.classList.remove('is-valid');
      input.classList.add('is-invalid');
    }
  };

  // Real-time Input Validation
  if (nameInput) {
    nameInput.addEventListener('input', () => {
      setValidationState(nameInput, nameInput.value.trim().length >= 2);
    });
  }

  if (emailInput) {
    emailInput.addEventListener('input', () => {
      setValidationState(emailInput, validateEmail(emailInput.value));
    });
  }

  if (subjectInput) {
    subjectInput.addEventListener('input', () => {
      setValidationState(subjectInput, subjectInput.value.trim().length >= 3);
    });
  }

  if (messageInput) {
    messageInput.addEventListener('input', () => {
      setValidationState(messageInput, messageInput.value.trim().length >= 10);
    });
  }

  // Show Toast Notification Helper
  const showToast = (title, message, isSuccess = true) => {
    if (!toast) return;

    toastTitle.textContent = title;
    toastDesc.textContent = message;
    
    if (isSuccess) {
      toast.style.borderLeftColor = 'var(--success)';
    } else {
      toast.style.borderLeftColor = 'var(--danger)';
    }

    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);
  };

  // Form Submission Handler
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const isNameValid = nameInput.value.trim().length >= 2;
      const isEmailValid = validateEmail(emailInput.value);
      const isSubjectValid = subjectInput.value.trim().length >= 3;
      const isMessageValid = messageInput.value.trim().length >= 10;

      setValidationState(nameInput, isNameValid);
      setValidationState(emailInput, isEmailValid);
      setValidationState(subjectInput, isSubjectValid);
      setValidationState(messageInput, isMessageValid);

      if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid) {
        showToast('Validation Error', 'Please check all required fields before submitting.', false);
        return;
      }

      // Simulate sending state
      const originalBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>Sending...</span>`;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;

        // Success Toast
        showToast('Message Sent!', `Thank you ${nameInput.value.trim()}, your message has been received.`, true);

        // Reset form & classes
        contactForm.reset();
        charCounter.textContent = '0';
        [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
          input.classList.remove('is-valid');
          input.classList.remove('is-invalid');
        });
      }, 1000);
    });
  }

});
