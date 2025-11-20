document.addEventListener('DOMContentLoaded', function() {
    // Header shadow effect
    const header = document.getElementById("header");
    const hero = document.querySelector(".about-hero");
    
    if (header && hero) {
        window.addEventListener("scroll", () => {
            const heroBottom = hero.getBoundingClientRect().bottom;
            
            if (heroBottom <= 0) {
                header.classList.add("shadow");
            } else {
                header.classList.remove("shadow");
            }
        });
    }
    
    // Team expansion toggle
    const teamToggle = document.querySelector('.team-toggle');
    if (teamToggle) {
        teamToggle.addEventListener('click', function() {
            const teamGrid = document.querySelector('.team-grid');
            if (teamGrid) {
                teamGrid.classList.toggle('expanded');
                
                if (teamGrid.classList.contains('expanded')) {
                    this.innerHTML = 'Show Less <i class="fas fa-chevron-up"></i>';
                    
                    // Load additional team members dynamically
                    loadAdditionalTeamMembers();
                } else {
                    this.innerHTML = 'View Full Team <i class="fas fa-chevron-down"></i>';
                }
            }
        });
    }
    
    // Testimonial slider
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.testimonial-prev');
    const nextBtn = document.querySelector('.testimonial-next');
    
    let currentTestimonial = 0;
    
    function showTestimonial(index) {
        testimonialCards.forEach(card => card.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        testimonialCards[index].classList.add('active');
        dots[index].classList.add('active');
        currentTestimonial = index;
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            let nextIndex = currentTestimonial + 1;
            if (nextIndex >= testimonialCards.length) nextIndex = 0;
            showTestimonial(nextIndex);
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            let prevIndex = currentTestimonial - 1;
            if (prevIndex < 0) prevIndex = testimonialCards.length - 1;
            showTestimonial(prevIndex);
        });
    }
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => showTestimonial(index));
    });
    
    // Auto-rotate testimonials
    setInterval(() => {
        let nextIndex = currentTestimonial + 1;
        if (nextIndex >= testimonialCards.length) nextIndex = 0;
        showTestimonial(nextIndex);
    }, 8000);
    
    // Animated counter for stats
    const statNumbers = document.querySelectorAll('.stat-number');
    
    function animateCounters() {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-count'));
            const duration = 2000;
            const start = 0;
            const increment = target / (duration / 16);
            let current = start;
            
            const timer = setInterval(() => {
                current += increment;
                stat.textContent = Math.floor(current);
                
                if (current >= target) {
                    stat.textContent = target.toLocaleString();
                    clearInterval(timer);
                }
            }, 16);
        });
    }
    
    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                
                // If it's the impact section, animate counters
                if (entry.target.classList.contains('impact-section')) {
                    animateCounters();
                }
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('[data-scroll]').forEach(el => {
        observer.observe(el);
        
        // Set custom delay if specified
        const delay = el.getAttribute('data-delay');
        if (delay) {
            el.style.transitionDelay = delay;
        }
    });
    
    // FAQ Accordion functionality
    const faqCards = document.querySelectorAll('.faq-card');
    
    faqCards.forEach(card => {
        const question = card.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Close all other open FAQs
            faqCards.forEach(otherCard => {
                if (otherCard !== card && otherCard.classList.contains('active')) {
                    otherCard.classList.remove('active');
                }
            });
            
            // Toggle current FAQ
            card.classList.toggle('active');
        });
    });
});

function loadAdditionalTeamMembers() {
    // This would typically be an API call in a real application
    // For demo purposes, we'll simulate loading additional team members
    
    const teamGrid = document.querySelector('.team-grid');
    if (!teamGrid) return;
    
    // Check if additional members are already loaded
    if (teamGrid.querySelectorAll('.team-card').length > 4) return;
    
    // Simulate loading delay
    setTimeout(() => {
        const additionalMembers = [
            {
                name: "Paul Kamau",
                role: "Lead Developer",
                bio: "Full-stack developer with expertise in secure voting systems.",
                img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
            },
            {
                name: "Winnie Adhiambo",
                role: "UX Designer",
                bio: "Creating intuitive interfaces for diverse African users.",
                img: "https://images.unsplash.com/photo-1554151228-14d9def656e4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=686&q=80"
            },
            {
                name: "Joseph Kariuki",
                role: "Data Analyst",
                bio: "Transforming raw poll data into actionable insights.",
                img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
            },
            {
                name: "Grace Mwangi",
                role: "Community Lead",
                bio: "Building relationships with local communities across Africa.",
                img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80"
            }
        ];
        
        additionalMembers.forEach(member => {
            const memberHTML = `
                <div class="team-card" data-scroll="fade-in">
                    <div class="team-image">
                        <img src="${member.img}" alt="${member.name}">
                        <div class="team-overlay">
                            <div class="team-social">
                                <a href="#"><i class="fab fa-linkedin-in"></i></a>
                                <a href="#"><i class="fab fa-twitter"></i></a>
                            </div>
                        </div>
                    </div>
                    <div class="team-info">
                        <h4 class="team-name">${member.name}</h4>
                        <p class="team-role">${member.role}</p>
                        <p class="team-bio">${member.bio}</p>
                    </div>
                </div>
            `;
            
            teamGrid.insertAdjacentHTML('beforeend', memberHTML);
        });
    }, 500);
}