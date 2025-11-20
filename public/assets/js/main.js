// Mobile menu toggle
//Scroll Animation with Intersection Observer
document.addEventListener('DOMContentLoaded', function() {
    const scrollElements = document.querySelectorAll('[data-scroll]');
    
    const elementInView = (el, percentageScroll = 100) => {
      const elementTop = el.getBoundingClientRect().top;
      return (
        elementTop <= 
        ((window.innerHeight || document.documentElement.clientHeight) * (percentageScroll/100))
      );
    };
    
    const displayScrollElement = (element) => {
      element.classList.add('is-visible');
    };
    
    const handleScrollAnimation = () => {
      scrollElements.forEach((el) => {
        if (elementInView(el, 75)) {
          displayScrollElement(el);
        }
      });
    };
    
    // Initialize on load
    window.addEventListener('load', () => {
      handleScrollAnimation();
    });
    
    // Listen for scroll events
    window.addEventListener('scroll', () => {
      throttle(handleScrollAnimation, 100);
    });
    
    // Throttle function for performance
    let throttleTimer;
    function throttle(callback, time) {
      if (throttleTimer) return;
      throttleTimer = true;
      setTimeout(() => {
        callback();
        throttleTimer = false;
      }, time);
    }
  });



document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const header = document.getElementById("header");
    const hero = document.getElementById("home");

    window.addEventListener("scroll", () => {
        const heroBottom = hero.getBoundingClientRect().bottom;
      
        if (heroBottom <= 0) {
          header.classList.add("shadow");
        } else {
          header.classList.remove("shadow");
        }
      });
    
    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('show');
        });
    }

    // Initialize charts
    initCharts();
});

function initCharts() {
    // Chart 1 - Doughnut
    const ctx1 = document.getElementById('chart1');
    if (ctx1) {
        new Chart(ctx1, {
            type: 'doughnut',
            data: {
                labels: ['Yes, with modifications', 'No, keep traditional', 'Complete rewrite'],
                datasets: [{
                    data: [42, 35, 23],
                    backgroundColor: [
                        '#00C853',
                        '#4CAF50',
                        '#81C784'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    // Chart 2 - Bar
    const ctx2 = document.getElementById('chart2');
    if (ctx2) {
        new Chart(ctx2, {
            type: 'bar',
            data: {
                labels: ['Yes, 2 terms max', 'No, voters decide', 'Other solution'],
                datasets: [{
                    label: 'Votes',
                    data: [58, 32, 10],
                    backgroundColor: '#2979FF',
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    // Chart 3 - Pie
    const ctx3 = document.getElementById('chart3');
    if (ctx3) {
        new Chart(ctx3, {
            type: 'pie',
            data: {
                labels: ['Yes, immediately', 'Pilot program first', 'No, not feasible'],
                datasets: [{
                    data: [38, 45, 17],
                    backgroundColor: [
                        '#FFC107',
                        '#FFB300',
                        '#FFA000'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    // Chart 4 - Polar Area
    const ctx4 = document.getElementById('chart4');
    if (ctx4) {
        new Chart(ctx4, {
            type: 'polarArea',
            data: {
                labels: ['Yes, absolutely', 'No, current laws suffice', 'Unsure'],
                datasets: [{
                    data: [67, 22, 11],
                    backgroundColor: [
                        '#FF1744',
                        '#EF5350',
                        '#E57373'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    // Trend Chart - Line
    const trendCtx = document.getElementById('trendChart');
    if (trendCtx) {
        new Chart(trendCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Monthly Participation',
                    data: [1200, 1900, 1500, 2000, 2500, 2200, 3000, 2800, 3500, 4000, 3800, 4500],
                    borderColor: '#00897B',
                    backgroundColor: 'rgba(0, 137, 123, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
}

// Add option functionality
document.addEventListener('DOMContentLoaded', function() {
    const addOptionBtn = document.querySelector('.options-list button');
    if (addOptionBtn) {
        addOptionBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const optionsList = this.parentElement;
            const optionCount = optionsList.querySelectorAll('.option-item').length;
            
            if (optionCount < 6) {
                const newOption = document.createElement('div');
                newOption.className = 'option-item';
                newOption.innerHTML = `
                    <input type="text" class="option-input" placeholder="Option ${optionCount + 1}">
                    <button type="button" class="option-remove">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                optionsList.insertBefore(newOption, this);
                
                // Add event listener to new remove button
                newOption.querySelector('.option-remove').addEventListener('click', function() {
                    optionsList.removeChild(newOption);
                });
            } else {
                alert('Maximum of 6 options allowed');
            }
        });
    }
    
    // Initialize all remove buttons
    const removeButtons = document.querySelectorAll('.option-remove');
    removeButtons.forEach(button => {
        button.addEventListener('click', function() {
            this.parentElement.remove();
        });
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Animation on scroll
document.addEventListener('DOMContentLoaded', function() {
    // Add 'js' class to html element for progressive enhancement
    document.documentElement.classList.add('js');
    
    // Intersection Observer for animations
    const animateOnScroll = function() {
      const elements = document.querySelectorAll('.section-animate');
      
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1
      });
      
      elements.forEach(element => {
        observer.observe(element);
      });
    };
    
    // Initialize
    animateOnScroll();
    
    // Re-run when new content is loaded (if you have dynamic content)
    document.addEventListener('newContentLoaded', animateOnScroll);
  });

  