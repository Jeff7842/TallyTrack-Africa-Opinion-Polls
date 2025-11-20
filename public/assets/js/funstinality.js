document.addEventListener('DOMContentLoaded', function() {
    // Initialize sidebar toggle with animation
    const sidebar = document.querySelector('.sidebar');
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    
    // Enhanced sidebar toggle with animation
    sidebarToggle.addEventListener('click', function() {
        sidebar.classList.toggle('collapsed');
        document.body.classList.toggle('sidebar-collapsed');
        document.body.classList.toggle('sidebar-open');
        const icon = this.querySelector('i');
        

        if (sidebar.classList.contains('collapsed')) {
            icon.classList.remove('fa-chevron-left');
            icon.classList.add('fa-chevron-right');
        
        } 
        else {
            icon.classList.remove('fa-chevron-right');
            icon.classList.add('fa-chevron-left');
            
        }
    });
    
    // Mobile menu with smooth animation
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            sidebar.classList.add('show');
            document.body.style.overflow = 'hidden';
        });
    }
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(e) {
        if (window.innerWidth < 768 && !sidebar.contains(e.target) && 
            e.target !== mobileMenuToggle && !mobileMenuToggle.contains(e.target)) {
            sidebar.classList.remove('show');
            document.body.style.overflow = '';
        }
    });
    
    // Enhanced navigation with smooth scrolling
    const navItems = document.querySelectorAll('.nav-item');
    const pageSections = document.querySelectorAll('.page-section');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all nav items
            navItems.forEach(navItem => {
                navItem.classList.remove('active');
            });
            
            // Add active class to clicked nav item
            this.classList.add('active');
            
            // Get the target page from data attribute
            const targetPage = this.getAttribute('data-page');
            
            // Hide all page sections with fade out
            pageSections.forEach(section => {
                section.classList.remove('active');
            });
            
            // Show the target page section with fade in
            const targetSection = document.getElementById(`${targetPage}-section`);
            if (targetSection) {
                setTimeout(() => {
                    targetSection.classList.add('active');
                }, 10);
            }
            
            // Close sidebar on mobile after selection
            if (window.innerWidth < 768) {
                sidebar.classList.remove('show');
                document.body.style.overflow = '';
            }
            
            // Smooth scroll to top
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    });
    
    // Enhanced tab functionality
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabContainer = this.closest('.polls-tabs, .news-tabs, .history-tabs, .reports-tabs, .create-tabs, .settings-tabs');
            
            // Remove active class from all tabs in this container
            tabContainer.querySelectorAll('.tab-btn').forEach(tab => {
                tab.classList.remove('active');
            });
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Get the target tab content
            const targetTab = this.getAttribute('data-tab');
            
            // Handle tab content switching based on context
            if (tabContainer.classList.contains('settings-tabs')) {
                const settingsSections = document.querySelectorAll('.settings-section');
                settingsSections.forEach(section => {
                    section.classList.remove('active');
                });
                
                const targetSection = document.getElementById(`${targetTab}-settings`);
                if (targetSection) {
                    setTimeout(() => {
                        targetSection.classList.add('active');
                    }, 10);
                }
            }
        });
    });
    
    // Handle "Other" category selection
// Update the category change event listener in funstinality.js
document.getElementById('poll-category').addEventListener('change', function() {
    const otherContainer = document.getElementById('other-category-container');
    const otherInput = document.getElementById('other-category-input');
    
    if (this.value === 'Other(Kindly Specifiy)') {
        otherContainer.style.display = 'block';
        otherInput.required = true;
        otherInput.maxLength = 20; // Set maximum characters to 20
        
        // Add character counter
        const charCounter = document.createElement('div');
        charCounter.className = 'char-counter';
        charCounter.textContent = '0/20';
        otherContainer.appendChild(charCounter);
        
        // Update counter on input
        otherInput.addEventListener('input', function() {
            charCounter.textContent = `${this.value.length}/20`;
            if (this.value.length >= 20) {
                charCounter.style.color = 'var(--error-color)';
            } else {
                charCounter.style.color = 'var(--text-secondary)';
            }
        });
    } else {
        otherContainer.style.display = 'none';
        otherInput.required = false;
        // Remove any existing counter
        const existingCounter = otherContainer.querySelector('.char-counter');
        if (existingCounter) {
            otherContainer.removeChild(existingCounter);
        }
    }
});

