document.addEventListener('DOMContentLoaded', function() {

    const sidebar = document.getElementById('sidebar');
    const menuBtn = document.getElementById('menuBtn');
    const closeBtn = document.getElementById('closeBtn');
    const navLinks = document.querySelectorAll('.nav-links a');

    menuBtn.addEventListener('click', function() {
        sidebar.classList.add('active');
    });

    closeBtn.addEventListener('click', function() {
        sidebar.classList.remove('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            sidebar.classList.remove('active');
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            targetSection.scrollIntoView({ behavior: 'smooth' });
        });
    });

    document.addEventListener('click', function(e) {
        if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
            sidebar.classList.remove('active');
        }
    });

    const parallaxBg = document.querySelector('.parallax-bg');

    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;
        
        if (parallaxBg) {
            parallaxBg.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        }
    });

    const video = document.getElementById('featuredVideo');

    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                video.play();
            } else {
                video.pause();
            }
        });
    }, {
        threshold: 0.5 
    });

    if (video) {
        videoObserver.observe(video);
    }
    
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });

        card.addEventListener('click', function() {
            const projectName = this.querySelector('h3').textContent;
            alert(`You clicked on: ${projectName}\n\nThis demonstrates click event handling!`);
        });
    });

    document.addEventListener('keydown', function(e) {
        // Press 'D' for Dark Mode
        if (e.key === 'd' || e.key === 'D') {
            document.body.classList.add('dark-mode');
            console.log('Dark mode activated!');
        }
        
        // Press 'L' for Light Mode
        if (e.key === 'l' || e.key === 'L') {
            document.body.classList.remove('dark-mode');
            console.log('Light mode activated!');
        }

        // Press 'ESC' to close sidebar
        if (e.key === 'Escape') {
            sidebar.classList.remove('active');
        }
    });

    const skillBars = document.querySelectorAll('.skill-progress');

    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const progress = progressBar.getAttribute('data-progress');
                
                setTimeout(() => {
                    progressBar.style.width = progress + '%';
                }, 100);
            }
        });
    }, {
        threshold: 0.5
    });

    skillBars.forEach(bar => {
        skillsObserver.observe(bar);
    });

    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Display confirmation
        alert(`Thank you, ${name}!\n\nYour message has been received.\n\nEmail: ${email}\n\nThis demonstrates form submit event handling!`);

        // Reset form
        contactForm.reset();
    });

    const ctaBtn = document.querySelector('.cta-btn');

    ctaBtn.addEventListener('click', function() {
        // Scroll to projects section
        document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
    });

    const sections = document.querySelectorAll('.section');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.2
    });

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        sectionObserver.observe(section);
    });
    
    const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');

    formInputs.forEach(input => {
        //highlight border
        input.addEventListener('focus', function() {
            this.style.borderColor = '#3498db';
            this.style.borderWidth = '3px';
        });

        //reset border
        input.addEventListener('blur', function() {
            this.style.borderColor = '#ddd';
            this.style.borderWidth = '2px';
        });

        //real-time validation
        input.addEventListener('input', function() {
            if (this.value.length > 0) {
                this.style.backgroundColor = '#e8f5e9';
            } else {
                this.style.backgroundColor = '#fff';
            }
        });
    });

    console.log('=================================');
    console.log('EVENT DRIVEN PROGRAMMING - ACTIVE');
    console.log('=================================');
    console.log('✓ Scroll Events: Parallax Effect');
    console.log('✓ Click Events: Sidebar Navigation');
    console.log('✓ Mouse Events: Project Cards Hover');
    console.log('✓ Keyboard Events: Dark/Light Mode (D/L)');
    console.log('✓ IntersectionObserver: Video & Skills');
    console.log('✓ Form Events: Contact Form Submit');
    console.log('=================================');
});

window.addEventListener('resize', function() {
    // Close sidebar on resize to prevent layout issues
    const sidebar = document.getElementById('sidebar');
    if (window.innerWidth > 768) {
        sidebar.classList.remove('active');
    }
});

window.addEventListener('load', function() {
    console.log('All resources loaded! Portfolio is ready.');
    
    // Add a welcome animation to hero section
    const heroContent = document.querySelector('.hero-content');
    heroContent.style.animation = 'fadeInUp 1s ease';
});