document.getElementById('other-category-input').addEventListener('input', function(e) {
    const input = e.target.value.toLowerCase();
    const suggestions = popularCategories.filter(cat => 
        cat.toLowerCase().includes(input)
    );
    
    // Display suggestions (implementation depends on your UI)
    showSuggestions(suggestions);
});

    // Enhanced add option functionality
    const addOptionBtn = document.querySelector('.add-option');
    const optionsList = document.querySelector('.options-list');
    addOptionBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const optionCount = optionsList.querySelectorAll('.option-item').length;
        
        if (optionCount < 10) { // Increased from 6 to 10
            const newOption = document.createElement('div');
            newOption.className = 'option-item';
            newOption.innerHTML = `
                <div class="option-image-upload">
                    <input type="file" class="option-image-input" accept="image/*">
                    <label class="option-image-label">
                        <i class="fas fa-image"></i>
                    </label>
                </div>
                <input type="text" class="option-input" placeholder="Option ${optionCount + 1}" required>
                <button type="button" class="option-remove">
                    <i class="fas fa-times"></i>
                </button>
                ${optionCount === 5 ? `<div class="option-other">
                    <input type="text" class="other-input" placeholder="Other (max 20 chars)" maxlength="20">
                </div>` : ''}
            `;
            
        } else {
            otherContainer.style.display = 'none';
            document.createElement('div').required = false;
        }
    });

    document.querySelector('#poll-duration').addEventListener('change', function() {
        // First, remove any existing custom duration inputs
        const existingCustomDuration = this.parentNode.querySelector('.custom-duration-row');
        if (existingCustomDuration) {
            // Add fade-out animation before removal
            existingCustomDuration.style.opacity = '0';
            existingCustomDuration.style.height = '0';
            existingCustomDuration.style.margin = '0';
            existingCustomDuration.style.padding = '0';
            existingCustomDuration.style.overflow = 'hidden';
            existingCustomDuration.style.transition = 'all 0.3s ease';
            
            setTimeout(() => {
                existingCustomDuration.remove();
            }, 300);
        }
    
        // If "Custom..." is selected, create new inputs
        if (this.value === 'Custom...') {
            const customDuration = document.createElement('div');
            customDuration.className = 'custom-duration-row form-row';
            
            // Set initial state for animation
            customDuration.style.opacity = '0';
            customDuration.style.transform = 'translateY(-10px)';
            
            customDuration.innerHTML = `
                <div class="form-group">
                    <label class="form-label">Start Date/Time</label>
                    <input type="datetime-local" class="form-input start-datetime" required>
                </div>
                <div class="form-group">
                    <label class="form-label">End Date/Time</label>
                    <input type="datetime-local" class="form-input end-datetime" required>
                </div>
            `;
            
            this.parentNode.appendChild(customDuration);
            
            // Animate in
            setTimeout(() => {
                customDuration.style.opacity = '1';
                customDuration.style.transform = 'translateY(0)';
                customDuration.style.transition = 'all 0.3s ease';
            }, 10);
            
            const datetimeInputs = customDuration.querySelectorAll('input[type="datetime-local"]');
            datetimeInputs.forEach(input => {
                // Hide the default calendar dropdown icon
                input.style.position = 'relative';
                input.style.paddingRight = '30px';
                
                // Prevent typing in the input
                input.addEventListener('keydown', (e) => {
                    e.preventDefault();
                });
            });
        }
    });
    
    // Add validation to ensure end date is after start date
    document.addEventListener('change', function(e) {
        if (e.target.classList.contains('end-datetime')) {
            const startInput = e.target.closest('.custom-duration-row').querySelector('.start-datetime');
            if (startInput.value && new Date(e.target.value) <= new Date(startInput.value)) {
                alert('End date must be after start date');
                e.target.value = '';
            }
        }
    });
    
    if (addOptionBtn && optionsList) {
        addOptionBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const optionCount = optionsList.querySelectorAll('.option-item').length;
            
            if (optionCount < 6) {
                const newOption = document.createElement('div');
                newOption.className = 'option-item';
                newOption.innerHTML = `
                    <input type="text" class="option-input" placeholder="Option ${optionCount + 1}" required>
                    <button type="button" class="option-remove">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                newOption.style.opacity = '0';
                newOption.style.transform = 'translateY(10px)';
                optionsList.insertBefore(newOption, addOptionBtn);
                
                // Animate the new option in
                setTimeout(() => {
                    newOption.style.opacity = '1';
                    newOption.style.transform = 'translateY(0)';
                    newOption.style.transition = 'all 0.3s ease';
                }, 10);
                
                // Add event listener to new remove button
                newOption.querySelector('.option-remove').addEventListener('click', function() {
                    newOption.style.opacity = '0';
                    newOption.style.transform = 'translateY(-10px)';
                    setTimeout(() => {
                        optionsList.removeChild(newOption);
                    }, 300);
                });
            } else {
                // Show a more elegant alert
                const alert = document.createElement('div');
                alert.className = 'max-options-alert';
                alert.innerHTML = `
                    <div class="alert-content">
                        <i class="fas fa-info-circle"></i>
                        <span>Maximum of 6 options allowed</span>
                    </div>
                `;
                document.body.appendChild(alert);
                
                setTimeout(() => {
                    alert.classList.add('show');
                }, 10);
                
                setTimeout(() => {
                    alert.classList.remove('show');
                    setTimeout(() => {
                        document.body.removeChild(alert);
                    }, 300);
                }, 3000);
            }
        });
    }
    
    // Initialize all remove buttons
    const removeButtons = document.querySelectorAll('.option-remove');
    removeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const optionItem = this.parentElement;
            optionItem.style.opacity = '0';
            optionItem.style.transform = 'translateY(-10px)';
            setTimeout(() => {
                optionItem.remove();
            }, 300);
        });
    });
    
    // Enhanced poll preview update functionality
    const pollTitleInput = document.getElementById('poll-title');
    const pollDescriptionInput = document.getElementById('poll-description');
    const pollCategorySelect = document.getElementById('poll-category');
    const previewPollTitle = document.querySelector('.preview-poll-title');
    const previewQuestion = document.querySelector('.preview-question');
    const previewHeader = document.querySelector('.preview-header');
    const previewOptions = document.querySelector('.preview-options');
    
    if (pollTitleInput && previewPollTitle) {
        pollTitleInput.addEventListener('input', function() {
            previewPollTitle.textContent = this.value || 'Your Poll Title Will Appear Here';
        });
    }
    
    if (pollDescriptionInput && previewQuestion) {
        pollDescriptionInput.addEventListener('input', function() {
            previewQuestion.textContent = this.value || 'Your poll question description will appear in this section to provide context for voters.';
        });
    }
    
    if (pollCategorySelect && previewHeader) {
        pollCategorySelect.addEventListener('change', function() {
            const category = this.value.toLowerCase().replace(' ', '-');
            previewHeader.className = `preview-header theme-${category}`;
            if (!this.value) {
                previewHeader.className = 'preview-header';
            }
        });
    }
    
    // Enhanced image upload preview
    const imageUpload = document.querySelector('.image-upload');
    const pollImageInput = document.getElementById('poll-image');
    const uploadLabel = document.querySelector('.upload-label');
    
    if (pollImageInput && uploadLabel) {
        pollImageInput.addEventListener('change', function(e) {
            if (this.files && this.files[0]) {
                const reader = new FileReader();
                
                reader.onload = function(e) {
                    uploadLabel.innerHTML = `
                        <img src="${e.target.result}" alt="Preview" class="upload-preview">
                        <span class="change-image">Change Image</span>
                    `;
                    uploadLabel.classList.add('has-image');
                }
                
                reader.readAsDataURL(this.files[0]);
            }
        });
    }
    
    // Initialize charts with enhanced colors
    initCharts();
    
    // Enhanced form submission
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            // Show a success message
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = `
                <i class="fas fa-check"></i> Success!
            `;
            submitBtn.style.backgroundColor = 'var(--success-color)';
            
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.backgroundColor = '';
            }, 2000);
        });
    });
    
    // Set first nav item and page as active by default
    if (navItems.length > 0 && pageSections.length > 0) {
        navItems[0].classList.add('active');
        pageSections[0].classList.add('active');
    }
    
    // Set first tab as active in each tab container
    const tabContainers = document.querySelectorAll('.polls-tabs, .news-tabs, .history-tabs, .reports-tabs, .create-tabs, .settings-tabs');
    tabContainers.forEach(container => {
        const firstTab = container.querySelector('.tab-btn');
        if (firstTab) {
            firstTab.classList.add('active');
        }
    });
    
    // Set first settings section as active
    const firstSettingsSection = document.querySelector('.settings-section');
    if (firstSettingsSection) {
        firstSettingsSection.classList.add('active');
    }

    // Voting Section Functionality
    const votingCards = document.querySelectorAll('.voting-card');
    const candidates = document.querySelectorAll('.candidate');
    const scrollIndicator = document.querySelector('.scroll-indicator');
    const commentsTabs = document.querySelectorAll('.comments-header .tab-btn');
    const commentInput = document.querySelector('.comment-input');
    const reactionButtons = document.querySelectorAll('.reaction-btn');

    // Sample voting data
    const votingData = [
        {
            id: 1,
            title: "National Anthem Modernization",
            thumbnail: "img/poll1.jpg",
            candidates: [
                { name: "Yes, with modifications", percentage: 42 },
                { name: "No, keep traditional", percentage: 35 },
                { name: "Complete rewrite", percentage: 23 }
            ]
        },
        {
            id: 2,
            title: "Term Limits for Legislators",
            thumbnail: "img/poll2.jpg",
            candidates: [
                { name: "Yes, 2 terms max", percentage: 58 },
                { name: "No, voters decide", percentage: 32 },
                { name: "Other solution", percentage: 10 }
            ]
        },
        // Add more voting cards here
    ];

    // Handle candidate selection
    candidates.forEach(candidate => {
        candidate.addEventListener('click', function() {
            const card = this.closest('.voting-card');
            const allCandidates = card.querySelectorAll('.candidate');
            
            allCandidates.forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
            
            // Update percentage (simulated)
            const percentage = this.querySelector('.candidate-percentage');
            const currentPercentage = parseInt(percentage.textContent);
            percentage.textContent = `${currentPercentage + 1}%`;
        });
    });

    // Scroll indicator functionality
    let scrollTimeout;
    const votingContent = document.querySelector('.voting-content');

    votingContent.addEventListener('scroll', function() {
        clearTimeout(scrollTimeout);
        scrollIndicator.classList.remove('visible');
        
        scrollTimeout = setTimeout(() => {
            if (votingContent.scrollTop < votingContent.scrollHeight - votingContent.clientHeight - 100) {
                scrollIndicator.classList.add('visible');
            }
        }, 5000);
    });

    // Comments tab switching
    commentsTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            commentsTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Load appropriate comments based on tab
            const tabType = this.dataset.tab;
            loadComments(tabType);
        });
    });

    // Handle comment input
    commentInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && this.value.trim()) {
            addComment(this.value.trim());
            this.value = '';
        }
    });

    // Handle reaction buttons
    reactionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const reaction = this.dataset.reaction;
            addReaction(reaction);
        });
    });

    // Helper functions
    function loadComments(type) {
        const commentsList = document.querySelector('.comments-list');
        // Simulate loading comments
        commentsList.innerHTML = `
            <div class="comment">
                <div class="comment-header">
                    <img src="img/avatar1.jpg" alt="User Avatar" class="comment-avatar">
                    <span class="comment-author">John Doe</span>
                    <span class="comment-time">2 minutes ago</span>
                </div>
                <p class="comment-text">This is a great initiative! I fully support this change.</p>
                <div class="comment-reactions">
                    <button class="reaction-btn"><i class="fas fa-thumbs-up"></i> 5</button>
                    <button class="reaction-btn"><i class="fas fa-heart"></i> 3</button>
                </div>
            </div>
        `;
    }

    function addComment(text) {
        const commentsList = document.querySelector('.comments-list');
        const comment = document.createElement('div');
        comment.className = 'comment';
        comment.innerHTML = `
            <div class="comment-header">
                <img src="img/avatar1.jpg" alt="User Avatar" class="comment-avatar">
                <span class="comment-author">You</span>
                <span class="comment-time">Just now</span>
            </div>
            <p class="comment-text">${text}</p>
            <div class="comment-reactions">
                <button class="reaction-btn"><i class="fas fa-thumbs-up"></i> 0</button>
                <button class="reaction-btn"><i class="fas fa-heart"></i> 0</button>
            </div>
        `;
        commentsList.insertBefore(comment, commentsList.firstChild);
    }

    function addReaction(reaction) {
        // Handle reaction logic here
        console.log(`Added ${reaction} reaction`);
    }

    // Initialize comments
    loadComments('top-chats');
});

// Enhanced charts initialization
function initCharts() {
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
                    borderColor: '#4361ee',
                    backgroundColor: 'rgba(67, 97, 238, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#fff',
                    pointBorderColor: '#4361ee',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            font: {
                                family: 'Inter',
                                size: 13
                            },
                            padding: 20
                        }
                    },
                    tooltip: {
                        backgroundColor: '#2b2d42',
                        titleFont: {
                            family: 'Inter',
                            size: 14,
                            weight: 'bold'
                        },
                        bodyFont: {
                            family: 'Inter',
                            size: 13
                        },
                        padding: 12,
                        cornerRadius: 8
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(141, 153, 174, 0.1)'
                        },
                        ticks: {
                            font: {
                                family: 'Inter'
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            font: {
                                family: 'Inter'
                            }
                        }
                    }
                }
            }
        });
    }
    
    // Category Chart - Doughnut
    const categoryCtx = document.getElementById('categoryChart');
    if (categoryCtx) {
        new Chart(categoryCtx, {
            type: 'doughnut',
            data: {
                labels: ['Governance', 'Economy', 'Constitution', 'National Identity', 'Development', 'Freedom', 'Justice'],
                datasets: [{
                    data: [25, 20, 15, 12, 10, 10, 8],
                    backgroundColor: [
                        '#4361ee',
                        '#f8961e',
                        '#ef233c',
                        '#06d6a0',
                        '#84a98c',
                        '#4cc9f0',
                        '#7209b7'
                    ],
                    borderWidth: 0,
                    hoverOffset: 15
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            font: {
                                family: 'Inter',
                                size: 12
                            },
                            padding: 20,
                            usePointStyle: true,
                            pointStyle: 'circle'
                        }
                    },
                    tooltip: {
                        backgroundColor: '#2b2d42',
                        titleFont: {
                            family: 'Inter',
                            size: 14,
                            weight: 'bold'
                        },
                        bodyFont: {
                            family: 'Inter',
                            size: 13
                        },
                        padding: 12,
                        cornerRadius: 8
                    }
                },
                cutout: '70%'
            }
        });
    }
    
    // Distribution Chart - Bar
    const distributionCtx = document.getElementById('distributionChart');
    if (distributionCtx) {
        new Chart(distributionCtx, {
            type: 'bar',
            data: {
                labels: ['18-24', '25-34', '35-44', '45-54', '55-64', '65+'],
                datasets: [{
                    label: 'Voters by Age',
                    data: [15, 30, 25, 15, 10, 5],
                    backgroundColor: '#7209b7',
                    borderWidth: 0,
                    borderRadius: 6,
                    hoverBackgroundColor: '#5a07a3'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: '#2b2d42',
                        titleFont: {
                            family: 'Inter',
                            size: 14,
                            weight: 'bold'
                        },
                        bodyFont: {
                            family: 'Inter',
                            size: 13
                        },
                        padding: 12,
                        cornerRadius: 8
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(141, 153, 174, 0.1)'
                        },
                        ticks: {
                            font: {
                                family: 'Inter'
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            font: {
                                family: 'Inter'
                            }
                        }
                    }
                }
            }
        });
    }
}

// Responsive adjustments with animation
window.addEventListener('resize', function() {
    // Close sidebar when resizing to desktop if it was open on mobile
    if (window.innerWidth >= 768) {
        const sidebar = document.querySelector('.sidebar');
        sidebar.classList.remove('show');
        document.body.style.overflow = '';
    }
});

// Add to the DOMContentLoaded event listener
const pollStyleSelect = document.createElement('select');
pollStyleSelect.innerHTML = `
    <option value="bars">Bars (Default)</option>
    <option value="bar-graph">Bar Graph</option>
    <option value="pie-chart">Pie Chart</option>
    <option value="scales">Scales</option>
    <option value="qa">Q&A Style</option>
    <option value="cards">Card View</option>
    <option value="list">List View</option>
    <option value="grid">Grid View</option>
`;

// Add ranking toggle
const rankingToggle = document.createElement('div');
rankingToggle.className = 'form-check';
rankingToggle.innerHTML = `
    <input id="ranking" name="ranking" type="checkbox" class="check-input" checked>
    <div class="check-content">
        <label for="ranking" class="check-label">Enable Ranking</label>
        <p class="check-description">Show options ordered by popularity</p>
    </div>
`;

// Add threshold input
const thresholdInput = document.createElement('div');
thresholdInput.className = 'form-group';
thresholdInput.innerHTML = `
    <label for="winning-threshold" class="form-label">Winning Threshold (%)</label>
    <input type="number" id="winning-threshold" class="form-input" min="0" max="100" placeholder="Leave empty for no threshold">
`;

// Add these controls to your poll creation form
document.querySelector('.create-poll-form .form-section:last-child').prepend(
    pollStyleSelect, rankingToggle, thresholdInput
);

// Function to render polls based on selected style
function renderPollResults(pollElement, results, style = 'bars') {
    // Clear existing results
    pollElement.querySelector('.poll-results').innerHTML = '';
    
    // Sort by ranking if enabled
    if (pollElement.querySelector('#ranking').checked) {
        results.sort((a, b) => b.percentage - a.percentage);
    }
    
    // Apply threshold if set
    const threshold = pollElement.querySelector('#winning-threshold').value;
    if (threshold) {
        results = results.filter(r => r.percentage >= threshold);
    }
    
    // Render based on selected style
    switch(style) {
        case 'bar-graph':
            renderBarGraph(pollElement, results);
            break;
        case 'pie-chart':
            renderPieChart(pollElement, results);
            break;
        // ... other cases
        default:
            renderBars(pollElement, results);
    }
}

document.querySelector('#poll-audience').addEventListener('change', function() {
    if (this.value === 'private') {
        const passwordInput = document.createElement('div');
        passwordInput.className = 'form-group';
        passwordInput.innerHTML = `
            <label for="poll-password" class="form-label">Access Code</label>
            <input type="text" id="poll-password" class="form-input" placeholder="Create access code" required>
        `;
        this.parentNode.appendChild(passwordInput);
    } else {
        const existing = document.querySelector('#poll-password');
        if (existing) existing.remove();
    }
});
// Function to navigate to voting page with poll ID
function navigateToPoll(pollId) {
    // Save the current page URL to session storage for back navigation
    sessionStorage.setItem('previousPage', window.location.href);
    window.location.href = `voting-page.html?poll=${pollId}`;
}

// Update the existing voting page navigation
document.querySelectorAll('[href="voting page.html"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        // Save the current page URL
        sessionStorage.setItem('previousPage', window.location.href);
        window.location.href = 'voting-page.html';
    });
});

 const supabase = supabase.createClient(
        'https://ewuyalhslafkrlmrpyam.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV3dXlhbGhzbGFma3JsbXJweWFtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE2MzQ0NDUsImV4cCI6MjA2NzIxMDQ0NX0.J-DRGJ6RHVY6FnN-UXx1UJk1exEPO9bEi3yog-SgSwg');
async function loadActivePolls() {
    const { data, error } = await supabase
        .from('polls')
        .select('*')
        .eq('status', 'active');

    if (error) console.error(error);
    else renderPolls(data);
}
async function castVote(poll_id, option_id, user_id) {
    const { data, error } = await supabase
        .from('votes')
        .insert([{ poll_id, option_id, user_id }]);
    if (error) {
        console.error(error);
        alert('Failed to submit vote.');
    } else {
        alert('Vote submitted successfully.');
    }
}
async function addComment(poll_id, user_id, comment_text) {
    const { data, error } = await supabase
        .from('comments')
        .insert([{ poll_id, user_id, comment_text }]);
    if (error) {
        console.error(error);
        alert('Failed to add comment.');
    } else {
        loadComments(poll_id); // refresh comments
    }
}
async function testSupabase() {
    let { data, error } = await supabase.from('polls').select('*');
    if (error) {
        console.error(error);
        alert('Supabase connection failed.');
    } else {
        console.log('Supabase connected:', data);
        alert('Supabase connected successfully.');
    }
}
testSupabase();


