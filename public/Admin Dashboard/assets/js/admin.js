// Admin Dashboard JavaScript

// DOM Elements
const menuToggle = document.querySelector('.menu-toggle');
const adminSidebar = document.querySelector('.admin-sidebar');
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.admin-section');
const logoutBtn = document.querySelector('.logout-btn');

// Chart.js Configuration
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.color = '#4b5563';
Chart.defaults.borderColor = '#e5e7eb';

// Initialize Charts
function initializeCharts() {
    // User Growth Chart
    const userGrowthCtx = document.getElementById('userGrowthChart');
    if (userGrowthCtx) {
        new Chart(userGrowthCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'New Users',
                    data: [1200, 1900, 3000, 5000, 6000, 7000],
                    borderColor: '#2563eb',
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            display: true,
                            drawBorder: false
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Poll Participation Chart
    const pollParticipationCtx = document.getElementById('pollParticipationChart');
    if (pollParticipationCtx) {
        new Chart(pollParticipationCtx, {
            type: 'bar',
            data: {
                labels: ['National Identity', 'Governance', 'Economy', 'Development'],
                datasets: [{
                    label: 'Participation Rate',
                    data: [75, 65, 85, 70],
                    backgroundColor: [
                        'rgba(37, 99, 235, 0.8)',
                        'rgba(34, 197, 94, 0.8)',
                        'rgba(234, 179, 8, 0.8)',
                        'rgba(239, 68, 68, 0.8)'
                    ]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            display: true,
                            drawBorder: false
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // User Analytics Chart
    const userAnalyticsCtx = document.getElementById('userAnalyticsChart');
    if (userAnalyticsCtx) {
        new Chart(userAnalyticsCtx, {
            type: 'doughnut',
            data: {
                labels: ['Active', 'Inactive', 'Suspended'],
                datasets: [{
                    data: [70, 20, 10],
                    backgroundColor: [
                        '#22c55e',
                        '#4b5563',
                        '#ef4444'
                    ]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    },
                    title: {
                        display: true,
                        text: 'User Distribution'
                    }
                }
            }
        });
    }

    // Poll Performance Chart
    const pollPerformanceCtx = document.getElementById('pollPerformanceChart');
    if (pollPerformanceCtx) {
        new Chart(pollPerformanceCtx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [{
                    label: 'Votes',
                    data: [1500, 2500, 3000, 2800],
                    borderColor: '#22c55e',
                    backgroundColor: 'rgba(34, 197, 94, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    },
                    title: {
                        display: true,
                        text: 'Poll Performance Over Time'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            display: true,
                            drawBorder: false
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }
}

// Navigation Functions
// Update handleNavigation function
function handleNavigation() {
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = item.querySelector('a').getAttribute('href').substring(1);
            
            // Update active states
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // Hide all sections
            sections.forEach(section => {
                section.classList.remove('active');
                section.style.display = 'none';
            });
            
            // Show target section
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
                targetSection.style.display = 'block';
                
                // Initialize specific section components if needed
                if (targetId === 'payments') {
                    initializePaymentManagement();
                }
            }
        });
    });
}

// Mobile Menu Toggle
function handleMobileMenu() {
    menuToggle.addEventListener('click', () => {
        adminSidebar.classList.toggle('active');
    });
}

// Logout Handler
function handleLogout() {
    logoutBtn.addEventListener('click', () => {
        // Add logout logic here
        window.location.href = 'admin-login.html';
    });
}

// Search Functionality
function handleSearch() {
    const searchInputs = document.querySelectorAll('.search-filter input');
    searchInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const table = e.target.closest('.admin-section').querySelector('table');
            
            if (table) {
                const rows = table.querySelectorAll('tbody tr');
                rows.forEach(row => {
                    const text = row.textContent.toLowerCase();
                    row.style.display = text.includes(searchTerm) ? '' : 'none';
                });
            }
        });
    });
}

// Filter Functionality
function handleFilters() {
    const filterSelects = document.querySelectorAll('.filter-group select');
    filterSelects.forEach(select => {
        select.addEventListener('change', (e) => {
            const filterValue = e.target.value.toLowerCase();
            const table = e.target.closest('.admin-section').querySelector('table');
            
            if (table) {
                const rows = table.querySelectorAll('tbody tr');
                rows.forEach(row => {
                    const cell = row.querySelector('td:nth-child(2)'); // Adjust index based on your table structure
                    if (cell) {
                        const cellValue = cell.textContent.toLowerCase();
                        row.style.display = filterValue === 'all' || cellValue === filterValue ? '' : 'none';
                    }
                });
            }
        });
    });
}

// Initialize Recent Activity
function initializeRecentActivity() {
    const activityList = document.querySelector('.activity-list');
    if (activityList) {
        const activities = [
            { type: 'user', text: 'New user registration', time: '5 minutes ago' },
            { type: 'poll', text: 'New poll created', time: '1 hour ago' },
            { type: 'vote', text: 'High voting activity detected', time: '2 hours ago' },
            { type: 'system', text: 'System maintenance completed', time: '1 day ago' }
        ];

        activities.forEach(activity => {
            const activityItem = document.createElement('div');
            activityItem.className = 'activity-item';
            activityItem.innerHTML = `
                <div class="activity-icon ${activity.type}">
                    <i class="fas fa-${getActivityIcon(activity.type)}"></i>
                </div>
                <div class="activity-content">
                    <p>${activity.text}</p>
                    <span>${activity.time}</span>
                </div>
            `;
            activityList.appendChild(activityItem);
        });
    }
}

function getActivityIcon(type) {
    const icons = {
        user: 'user-plus',
        poll: 'poll',
        vote: 'vote-yea',
        system: 'cog'
    };
    return icons[type] || 'circle';
}

// Initialize Security Dashboard
function initializeSecurityDashboard() {
    // System Health & Checks
    const lastScan = document.getElementById('last-scan');
    const vulnerabilities = document.getElementById('vulnerabilities');
    const threatsDetected = document.getElementById('threats-detected');
    const firewallStatus = document.getElementById('firewall-status');
    if (lastScan) lastScan.textContent = 'Today, 10:15 AM';
    if (vulnerabilities) vulnerabilities.textContent = '0';
    if (threatsDetected) threatsDetected.textContent = '0';
    if (firewallStatus) firewallStatus.textContent = 'Active';

    // Hazards & Alerts
    const alertsList = document.getElementById('security-alerts-list');
    if (alertsList) {
        alertsList.innerHTML = `
            <div class="alert-item">No hazards detected.</div>
            <div class="alert-item">All systems operational.</div>
        `;
    }

    // Additional Requests
    const requestsList = document.getElementById('security-requests-list');
    if (requestsList) {
        requestsList.innerHTML = `
            <div class="request-item">No pending requests.</div>
        `;
    }

    // Permissions Granted
    const permissionsList = document.getElementById('permissions-list');
    if (permissionsList) {
        permissionsList.innerHTML = `
            <li>Admin: Full Access</li>
            <li>Data Analyst: Reports, Polls</li>
            <li>Other: Custom Permissions</li>
        `;
    }

    // Action History
    const historyBody = document.getElementById('security-history-body');
    if (historyBody) {
        historyBody.innerHTML = `
            <tr><td>Login</td><td>Admin User</td><td>2024-06-01 09:00</td><td>Successful login</td></tr>
            <tr><td>Export</td><td>Admin User</td><td>2024-06-01 09:10</td><td>Exported user data</td></tr>
            <tr><td>Delete Poll</td><td>Admin User</td><td>2024-06-01 09:20</td><td>Poll #123 deleted</td></tr>
        `;
    }

    // Exported Data
    const exportedList = document.getElementById('exported-list');
    if (exportedList) {
        exportedList.innerHTML = `
            <li>Users Export - 2024-06-01</li>
            <li>Polls Export - 2024-05-30</li>
        `;
    }

    // Transactions Log
    const transactionsList = document.getElementById('transactions-list');
    if (transactionsList) {
        transactionsList.innerHTML = `
            <li>Payment #PAY-2024-001 - Completed</li>
            <li>Payment #PAY-2024-002 - Pending</li>
        `;
    }

    // Polls Activity
    const pollsActivityList = document.getElementById('polls-activity-list');
    if (pollsActivityList) {
        pollsActivityList.innerHTML = `
            <li>Created Poll: 2027 Presidential Approval</li>
            <li>Deleted Poll: Inflation Control</li>
        `;
    }

    // Admins Activity
    const adminsActivityList = document.getElementById('admins-activity-list');
    if (adminsActivityList) {
        adminsActivityList.innerHTML = `
            <li>Added Admin: Sarah Johnson</li>
            <li>Added Admin: David Kamau</li>
        `;
    }

    // Central Alerts Feed
    const alertsFeed = document.getElementById('alerts-feed');
    if (alertsFeed) {
        alertsFeed.innerHTML = `
            <div class="alert-feed-item">[09:00] Login from new device (Admin User)</div>
            <div class="alert-feed-item">[09:10] User data exported</div>
            <div class="alert-feed-item">[09:20] Poll #123 deleted</div>
        `;
    }
}

function initializeSettings() {
    // Profile Picture Upload/Preview
    const profilePicInput = document.getElementById('profile-pic-upload');
    const profilePicPreview = document.getElementById('admin-profile-pic');
    if (profilePicInput && profilePicPreview) {
        profilePicInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(evt) {
                    profilePicPreview.src = evt.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // Notifications Toggle
    const notificationsToggle = document.getElementById('notifications-toggle');
    const notificationsStatus = document.getElementById('notifications-status');
    if (notificationsToggle && notificationsStatus) {
        notificationsToggle.addEventListener('change', function() {
            notificationsStatus.textContent = notificationsToggle.checked ? 'Notifications On' : 'Notifications Off';
        });
    }

    // Theme Toggle (Dark/Bright)
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
        });
    }

    // Language Dropdown
    const languageSelect = document.getElementById('language-select');
    if (languageSelect) {
        languageSelect.addEventListener('change', function() {
            // Placeholder: Integrate with i18n system if available
            alert('Language changed to: ' + languageSelect.options[languageSelect.selectedIndex].text);
        });
    }

    // Useful Tools (placeholders)
    const tools = document.querySelectorAll('.tools-list .btn');
    tools.forEach(btn => {
        btn.addEventListener('click', function() {
            alert('This tool will be implemented soon.');
        });
    });
}

// Member Management Functions
let members = []; // This will store the members data

function initializeMemberManagement() {
    // Load initial members data
    loadMembers();
    
    // Initialize search functionality
    const searchInput = document.querySelector('.members-search input');
    searchInput.addEventListener('input', handleMemberSearch);
    
    // Initialize filters
    const filters = document.querySelectorAll('.members-filters select');
    filters.forEach(filter => {
        filter.addEventListener('change', handleMemberFilters);
    });
    
    // Initialize add member form
    const addMemberForm = document.getElementById('add-member-form');
    addMemberForm.addEventListener('submit', handleAddMember);
}

function styleMemberHeaders() {
  const memberCards = document.querySelectorAll('.member-card');
  
  memberCards.forEach(card => {
    const positionElement = card.querySelector('.member-position');
    if (!positionElement) return;
    
    const positionText = positionElement.textContent.toLowerCase().trim();
    const header = card.querySelector('.member-header');
    
    if (!header) return;
    
    // Reset to default first
    header.style.background = '';
    
    // Check positions and apply styles
    if (positionText.includes('member of parliament') || positionText.includes('mp')) {
      header.style.background = 'linear-gradient(135deg, #1a2980, #26d0ce)';
      header.style.color = 'var(--development-lime)';
    } 
    else if (positionText.includes('women representative')) {
      header.style.background = 'linear-gradient(135deg, var(--justice-teal), var(--freedom-sky-2))';
      header.style.color = 'white';
    }
  });
}

// Run on page load and whenever members are updated
document.addEventListener('DOMContentLoaded', styleMemberHeaders);

function loadMembers() {
    // This would typically fetch from an API
    // For now, we'll use sample data
    members = [
        {
            id: 1,
            name: 'John Doe',
            position: 'member of parliament',
            area: 'Kibera',
            county: 'Nairobi',
            country: 'Kenya',
            gender: 'Male',
            age: 45,
            party: 'Democratic Party',
            votes: 12543,
            approvalRating: 78,
            photo: 'img/Joho.png',
            flag: 'img/kenya.png'
        },
                {
            id: 2,
            name: 'Rebecca Miano',
            position: 'women representative',
            area: 'Wajir',
            county: 'Kiambu',
            country: 'Kenya',
            gender: 'Female',
            age: 53,
            party: 'Democratic Party',
            votes: 10543,
            approvalRating: 58,
            photo: 'img/Rebecca-Miano.jpg',
            flag: 'img/kenya.png'
        },
                {
            id: 3,
            name: 'William Ruto',
            position: 'president',
            area: 'Kenya',
            county: 'Kericho',
            country: 'Kenya',
            gender: 'Male',
            age: 54,
            party: 'Democratic Party',
            votes: 2543,
            approvalRating: 18,
            photo: 'img/administration.jpg',
            flag: 'img/kenya.png'
        },
        {
        id: 5,
        name: 'Kipchumba Murkomen',
        position: 'senator',
        area: 'Elgeyo-Marakwet County',
        county: 'Elgeyo-Marakwet',
        country: 'Kenya',
        gender: 'Male',
        age: 45,
        party: 'UDA',
        votes: 120000,
        approvalRating: 75,
        photo: 'img/Aden-Duale.png',
        flag: 'img/kenya.png'
    },
    {
        id: 6,
        name: 'Gladys Wanga',
        position: 'governor',
        area: 'Homa Bay County',
        county: 'Homa Bay',
        country: 'Kenya',
        gender: 'Female',
        age: 42,
        party: 'ODM',
        votes: 310000,
        approvalRating: 79,
        photo: 'img/DR-DEBORAH-MLONGO-BARASA-HEALTH-CS.jpg',
        flag: 'img/kenya.png'
    },
    {
        id: 7,
        name: 'Rigathi Gachagua',
        position: 'member of county assembly',
        area: 'Mathira Ward',
        county: 'Nyeri',
        country: 'Kenya',
        gender: 'Male',
        age: 55,
        party: 'UDA',
        votes: 15000,
        approvalRating: 65,
        photo: 'img/Salim-Mvurya-1.jpg',
        flag: 'img/kenya.png'
    },
        // Add more sample members here
    ];
    
    renderMembers(members);
}

function renderMembers(membersToRender) {
    const membersGrid = document.querySelector('.members-grid');
    membersGrid.innerHTML = ''; // Clear existing members
    
    membersToRender.forEach(member => {
        const memberCard = createMemberCard(member);
        membersGrid.appendChild(memberCard);
    });
}
function formatPositionText(position) {
    return position.toLowerCase()
                  .split(' ')
                  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                  .join(' ');
}
function createMemberCard(member) {
    const card = document.createElement('div');
    card.className = 'member-card';
    card.dataset.position = member.position.toLowerCase().replace(/\s+/g, '-');
    const formattedPosition = formatPositionText(member.position);
    
    card.innerHTML = `
        <div class="member-header">
            <img src="${member.flag}" alt="Country Flag" class="member-flag">
            <div class="member-profile">
                <img src="${member.photo}" alt="Member Photo" class="member-avatar">
                <div class="member-info">
                    <h3 class="member-name">${member.name}</h3>
                    <p class="member-position">${member.position}</p>
                    ${member.area ? `<p class="member-area">${member.area}</p>` : ''}
                </div>
            </div>
        </div>
        <div class="member-details">
            <div class="detail-item">
                <span class="detail-label">County</span>
                <span class="detail-value">${member.county}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Gender</span>
                <span class="detail-value">${member.gender}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Age</span>
                <span class="detail-value">${member.age}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Party</span>
                <span class="detail-value">${member.party}</span>
            </div>
        </div>
        <div class="member-stats">
            <div class="stat-item">
                <div class="stat-value">${member.votes.toLocaleString()}</div>
                <div class="stat-label">Total Votes</div>
            </div>
            <div class="stat-item">
                <div class="stat-value">${member.approvalRating}%</div>
                <div class="stat-label">Approval Rating</div>
            </div>
        </div>
        <div class="member-actions">
            <button class="btn-edit" onclick="editMember(${member.id})">
                <i class="fas fa-edit"></i> Edit
            </button>
            <button class="btn-freeze" onclick="freezeMember(${member.id})">
                <i class="fas fa-snowflake"></i> Freeze
            </button>
            <button class="btn-delete" onclick="deleteMember(${member.id})">
                <i class="fas fa-trash"></i> Delete
            </button>
        </div>
    `;
    return card;
}

function handleMemberSearch(event) {
    const searchTerm = event.target.value.toLowerCase();
    const filteredMembers = members.filter(member => 
        member.name.toLowerCase().includes(searchTerm) ||
        member.position.toLowerCase().includes(searchTerm) ||
        member.county.toLowerCase().includes(searchTerm)
    );
    renderMembers(filteredMembers);
}

function handleMemberFilters() {
    const position = document.getElementById('position-filter').value;
    const gender = document.getElementById('gender-filter').value;
    const county = document.getElementById('county-filter').value;
    const country = document.getElementById('country-filter').value;
    
    const filteredMembers = members.filter(member => {
        return (!position || member.position.toLowerCase() === position) &&
               (!gender || member.gender.toLowerCase() === gender) &&
               (!county || member.county.toLowerCase() === county) &&
               (!country || member.country.toLowerCase() === country);
    });
    
    renderMembers(filteredMembers);
}

function openAddMemberModal() {
    const modal = document.getElementById('add-member-modal');
    modal.style.display = 'block';
}

function closeAddMemberModal() {
    const modal = document.getElementById('add-member-modal');
    modal.style.display = 'none';
}

function handleAddMember(event) {
    event.preventDefault();
    
    const newMember = {
        id: members.length + 1,
        name: document.getElementById('member-name').value,
        name: document.getElementById('member-Lname').value,
        position: document.getElementById('member-position').value,
        gender: document.getElementById('member-gender').value,
        county: document.getElementById('member-county').value,
        country: document.getElementById('member-country').value,
        party: document.getElementById('member-party').value,
        age: 0, // This would be calculated or input
        votes: 0,
        approvalRating: 0,
        photo: 'img/members/default.jpg', // This would be handled with file upload
        flag: `img/flags/${document.getElementById('member-country').value}.png`
    };
    
    members.push(newMember);
    renderMembers(members);
    closeAddMemberModal();
    event.target.reset();
}

function editMember(id) {
    const member = members.find(m => m.id === id);
    if (!member) return;
    
    // Populate and open edit modal
    // Similar to add member modal but with pre-filled data
    // Implementation depends on your UI requirements
}

function freezeMember(id) {
    const member = members.find(m => m.id === id);
    if (!member) return;
    
    // Toggle frozen status
    member.frozen = !member.frozen;
    
    // Update UI to reflect frozen status
    const memberCard = document.querySelector(`[data-member-id="${id}"]`);
    if (member.frozen) {
        memberCard.classList.add('frozen');
    } else {
        memberCard.classList.remove('frozen');
    }
}
// Enhanced Member Management Functions
function initializeMemberManagement() {
    // Load initial members data
    loadMembers();
    
    // Initialize search functionality
    const searchInput = document.querySelector('.members-search input');
    if (searchInput) {
        searchInput.addEventListener('input', handleMemberSearch);
    }
    
    // Initialize filters
    const filters = document.querySelectorAll('.members-filters select');
    filters.forEach(filter => {
        filter.addEventListener('change', handleMemberFilters);
    });
    
    // Initialize add member form
    const addMemberForm = document.getElementById('add-member-form');
    if (addMemberForm) {
        addMemberForm.addEventListener('submit', handleAddMember);
    }
}
// Photo Upload and Preview Functionality
function initializePhotoUpload() {
    const photoUpload = document.getElementById('member-photo-upload');
    const photoPreview = document.getElementById('photo-preview');
    const photoPlaceholder = document.querySelector('.photo-placeholder');
    const photoActions = document.querySelector('.photo-actions');
    
    if (photoUpload && photoPreview) {
        photoUpload.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                // Validate file type
                if (!file.type.match('image.*')) {
                    showAlert('Please select an image file (JPEG, PNG, etc.)', 'error');
                    return;
                }
                
                // Validate file size (max 2MB)
                if (file.size > 2 * 1024 * 1024) {
                    showAlert('Image size should be less than 2MB', 'error');
                    return;
                }
                
                const reader = new FileReader();
                
                reader.onload = function(event) {
                    photoPreview.src = event.target.result;
                    photoPreview.style.display = 'block';
                    photoPlaceholder.style.display = 'none';
                    photoActions.style.display = 'flex';
                    
                    // Store the base64 image data in a hidden field for form submission
                    document.getElementById('member-photo').value = event.target.result;
                }
                
                reader.readAsDataURL(file);
            }
        });
    }
}

function removePhoto() {
    const photoUpload = document.getElementById('member-photo-upload');
    const photoPreview = document.getElementById('photo-preview');
    const photoPlaceholder = document.querySelector('.photo-placeholder');
    const photoActions = document.querySelector('.photo-actions');
    
    // Reset the file input
    photoUpload.value = '';
    
    // Hide preview and show placeholder
    photoPreview.style.display = 'none';
    photoPreview.src = '';
    photoPlaceholder.style.display = 'flex';
    photoActions.style.display = 'none';
    
    // Clear the stored photo value
    document.getElementById('member-photo').value = '';
}

// Update your handleAddMember function to include photo validation
function handleAddMember(event) {
    event.preventDefault();
    
    // Basic form validation
    const name = document.getElementById('member-name').value.trim();
    const lastName = document.getElementById('member-Lname').value.trim();
    if (!name || !lastName) {
        showAlert('Please enter both first and last name', 'error');
        return;
    }
    
    // Get form values
    const newMember = {
        id: members.length > 0 ? Math.max(...members.map(m => m.id)) + 1 : 1,
        name: `${name} ${lastName}`,
        position: document.getElementById('member-position').value,
        area: document.getElementById('member-area').value,
        county: document.getElementById('member-county').value,
        country: document.getElementById('member-country').value,
        gender: document.getElementById('member-gender').value,
        age: parseInt(document.getElementById('member-age').value),
        party: document.getElementById('member-party').value,
        votes: parseInt(document.getElementById('member-votes').value),
        approvalRating: parseInt(document.getElementById('member-approval').value),
        photo: document.getElementById('member-photo').value || 'img/vector/Vector 2.png',
        flag: `img/${document.getElementById('member-country').value}.png`
    };
    
    // Add to members array
    members.push(newMember);
    
    // Re-render members
    renderMembers(members);
    
    // Close modal and reset form
    closeAddMemberModal();
    event.target.reset();
    
    // Reset photo preview
    removePhoto();
    
    // Show success message
    showAlert('Member added successfully!', 'success');
}

// PDF Export Functionality
// Export Members Function
function exportMembers() {
    // Create a new jsPDF instance
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Add title
    doc.setFontSize(20);
    doc.setTextColor(40, 40, 40);
    doc.text('Members Directory', 105, 20, { align: 'center' });
    
    // Add date
    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 105, 30, { align: 'center' });
    
    // Set initial position
    let y = 40;
    const cardWidth = 85;
    const cardHeight = 100;
    const margin = 10;
    
    // Add table header
    doc.setFillColor(200, 200, 200);
    doc.rect(margin, y, 190, 10, 'F');
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(12);
    doc.text('Name', margin + 5, y + 7);
    doc.text('Position', margin + 60, y + 7);
    doc.text('County', margin + 110, y + 7);
    doc.text('Votes', margin + 150, y + 7);
    doc.text('Rating', margin + 180, y + 7);
    y += 15;
    
    // Loop through members and add to PDF
    members.forEach((member, index) => {
        // Add member details
        doc.setFontSize(10);
        doc.setTextColor(0, 0, 0);
        
        // Name
        doc.text(member.name, margin + 5, y + 7);
        
        // Position
        doc.text(member.position, margin + 60, y + 7);
        
        // County
        doc.text(member.county, margin + 110, y + 7);
        
        // Votes
        doc.text(member.votes.toLocaleString(), margin + 150, y + 7);
        
        // Approval Rating
        doc.text(`${member.approvalRating}%`, margin + 180, y + 7);
        
        // Add separator line
        doc.setDrawColor(200, 200, 200);
        doc.line(margin, y + 10, margin + 190, y + 10);
        
        y += 12;
        
        // Add new page if we're at the bottom
        if (y > 270 && index < members.length - 1) {
            doc.addPage();
            y = 20;
            
            // Add header on new page
            doc.setFontSize(20);
            doc.text('Members Directory (Continued)', 105, 15, { align: 'center' });
            y += 20;
        }
    });
    
    // Save the PDF
    doc.save(`members_directory_${new Date().toISOString().slice(0,10)}.pdf`);
}
// Initialize export buttons
function initializeExportButtons() {
    // Members Export
    const exportMembersBtn = document.getElementById('export-members-btn');
    if (exportMembersBtn) {
        exportMembersBtn.addEventListener('click', exportMembersToPDF);
    }
}
// Helper function to show alerts
function showAlert(message, type = 'success') {
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    
    document.body.appendChild(alert);
    
    setTimeout(() => {
        alert.remove();
    }, 3000);
}

// Add this CSS for alerts
const alertCSS = `
.alert {
    position: fixed;
    bottom: 20px;
    right: 20px;
    padding: 1rem 1.5rem;
    border-radius: 0.5rem;
    color: white;
    z-index: 1000;
    animation: slideIn 0.3s ease-out;
}

.alert-success {
    background-color: var(--success-color);
}

.alert-error {
    background-color: var(--danger-color);
}

@keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
}
`;

const style = document.createElement('style');
style.innerHTML = alertCSS;
document.head.appendChild(style);

// Payment Management Functions//

function initializePaymentManagement() {
    // Load payment data
    loadPaymentData();
    
    // Initialize search functionality
    const searchInput = document.querySelector('.payment-search-filter input');
    if (searchInput) {
        searchInput.addEventListener('input', filterPayments);
    }
    
    // Initialize filters
    const filters = document.querySelectorAll('.payment-filter-group select');
    filters.forEach(filter => {
        filter.addEventListener('change', filterPayments);
    });
    
    // Initialize export buttons
    document.querySelectorAll('.btn-outline').forEach(btn => {
        btn.addEventListener('click', exportPayments);
    });
}

function loadPaymentData() {
    // This would typically fetch from an API
    // For now, we'll use sample data that links to our members
    const payments = [
        {
            id: 'PAY-2024-001',
            memberId: 1, // Links to Hassan Ali Joho
            amount: 5000,
            currency: 'KES',
            period: 'Jan 2024',
            date: '2024-01-15',
            method: 'mpesa',
            status: 'completed',
            reference: 'REF-001'
        },
        {
            id: 'PAY-2024-002',
            memberId: 2, // Links to Sarah Johnson
            amount: 7500,
            currency: 'KES',
            period: 'Feb 2024',
            date: '2024-02-01',
            method: 'card',
            status: 'pending',
            reference: 'REF-002'
        },
        {
            id: 'PAY-2024-003',
            memberId: 3, // Links to David Kamau
            amount: 10000,
            currency: 'KES',
            period: 'Mar 2024',
            date: '2024-03-05',
            method: 'bank',
            status: 'completed',
            reference: 'REF-003'
        },
        {
            id: 'PAY-2024-004',
            memberId: 4, // Links to Grace Wanjiku
            amount: 6000,
            currency: 'KES',
            period: 'Apr 2024',
            date: '2024-04-10',
            method: 'mpesa',
            status: 'failed',
            reference: 'REF-004'
        }
    ];
    
    renderPaymentData(payments);
}

function renderPaymentData(payments) {
    const paymentTable = document.querySelector('.payment-table tbody');
    if (!paymentTable) return;
    
    paymentTable.innerHTML = '';
    
    payments.forEach(payment => {
        const member = getMemberById(payment.memberId);
        if (!member) return;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${payment.id}</td>
            <td>
                <div class="payment-member-info">
                    <img src="${member.photo}" alt="${member.name}" class="payment-member-avatar">
                    <a href="#members" class="payment-member-name" data-member-id="${member.id}">${member.name}</a>
                </div>
            </td>
            <td>${payment.currency} ${payment.amount.toLocaleString()}</td>
            <td>${payment.period}</td>
            <td>${payment.date}</td>
            <td>
                <span class="payment-method ${payment.method}">
                    <i class="fas fa-${getPaymentMethodIcon(payment.method)}"></i>
                    ${getPaymentMethodName(payment.method)}
                </span>
            </td>
            <td><span class="payment-status-badge ${payment.status}">${payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}</span></td>
            <td>
                <div class="payment-action-buttons">
                    <button class="btn-icon" title="View Details" onclick="viewPaymentDetails('${payment.id}')">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-icon" title="Print Receipt" onclick="printReceipt('${payment.id}')">
                        <i class="fas fa-print"></i>
                    </button>
                    <button class="btn-icon" title="Export" onclick="exportPayment('${payment.id}')">
                        <i class="fas fa-download"></i>
                    </button>
                </div>
            </td>
        `;
        paymentTable.appendChild(row);
    });
    
    // Add click handlers for member links
    document.querySelectorAll('.payment-member-name').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const memberId = this.getAttribute('data-member-id');
            navigateToMember(memberId);
        });
    });
}

function getMemberById(id) {
    // This would typically fetch from an API
    // Using our sample data from initializeMemberManagement
    return members.find(member => member.id === id);
}

function getPaymentMethodIcon(method) {
    const icons = {
        mpesa: 'mobile-alt',
        card: 'credit-card',
        bank: 'university'
    };
    return icons[method] || 'money-bill-wave';
}

function getPaymentMethodName(method) {
    const names = {
        mpesa: 'M-PESA',
        card: 'Card',
        bank: 'Bank Transfer'
    };
    return names[method] || method;
}

function filterPayments() {
    const searchTerm = document.querySelector('.payment-search-filter input').value.toLowerCase();
    const statusFilter = document.getElementById('payment-status').value;
    const periodFilter = document.getElementById('payment-period').value;
    const methodFilter = document.getElementById('payment-method').value;
    
    const rows = document.querySelectorAll('.payment-table tbody tr');
    
    rows.forEach(row => {
        const memberName = row.querySelector('.payment-member-name').textContent.toLowerCase();
        const paymentId = row.querySelector('td:first-child').textContent.toLowerCase();
        const paymentStatus = row.querySelector('.payment-status-badge').className.includes(statusFilter);
        const paymentPeriod = row.querySelector('td:nth-child(4)').textContent.toLowerCase();
        const paymentMethod = row.querySelector('.payment-method').className.includes(methodFilter);
        
        const matchesSearch = memberName.includes(searchTerm) || paymentId.includes(searchTerm);
        const matchesStatus = statusFilter === 'all' || paymentStatus;
        const matchesPeriod = periodFilter === 'all' || paymentPeriod.includes(periodFilter);
        const matchesMethod = methodFilter === 'all' || paymentMethod;
        
        row.style.display = matchesSearch && matchesStatus && matchesPeriod && matchesMethod ? '' : 'none';
    });
}

function navigateToMember(memberId) {
    // Show members section
    document.querySelectorAll('.admin-section').forEach(section => {
        section.classList.remove('active');
        section.style.display = 'none';
    });
    
    const membersSection = document.getElementById('members');
    if (membersSection) {
        membersSection.classList.add('active');
        membersSection.style.display = 'block';
    }
    
    // Highlight the member (you might need to scroll to them)
    const memberCard = document.querySelector(`.member-card[data-member-id="${memberId}"]`);
    if (memberCard) {
        memberCard.classList.add('highlighted');
        setTimeout(() => memberCard.classList.remove('highlighted'), 2000);
        memberCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

function viewPaymentDetails(paymentId) {
    // In a real app, this would fetch payment details
    alert(`Viewing details for payment ${paymentId}`);
    console.log(`Viewing details for payment ${paymentId}`);
}

function printReceipt(paymentId) {
    // In a real app, this would generate a printable receipt
    alert(`Printing receipt for payment ${paymentId}`);
    console.log(`Printing receipt for payment ${paymentId}`);
}

function exportPayment(paymentId) {
    // In a real app, this would export payment data
    alert(`Exporting payment ${paymentId}`);
    console.log(`Exporting payment ${paymentId}`);
}

function exportAllPayments() {
    // In a real app, this would export all payments
    alert('Exporting all payments');
    console.log('Exporting all payments');
}

function printAllReceipts() {
    // In a real app, this would print all receipts
    alert('Printing all receipts');
    console.log('Printing all receipts');
}

// Initialize Dashboard
function initializeDashboard() {
    handleNavigation();
    handleMobileMenu();
    handleLogout();
    handleSearch();
    handleFilters();
    initializeCharts();
    initializeRecentActivity();
    initializeSecurityDashboard();
    initializeSettings();
    initializeMemberManagement();
    initializePaymentManagement();
    initializePhotoUpload();
    initializeExportButtons();
    initializeReports();
    setupScrollIndicators();
    loadPollReports();
    loadCountyReports();
}

// Run initialization when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeDashboard);

// Reports Section Functions
function initializeReports() {
    initializeReportCharts();
    initializePollReports();
    initializeCountyReports();
    initializeReportFilters();
    initializeDataExport();
}

function initializeReportCharts() {
    // User Analytics Chart
    const userAnalyticsCtx = document.getElementById('userAnalyticsChart');
    if (userAnalyticsCtx) {
        new Chart(userAnalyticsCtx, {
            type: 'doughnut',
            data: {
                labels: ['Active', 'Inactive', 'Suspended'],
                datasets: [{
                    data: [70, 20, 10],
                    backgroundColor: [
                        '#22c55e',
                        '#4b5563',
                        '#ef4444'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 10,
                            usePointStyle: true
                        }
                    },
                    title: {
                        display: true,
                        text: 'User Distribution',
                        font: {
                            size: 16,
                            weight: 'bold'
                        }
                    }
                },
                cutout: '70%'
            }
        });
    }

    // Poll Performance Chart
    const pollPerformanceCtx = document.getElementById('pollPerformanceChart');
    if (pollPerformanceCtx) {
        new Chart(pollPerformanceCtx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [{
                    label: 'Votes',
                    data: [1500, 2500, 3000, 2800],
                    borderColor: '#22c55e',
                    backgroundColor: 'rgba(34, 197, 94, 0.1)',
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: '#22c55e',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    },
                    title: {
                        display: true,
                        text: 'Poll Performance Over Time',
                        font: {
                            size: 16,
                            weight: 'bold'
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            display: true,
                            drawBorder: false,
                            color: 'rgba(0, 0, 0, 0.05)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Voting Patterns Chart
    const votingPatternsCtx = document.getElementById('votingPatternsChart');
    if (votingPatternsCtx) {
        new Chart(votingPatternsCtx, {
            type: 'bar',
            data: {
                labels: ['National Identity', 'Governance', 'Economy', 'Development'],
                datasets: [{
                    label: 'Votes',
                    data: [4500, 3800, 5200, 4100],
                    backgroundColor: [
                        'rgba(37, 99, 235, 0.8)',
                        'rgba(34, 197, 94, 0.8)',
                        'rgba(234, 179, 8, 0.8)',
                        'rgba(239, 68, 68, 0.8)'
                    ],
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    },
                    title: {
                        display: true,
                        text: 'Voting Patterns by Category',
                        font: {
                            size: 16,
                            weight: 'bold'
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            display: true,
                            drawBorder: false,
                            color: 'rgba(0, 0, 0, 0.05)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Security Metrics Chart
    const securityMetricsCtx = document.getElementById('securityMetricsChart');
    if (securityMetricsCtx) {
        new Chart(securityMetricsCtx, {
            type: 'radar',
            data: {
                labels: ['System Security', 'Data Protection', 'Access Control', 'Network Security', 'Compliance'],
                datasets: [{
                    label: 'Security Score',
                    data: [85, 90, 75, 88, 82],
                    backgroundColor: 'rgba(37, 99, 235, 0.2)',
                    borderColor: '#2563eb',
                    pointBackgroundColor: '#2563eb',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    },
                    title: {
                        display: true,
                        text: 'Security Metrics Overview',
                        font: {
                            size: 16,
                            weight: 'bold'
                        }
                    }
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            stepSize: 20
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        }
                    }
                }
            }
        });
    }
}

function initializeDataExport() {
    const exportButtons = document.querySelectorAll('.btn-outline');
    exportButtons.forEach(button => {
        button.addEventListener('click', () => {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            
            // Add title
            doc.setFontSize(20);
            doc.text('TallyTrack Africa Reports', 105, 20, { align: 'center' });
            
            // Add date
            doc.setFontSize(10);
            doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 105, 30, { align: 'center' });
            
            // Add content based on the section
            const section = button.closest('.admin-section');
            if (section.id === 'reports') {
                addReportsToPDF(doc);
            }
            
            // Save the PDF
            doc.save(`tallytrack_reports_${new Date().toISOString().slice(0,10)}.pdf`);
        });
    });
}

function addReportsToPDF(doc) {
    let y = 40;
    
    // Add charts
    const charts = document.querySelectorAll('.report-card canvas');
    charts.forEach((chart, index) => {
        if (index > 0) {
            doc.addPage();
            y = 20;
        }
        
        const chartImage = chart.toDataURL('image/png');
        doc.addImage(chartImage, 'PNG', 10, y, 190, 100);
        y += 120;
        
        // Add chart title
        const title = chart.closest('.report-card').querySelector('h3').textContent;
        doc.setFontSize(14);
        doc.text(title, 105, y, { align: 'center' });
        y += 20;
    });
}

function initializePollReports() {
    const pollReportsContainer = document.createElement('div');
    pollReportsContainer.className = 'poll-reports-container';
    
    // Create sections for different poll categories
    const sections = [
        { title: 'Most Popular Polls', className: 'most-popular' },
        { title: 'Most Recent Polls', className: 'most-recent' },
        { title: 'Other Polls', className: 'other-polls' }
    ];

    sections.forEach(section => {
        const sectionElement = createPollSection(section.title, section.className);
        pollReportsContainer.appendChild(sectionElement);
    });

    // Add the container to the reports section
    const reportsSection = document.getElementById('reports');
    if (reportsSection) {
        reportsSection.appendChild(pollReportsContainer);
    }
}

function createPollSection(title, className) {
    const section = document.createElement('div');
    section.className = `poll-section ${className}`;
    
    const header = document.createElement('div');
    header.className = 'section-header';
    header.innerHTML = `
        <h3>${title}</h3>
        <div class="scroll-indicator">
            <i class="fas fa-chevron-right"></i>
        </div>
    `;
    
    const content = document.createElement('div');
    content.className = 'poll-cards-container';
    
    // Add sample poll cards
    for (let i = 0; i < 5; i++) {
        content.appendChild(createPollCard(i));
    }
    
    section.appendChild(header);
    section.appendChild(content);
    
    // Add scroll functionality
    initializeScrollIndicator(section);
    
    return section;
}

function createPollCard(index) {
    const card = document.createElement('div');
    card.className = 'poll-card';
    card.innerHTML = `
        <div class="card-header">
            <img src="img/poll-thumbnails/poll-${index + 1}.jpg" alt="Poll Thumbnail">
            <div class="card-actions">
                <button class="btn-edit" onclick="editPoll(${index})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-freeze" onclick="freezePoll(${index})">
                    <i class="fas fa-snowflake"></i>
                </button>
                <button class="btn-delete" onclick="deletePoll(${index})">
                    <i class="fas fa-trash"></i>
                </button>
                <div class="download-dropdown">
                    <button class="btn-download">
                        <i class="fas fa-download"></i>
                    </button>
                    <div class="dropdown-content">
                        <a href="#" onclick="downloadPoll(${index}, 'pdf')">Download PDF</a>
                        <a href="#" onclick="downloadPoll(${index}, 'ppt')">Download PPT</a>
                    </div>
                </div>
            </div>
        </div>
        <div class="card-meta">
            <span class="date">2024-03-${index + 1}</span>
            <span class="time">14:${index}0</span>
            <span class="views">${1000 + index * 100} views</span>
            <span class="category">Governance</span>
        </div>
        <div class="card-content">
            <h4>Poll Title ${index + 1}</h4>
            <p>Description of the poll and its significance in the current political landscape.</p>
        </div>
    `;
    return card;
}

function initializeScrollIndicator(section) {
    const indicator = section.querySelector('.scroll-indicator');
    const container = section.querySelector('.poll-cards-container');
    
    if (indicator && container) {
        indicator.addEventListener('click', () => {
            container.scrollBy({ left: 300, behavior: 'smooth' });
        });
        
        // Hide indicator after 3 seconds if user is on another row
        let timeout;
        container.addEventListener('scroll', () => {
            clearTimeout(timeout);
            indicator.style.opacity = '1';
            timeout = setTimeout(() => {
                indicator.style.opacity = '0';
            }, 3000);
        });
    }
}

function initializeCountyReports() {
    const countyReportsContainer = document.createElement('div');
    countyReportsContainer.className = 'county-reports-container';
    
    // Create county cards for all 47 counties
    const counties = [
        'Bomet', 'Bungoma', 'Busia', 'Elgeyo-Marakwet', 'Embu', 'Garissa',
        'Homa Bay', 'Isiolo', 'Kajiado', 'Kakamega', 'Kericho', 'Kiambu',
        'Kilifi', 'Kirinyaga', 'Kisii', 'Kisumu', 'Kitui', 'Kwale',
        'Laikipia', 'Lamu', 'Machakos', 'Makueni', 'Mandera', 'Marsabit',
        'Meru', 'Migori', 'Mombasa', 'Murang\'a', 'Nairobi', 'Nakuru',
        'Nandi', 'Narok', 'Nyamira', 'Nyandarua', 'Nyeri', 'Samburu',
        'Siaya', 'Taita-Taveta', 'Tana River', 'Tharaka-Nithi', 'Trans Nzoia',
        'Turkana', 'Uasin Gishu', 'Vihiga', 'Wajir', 'West Pokot'
    ];

    counties.forEach((county, index) => {
        const card = createCountyCard(county, index);
        countyReportsContainer.appendChild(card);
    });

    // Add the container to the reports section
    const reportsSection = document.getElementById('reports');
    if (reportsSection) {
        reportsSection.appendChild(countyReportsContainer);
    }
}

function createCountyCard(county, index) {
    const card = document.createElement('div');
    card.className = 'county-card';
    card.innerHTML = `
        <div class="card-header">
            <img src="img/counties/${county.toLowerCase().replace(/\s+/g, '-')}.jpg" alt="${county}">
            <div class="card-actions">
                <button class="btn-edit" onclick="editCountyReport(${index})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-freeze" onclick="freezeCountyReport(${index})">
                    <i class="fas fa-snowflake"></i>
                </button>
                <button class="btn-delete" onclick="deleteCountyReport(${index})">
                    <i class="fas fa-trash"></i>
                </button>
                <div class="download-dropdown">
                    <button class="btn-download">
                        <i class="fas fa-download"></i>
                    </button>
                    <div class="dropdown-content">
                        <a href="#" onclick="downloadCountyReport(${index}, 'pdf')">Download PDF</a>
                        <a href="#" onclick="downloadCountyReport(${index}, 'ppt')">Download PPT</a>
                    </div>
                </div>
            </div>
        </div>
        <div class="card-meta">
            <span class="date">2024-03-${index + 1}</span>
            <span class="time">14:${index}0</span>
            <span class="views">${1000 + index * 100} views</span>
            <span class="category">Governance</span>
        </div>
        <div class="card-content">
            <h4>${county} County Report</h4>
            <p>Comprehensive report on governance, development, and political activities in ${county} County.</p>
        </div>
    `;
    return card;
}

function initializeReportFilters() {
    // Add filter containers to each section
    const sections = ['charts', 'polls', 'counties'];
    
    sections.forEach(section => {
        const filterContainer = document.createElement('div');
        filterContainer.className = 'filter-container';
        
        if (section === 'charts') {
            filterContainer.innerHTML = `
                <div class="search-bar">
                    <input type="text" placeholder="Search reports...">
                    <i class="fas fa-search"></i>
                </div>
                <div class="filter-group">
                    <select id="chart-date-filter">
                        <option value="all">All Time</option>
                        <option value="today">Today</option>
                        <option value="week">This Week</option>
                        <option value="month">This Month</option>
                        <option value="year">This Year</option>
                    </select>
                </div>
            `;
        } else if (section === 'polls') {
            filterContainer.innerHTML = `
                <div class="search-bar">
                    <input type="text" placeholder="Search polls...">
                    <i class="fas fa-search"></i>
                </div>
                <div class="filter-group">
                    <select id="poll-date-filter">
                        <option value="all">All Time</option>
                        <option value="today">Today</option>
                        <option value="week">This Week</option>
                        <option value="month">This Month</option>
                        <option value="year">This Year</option>
                    </select>
                    <select id="poll-category-filter">
                        <option value="all">All Categories</option>
                        <option value="national-identity">National Identity</option>
                        <option value="governance">Governance</option>
                        <option value="economy">Economy</option>
                        <option value="development">Development</option>
                    </select>
                    <select id="poll-type-filter">
                        <option value="all">All Types</option>
                        <option value="news">News Polls</option>
                        <option value="users">Users Polls</option>
                        <option value="other">Other Polls</option>
                    </select>
                </div>
            `;
        } else if (section === 'counties') {
            filterContainer.innerHTML = `
                <div class="search-bar">
                    <input type="text" placeholder="Search counties...">
                    <i class="fas fa-search"></i>
                </div>
                <div class="filter-group">
                    <select id="county-date-filter">
                        <option value="all">All Time</option>
                        <option value="month">This Month</option>
                        <option value="year">This Year</option>
                    </select>
                    <select id="county-filter">
                        <option value="all">All Counties</option>
                        <!-- Counties will be populated dynamically -->
                    </select>
                    <select id="leadership-filter">
                        <option value="all">All Positions</option>
                        <option value="mca">MCA</option>
                        <option value="mp">MP</option>
                        <option value="governor">Governor</option>
                        <option value="senator">Senator</option>
                        <option value="women-rep">Women Rep</option>
                        <option value="president">President</option>
                    </select>
                </div>
            `;
        }
        
        const sectionElement = document.querySelector(`.${section}-reports-container`);
        if (sectionElement) {
            sectionElement.insertBefore(filterContainer, sectionElement.firstChild);
        }
    });
}

// Add these functions to handle card actions
function editPoll(index) {
    console.log(`Editing poll ${index}`);
}

function freezePoll(index) {
    const card = document.querySelector(`.poll-card:nth-child(${index + 1})`);
    if (card) {
        card.classList.toggle('frozen');
    }
}

function deletePoll(index) {
    console.log(`Deleting poll ${index}`);
}

function downloadPoll(index, format) {
    console.log(`Downloading poll ${index} in ${format} format`);
}

function editCountyReport(index) {
    console.log(`Editing county report ${index}`);
}

function freezeCountyReport(index) {
    const card = document.querySelector(`.county-card:nth-child(${index + 1})`);
    if (card) {
        card.classList.toggle('frozen');
    }
}

function deleteCountyReport(index) {
    console.log(`Deleting county report ${index}`);
}

function downloadCountyReport(index, format) {
    console.log(`Downloading county report ${index} in ${format} format`);
}


// Initialize all charts
function initializeCharts() {
    // User Analytics Chart (Line Chart)
    const userCtx = document.getElementById('userAnalyticsChart').getContext('2d');
    const userChart = new Chart(userCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
            datasets: [{
                label: 'New Users',
                data: [1200, 1900, 1500, 2200, 2000, 2500, 3000],
                borderColor: '#2979FF',
                backgroundColor: 'rgba(41, 121, 255, 0.1)',
                tension: 0.3,
                fill: true
            }, {
                label: 'Active Users',
                data: [8000, 8500, 9000, 9200, 9500, 10000, 10500],
                borderColor: '#00C853',
                backgroundColor: 'rgba(0, 200, 83, 0.1)',
                tension: 0.3,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });

    // Poll Performance Chart (Bar Chart)
    const pollCtx = document.getElementById('pollPerformanceChart').getContext('2d');
    const pollChart = new Chart(pollCtx, {
        type: 'bar',
        data: {
            labels: ['Presidential', 'Governor', 'Senate', 'MP', 'Women Rep', 'MCA'],
            datasets: [{
                label: 'Participation Rate',
                data: [85, 78, 65, 72, 68, 60],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.7)',
                    'rgba(54, 162, 235, 0.7)',
                    'rgba(255, 206, 86, 0.7)',
                    'rgba(75, 192, 192, 0.7)',
                    'rgba(153, 102, 255, 0.7)',
                    'rgba(255, 159, 64, 0.7)'
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                    'rgba(255, 159, 64, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });

    // Voting Patterns Chart (Pie Chart)
    const votingCtx = document.getElementById('votingPatternsChart').getContext('2d');
    const votingChart = new Chart(votingCtx, {
        type: 'pie',
        data: {
            labels: ['Mobile', 'Desktop', 'Tablet', 'In-Person'],
            datasets: [{
                data: [45, 30, 15, 10],
                backgroundColor: [
                    'rgba(41, 121, 255, 0.7)',
                    'rgba(0, 200, 83, 0.7)',
                    'rgba(255, 152, 0, 0.7)',
                    'rgba(156, 39, 176, 0.7)'
                ],
                borderColor: [
                    'rgba(41, 121, 255, 1)',
                    'rgba(0, 200, 83, 1)',
                    'rgba(255, 152, 0, 1)',
                    'rgba(156, 39, 176, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'right',
                }
            }
        }
    });

    // Security Metrics Chart (Radar Chart)
    const securityCtx = document.getElementById('securityMetricsChart').getContext('2d');
    const securityChart = new Chart(securityCtx, {
        type: 'radar',
        data: {
            labels: ['Authentication', 'Authorization', 'Data Protection', 'Network Security', 'API Security', 'Compliance'],
            datasets: [{
                label: 'Security Score',
                data: [90, 85, 95, 80, 88, 92],
                backgroundColor: 'rgba(41, 121, 255, 0.2)',
                borderColor: 'rgba(41, 121, 255, 1)',
                pointBackgroundColor: 'rgba(41, 121, 255, 1)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgba(41, 121, 255, 1)'
            }]
        },
        options: {
            responsive: true,
            scales: {
                r: {
                    angleLines: {
                        display: true
                    },
                    suggestedMin: 0,
                    suggestedMax: 100
                }
            }
        }
    });

    // Store chart instances for later use
    window.charts = {
        userChart,
        pollChart,
        votingChart,
        securityChart
    };
}

// Setup scroll indicators for poll and county sections
function setupScrollIndicators() {
    const pollIndicator = document.getElementById('poll-scroll-indicator');
    const countyIndicator = document.getElementById('county-scroll-indicator');
    const pollContainer = document.querySelector('.poll-cards-container');
    const countyContainer = document.querySelector('.county-cards-container');

    // Hide indicators initially
    let pollIndicatorTimeout, countyIndicatorTimeout;
    
    pollIndicator.addEventListener('click', () => {
        pollContainer.scrollBy({ left: 300, behavior: 'smooth' });
        showIndicator(pollIndicator);
    });

    countyIndicator.addEventListener('click', () => {
        countyContainer.scrollBy({ left: 300, behavior: 'smooth' });
        showIndicator(countyIndicator);
    });

    // Show indicator with timeout
    function showIndicator(indicator) {
        indicator.style.opacity = '1';
        clearTimeout(indicator === pollIndicator ? pollIndicatorTimeout : countyIndicatorTimeout);
        
        const timeout = setTimeout(() => {
            indicator.style.opacity = '0.5';
        }, 3000);
        
        if (indicator === pollIndicator) {
            pollIndicatorTimeout = timeout;
        } else {
            countyIndicatorTimeout = timeout;
        }
    }

    // Initial setup
    pollIndicator.style.opacity = '0.5';
    countyIndicator.style.opacity = '0.5';
}

// Load poll reports data
function loadPollReports() {
    // This would typically fetch from an API
    // For now, we'll use sample data
    const mostPopularPolls = [
        {
            id: 'poll1',
            title: '2024 Presidential Approval Ratings',
            description: 'Latest survey results showing presidential approval ratings across all counties.',
            date: '2 days ago',
            views: 1245,
            category: 'governance',
            thumbnail: 'img/poll-thumbnail.jpg'
        },
        // More sample data...
    ];

    const mostRecentPolls = [
        // Sample data...
    ];

    const otherPolls = [
        // Sample data...
    ];

    renderPollReports(mostPopularPolls, mostRecentPolls, otherPolls);
}

// Render poll reports
function renderPollReports(mostPopular, mostRecent, others) {
    // Implementation to render poll cards in their respective columns
}

// Load county reports data
function loadCountyReports() {
    // This would typically fetch from an API
    // For now, we'll use sample data
    const counties = [
        {
            id: 'county1',
            name: 'Nairobi',
            title: 'Nairobi County Governance Report',
            description: 'Comprehensive report on governance and service delivery in Nairobi County.',
            date: '5 hours ago',
            views: 892,
            category: 'governance',
            thumbnail: 'img/nairobi-county.jpg',
            position: 'governor'
        },
        // More sample data for all 47 counties...
    ];

    renderCountyReports(counties);
}

// Render county reports
function renderCountyReports(counties) {
    // Implementation to render county cards
}

// Download chart as image
function downloadChart(chartId, format) {
    const canvas = document.getElementById(chartId);
    const link = document.createElement('a');
    link.download = `${chartId}.${format}`;
    link.href = canvas.toDataURL(`image/${format}`);
    link.click();
}

// Download report
function downloadReport(reportId, format) {
    // This would typically fetch from an API
    console.log(`Downloading report ${reportId} as ${format}`);
    // Simulate download
    const link = document.createElement('a');
    link.download = `${reportId}.${format}`;
    link.href = '#';
    link.click();
}

// Freeze a report card
function freezeReportCard(cardElement) {
    const overlay = document.createElement('div');
    overlay.className = 'freeze-overlay';
    overlay.innerHTML = '<i class="fas fa-snowflake"></i> Frozen';
    cardElement.appendChild(overlay);
    cardElement.classList.add('frozen');
}

// Edit a report card
function editReportCard(reportId) {
    console.log(`Editing report ${reportId}`);
    // Implementation would open an edit modal
}

// Delete a report card
function deleteReportCard(reportId) {
    if (confirm('Are you sure you want to delete this report?')) {
        console.log(`Deleting report ${reportId}`);
        // Implementation would call an API to delete
    }
}
// Payment Management Functions

// Sample user data
let users = [
    {
        id: 1,
        firstName: "John",
        lastName: "Doe",
        username: "johndoe",
        email: "john.doe@example.com",
        phone: "+254712345678",
        nationalId: "12345678",
        twoFactorCode: "123456",
        role: "super-admin",
        permissions: ["overview", "users", "polls", "members", "payments", "reports", "security", "settings"],
        age: 35,
        gender: "male",
        nationality: "Kenyan",
        residence: "Nairobi",
        status: "active",
        fromDate: null,
        toDate: null,
        salary: 5000,
        photo: "img/vector/Vector 2.png"
    },
    {
        id: 2,
        firstName: "Jane",
        lastName: "Smith",
        username: "janesmith",
        email: "jane.smith@example.com",
        phone: "+254723456789",
        nationalId: "23456789",
        twoFactorCode: "654321",
        role: "data-analyst",
        permissions: ["overview", "reports"],
        age: 28,
        gender: "female",
        nationality: "Kenyan",
        residence: "Mombasa",
        status: "active",
        fromDate: null,
        toDate: null,
        salary: 3500,
        photo: "img/vector/Vector 6.png"
    },
    {
        id: 3,
        firstName: "Robert",
        lastName: "Johnson",
        username: "robertj",
        email: "robert.j@example.com",
        phone: "+254734567890",
        nationalId: "34567890",
        twoFactorCode: "987654",
        role: "other",
        customRoleName: "Content Moderator",
        permissions: ["overview", "polls", "members"],
        age: 42,
        gender: "male",
        nationality: "Ugandan",
        residence: "Kampala",
        status: "scheduled",
        salary: 2800,
        photo: "img/vector/Vector 1.png"
    },
    {
        id: 4,
        firstName: "Sarah",
        lastName: "Williams",
        username: "sarahw",
        email: "sarah.w@example.com",
        phone: "+254745678901",
        nationalId: "45678901",
        twoFactorCode: "456789",
        role: "other",
        customRoleName: "Support Admin",
        permissions: ["overview", "users"],
        age: 31,
        gender: "female",
        nationality: "Tanzanian",
        residence: "Dar es Salaam",
        status: "closed",
        salary: 2200,
        photo: "img/vector/Vector 4.png"
    }
];

// DOM elements
const usersTableBody = document.getElementById('users-table-body');
const addUserModal = document.getElementById('add-user-modal');
const addUserForm = document.getElementById('add-user-form');
const userSearch = document.getElementById('user-search');
const roleFilter = document.getElementById('role-filter');
const statusFilter = document.getElementById('status-filter');
const otherRolePermissions = document.getElementById('other-role-permissions');
const scheduledDates = document.getElementById('scheduled-dates');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderUsersTable();
    updateUserStats();
    
    // Event listeners
    userSearch.addEventListener('input', filterUsers);
    roleFilter.addEventListener('change', filterUsers);
    statusFilter.addEventListener('change', filterUsers);
    
    // Photo upload preview
    const photoUpload = document.getElementById('user-photo-upload');
    if (photoUpload) {
        photoUpload.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    document.getElementById('user-photo-preview').src = event.target.result;
                    document.getElementById('user-photo-preview').style.display = 'block';
                    document.querySelector('.photo-placeholder').style.display = 'none';
                    document.querySelector('.photo-actions').style.display = 'block';
                };
                reader.readAsDataURL(file);
            }
        });
    }
});

// Render users table
function renderUsersTable(filteredUsers = users) {
    usersTableBody.innerHTML = '';
    
    filteredUsers.forEach((user, index) => {
        const row = document.createElement('tr');
        
        // Format dates if they exist
        const fromDate = user.fromDate ? new Date(user.fromDate).toLocaleDateString() : '-';
        const toDate = user.toDate ? new Date(user.toDate).toLocaleDateString() : '-';
        
        row.innerHTML = `
            <td>${index + 1}</td>
            <td><img src="${user.photo}" alt="${user.firstName}" class="user-avatar"></td>
            <td>${user.firstName}</td>
            <td>${user.lastName}</td>
            <td>${user.username}</td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td>${user.nationalId}</td>
            <td>${user.twoFactorCode}</td>
            <td>
                <span class="user-role ${user.role === 'super-admin' ? 'super-admin' : user.role === 'data-analyst' ? 'data-analyst' : 'other'}">
                    ${user.role === 'other' && user.customRoleName ? user.customRoleName : user.role.replace('-', ' ')}
                </span>
            </td>
            <td>
                <span class="user-status ${user.status}">
                    ${user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                </span>
            </td>
            <td>KSHs${user.salary.toLocaleString()}</td>
            <td>
                <div class="user-actions">
                    <button class="btn-action btn-view" title="View" onclick="viewUser(${user.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-action btn-edit" title="Edit" onclick="editUser(${user.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-action btn-delete" title="Delete" onclick="deleteUser(${user.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        
        usersTableBody.appendChild(row);
    });
}

// Update user statistics
function updateUserStats() {
    const total = users.length;
    const active = users.filter(u => u.status === 'active').length;
    const inactive = users.filter(u => u.status === 'inactive').length;
    const scheduled = users.filter(u => u.status === 'scheduled').length;
    const closed = users.filter(u => u.status === 'closed' || 
                                  (u.status === 'scheduled' && u.toDate && new Date(u.toDate) < new Date())).length;
    
    document.getElementById('total-users-count').textContent = total;
    document.getElementById('active-users-count').textContent = active;
    document.getElementById('inactive-users-count').textContent = inactive;
    document.getElementById('scheduled-users-count').textContent = scheduled;
    document.getElementById('closed-users-count').textContent = closed;
}

// Filter users based on search and filters
function filterUsers() {
    const searchTerm = userSearch.value.toLowerCase();
    const roleFilterValue = roleFilter.value;
    const statusFilterValue = statusFilter.value;
    
    const filteredUsers = users.filter(user => {
        const matchesSearch = 
            user.firstName.toLowerCase().includes(searchTerm) ||
            user.lastName.toLowerCase().includes(searchTerm) ||
            user.username.toLowerCase().includes(searchTerm) ||
            user.email.toLowerCase().includes(searchTerm) ||
            user.phone.toLowerCase().includes(searchTerm);
        
        const matchesRole = roleFilterValue === 'all' || user.role === roleFilterValue;
        
        let matchesStatus = true;
        if (statusFilterValue !== 'all') {
            if (statusFilterValue === 'closed') {
                matchesStatus = user.status === 'closed' || 
                              (user.status === 'scheduled' && user.toDate && new Date(user.toDate) < new Date());
            } else {
                matchesStatus = user.status === statusFilterValue;
            }
        }
        
        return matchesSearch && matchesRole && matchesStatus;
    });
    
    renderUsersTable(filteredUsers);
}

// Handle role selection in add user form
function handleRoleSelection() {
    const role = document.getElementById('user-role').value;
    if (role === 'other') {
        otherRolePermissions.style.display = 'block';
    } else {
        otherRolePermissions.style.display = 'none';
    }
}

// Handle status selection in add user form
function handleStatusSelection() {
    const status = document.getElementById('user-status').value;
    if (status === 'scheduled') {
        scheduledDates.style.display = 'block';
    } else {
        scheduledDates.style.display = 'none';
    }
}

// Open add user modal
function openAddUserModal() {
    addUserModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close add user modal
function closeAddUserModal() {
    addUserModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    addUserForm.reset();
    document.getElementById('user-photo-preview').style.display = 'none';
    document.querySelector('.photo-placeholder').style.display = 'flex';
    document.querySelector('.photo-actions').style.display = 'none';
    otherRolePermissions.style.display = 'none';
    scheduledDates.style.display = 'none';
}

// Remove user photo
function removeUserPhoto() {
    document.getElementById('user-photo-upload').value = '';
    document.getElementById('user-photo-preview').style.display = 'none';
    document.querySelector('.photo-placeholder').style.display = 'flex';
    document.querySelector('.photo-actions').style.display = 'none';
}

// Add new user
addUserForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const firstName = document.getElementById('user-first-name').value;
    const lastName = document.getElementById('user-last-name').value;
    const username = document.getElementById('user-username').value;
    const email = document.getElementById('user-email').value;
    const password = document.getElementById('user-password').value;
    const twoFactorCode = document.getElementById('user-2fa').value;
    const phone = document.getElementById('user-phone').value;
    const nationalId = document.getElementById('user-national-id').value;
    const role = document.getElementById('user-role').value;
    const age = parseInt(document.getElementById('user-age').value);
    const gender = document.getElementById('user-gender').value;
    const nationality = document.getElementById('user-nationality').value;
    const residence = document.getElementById('user-residence').value;
    const status = document.getElementById('user-status').value;
    const fromDate = status === 'scheduled' ? document.getElementById('user-from-date').value : null;
    const toDate = status === 'scheduled' ? document.getElementById('user-to-date').value : null;
    const salary = parseFloat(document.getElementById('user-salary').value);
    
    // Get permissions if role is 'other'
    let permissions = [];
    let customRoleName = '';
    
    if (role === 'other') {
        permissions = Array.from(document.querySelectorAll('.permissions-grid input[type="checkbox"]:checked'))
            .map(checkbox => checkbox.id.replace('perm-', ''));
        customRoleName = document.getElementById('other-role-name').value;
    } else if (role === 'super-admin') {
        permissions = ["overview", "users", "polls", "members", "payments", "reports", "security", "settings"];
    } else if (role === 'data-analyst') {
        permissions = ["overview", "reports"];
    }
    
    // Get photo (simplified for this example)
    const photo = document.getElementById('user-photo-preview').src || 'img/vector/profile-picture.png';
    
    // Create new user object
    const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        firstName,
        lastName,
        username,
        email,
        phone,
        nationalId,
        twoFactorCode,
        role,
        permissions,
        age,
        gender,
        nationality,
        residence,
        status,
        salary,
        photo
    };
    
    if (role === 'other') {
        newUser.customRoleName = customRoleName;
    }
    
    // Add to users array
    users.push(newUser);
    
    // Update UI
    renderUsersTable();
    updateUserStats();
    closeAddUserModal();
    
    // Show success message
    alert('User added successfully!');
});

// View user details
function viewUser(userId) {
    const user = users.find(u => u.id === userId);
    if (user) {
        alert(`Viewing user: ${user.firstName} ${user.lastName}\nRole: ${user.role}\nStatus: ${user.status}`);
    }
}

// Edit user
function editUser(userId) {
    const user = users.find(u => u.id === userId);
    if (user) {
        // In a real app, we would populate the form with user data
        alert(`Editing user: ${user.firstName} ${user.lastName}`);
        // For this example, we'll just open the modal
        openAddUserModal();
    }
}

// Delete user
function deleteUser(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
        users = users.filter(u => u.id !== userId);
        renderUsersTable();
        updateUserStats();
        alert('User deleted successfully!');
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    if (e.target === addUserModal) {
        closeAddUserModal();
    }
});


document.addEventListener('DOMContentLoaded', function() {
    // Tab functionality for settings
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Show corresponding pane
            const tabId = this.getAttribute('data-tab');
            document.getElementById(`${tabId}-tab`).classList.add('active');
        });
    });
    
    // Profile picture upload
    const profilePicInput = document.getElementById('profile-picture-input');
    const profilePic = document.getElementById('admin-profile-pic');
    const uploadPicBtn = document.getElementById('upload-picture');
    const removePicBtn = document.getElementById('remove-picture');
    
    uploadPicBtn.addEventListener('click', function() {
        profilePicInput.click();
    });
    
    profilePicInput.addEventListener('change', function(e) {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = function(event) {
                profilePic.src = event.target.result;
            };
            reader.readAsDataURL(e.target.files[0]);
        }
    });
    
    removePicBtn.addEventListener('click', function() {
        profilePic.src = 'img/vector/profile-picture.png'; // Default avatar
    });
    
    // Theme selection
    const themeOptions = document.querySelectorAll('.theme-option');
    
    themeOptions.forEach(option => {
        option.addEventListener('click', function() {
            const theme = this.getAttribute('data-theme');
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem('admin-theme', theme);
        });
    });
    
    // Load saved theme
    const savedTheme = localStorage.getItem('admin-theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    // Color selection
    const colorOptions = document.querySelectorAll('.color-option:not([data-color="custom"])');
    
    colorOptions.forEach(option => {
        option.addEventListener('click', function() {
            const color = this.getAttribute('data-color');
            document.documentElement.style.setProperty('--primary-color', getColorValue(color));
            localStorage.setItem('admin-color', color);
        });
    });
    
    function getColorValue(color) {
        const colors = {
            'blue': '#2979FF',
            'green': '#00C853',
            'orange': '#FF4D00',
            'red': '#FF1744',
            'teal': '#00897B'
        };
        return colors[color] || '#2979FF';
    }

    
    
    // Load saved color
    const savedColor = localStorage.getItem('admin-color') || 'blue';
    document.documentElement.style.setProperty('--primary-color', getColorValue(savedColor));
    
    // Security scan button
    const runScanBtn = document.getElementById('run-security-scan');
    
    if (runScanBtn) {
        runScanBtn.addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Scanning...';
            this.disabled = true;
            
            // Simulate scan
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-shield-alt"></i> Scan Complete';
                document.getElementById('last-scan-time').textContent = new Date().toLocaleString();
                document.getElementById('vulnerabilities-count').textContent = '0';
                document.getElementById('threats-count').textContent = '0';
                
                setTimeout(() => {
                    this.innerHTML = '<i class="fas fa-shield-alt"></i> Run Security Scan';
                    this.disabled = false;
                }, 2000);
            }, 3000);
        });
    }
    
    // Create alert modal
    const createAlertBtn = document.getElementById('create-alert-btn');
    const createAlertModal = document.getElementById('create-alert-modal');
    const cancelAlertBtn = document.getElementById('cancel-alert');
    
    if (createAlertBtn && createAlertModal) {
        createAlertBtn.addEventListener('click', function() {
            createAlertModal.style.display = 'block';
        });
        
        cancelAlertBtn.addEventListener('click', function() {
            createAlertModal.style.display = 'none';
        });
        
        window.addEventListener('click', function(e) {
            if (e.target === createAlertModal) {
                createAlertModal.style.display = 'none';
            }
        });
    }
    
    // Handle alert form submission
    const alertForm = document.getElementById('create-alert-form');
    
    if (alertForm) {
        alertForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const title = document.getElementById('alert-title').value;
            const message = document.getElementById('alert-message').value;
            const type = document.getElementById('alert-type').value;
            const recipients = document.getElementById('alert-recipients').value;
            
            // In a real app, you would send this to your backend
            console.log('Alert created:', { title, message, type, recipients });
            
            // Add to alerts feed
            const alertsFeed = document.querySelector('.alerts-feed');
            if (alertsFeed) {
                const alertItem = document.createElement('div');
                alertItem.className = `alert-feed-item ${type}`;
                alertItem.innerHTML = `
                    <div class="alert-icon">
                        <i class="fas fa-bell"></i>
                    </div>
                    <div class="alert-content">
                        <h4>${title}</h4>
                        <p>${message}</p>
                        <span class="alert-time">Just now</span>
                    </div>
                `;
                alertsFeed.prepend(alertItem);
            }
            
            // Close modal and reset form
            createAlertModal.style.display = 'none';
            this.reset();
            
            // Show success message
            alert('Alert created successfully!');
        });
    }
    
    // Session termination
    const terminateButtons = document.querySelectorAll('.session-item .btn-icon');
    
    terminateButtons.forEach(button => {
        button.addEventListener('click', function() {
            const sessionItem = this.closest('.session-item');
            if (sessionItem) {
                sessionItem.style.opacity = '0';
                setTimeout(() => {
                    sessionItem.remove();
                }, 300);
            }
        });
    });
    
    // Terminate all sessions button
    const terminateAllBtn = document.getElementById('terminate-all');
    
    if (terminateAllBtn) {
        terminateAllBtn.addEventListener('click', function() {
            const sessions = document.querySelectorAll('.session-item:not(:first-child)');
            sessions.forEach(session => {
                session.style.opacity = '0';
                setTimeout(() => {
                    session.remove();
                }, 300);
            });
        });
    }
    
    // Initialize Select2 for multi-select dropdowns
    if ($) {
        $('#alert-recipients').select2({
            placeholder: "Select recipients",
            allowClear: true
        });
    }
});

document.addEventListener('DOMContentLoaded', function() {
  // Initialize Charts
  initDashboardCharts();
  
  // Time Filter Change
  document.getElementById('dashboard-time-filter').addEventListener('change', function() {
    updateDashboardData(this.value);
  });
});

function initDashboardCharts() {
  // User Growth Chart
  const userGrowthCtx = document.getElementById('userGrowthChart').getContext('2d');
  const userGrowthChart = new Chart(userGrowthCtx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
      datasets: [{
        label: 'New Users',
        data: [1250, 1900, 1700, 2100, 2400, 2800, 3100],
        borderColor: '#2979FF',
        backgroundColor: 'rgba(41, 121, 255, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4
      }]
    },
    options: getChartOptions('User Growth')
  });

  // Poll Participation Chart
  const pollParticipationCtx = document.getElementById('pollParticipationChart').getContext('2d');
  const pollParticipationChart = new Chart(pollParticipationCtx, {
    type: 'doughnut',
    data: {
      labels: ['Politics', 'Economy', 'Social', 'Leadership', 'Development'],
      datasets: [{
        data: [35, 25, 20, 15, 5],
        backgroundColor: [
          '#2979FF',
          '#00C853',
          '#FFC107',
          '#9C27B0',
          '#FF9800'
        ],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'right',
          labels: {
            boxWidth: 12,
            padding: 20,
            usePointStyle: true,
            pointStyle: 'circle'
          }
        },
        title: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return `${context.label}: ${context.raw}%`;
            }
          }
        }
      },
      cutout: '70%'
    }
  });
}

function getChartOptions(title) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      title: {
        display: false
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleFont: {
          size: 14,
          weight: 'bold'
        },
        bodyFont: {
          size: 12
        },
        padding: 12,
        cornerRadius: 6
      }
    },
    scales: {
      x: {
        grid: {
          display: false,
          drawBorder: false
        },
        ticks: {
          color: '#666'
        }
      },
      y: {
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
          drawBorder: false
        },
        ticks: {
          color: '#666'
        }
      }
    },
    elements: {
      point: {
        radius: 4,
        hoverRadius: 6,
        backgroundColor: '#2979FF'
      }
    }
  };
}

function updateDashboardData(timeRange) {
  // In a real app, you would fetch new data based on the time range
  console.log('Updating dashboard for:', timeRange);
  // Simulate loading
  const charts = document.querySelectorAll('.chart-container');
  charts.forEach(chart => {
    chart.style.opacity = '0.5';
    setTimeout(() => {
      chart.style.opacity = '1';
    }, 800);
  });
}

// News Management Functions
function openAddNewsModal() {
    document.getElementById('news-modal').style.display = 'block';
    document.getElementById('modal-news-title').textContent = 'Add New News Article';
    document.getElementById('news-form').reset();
    document.getElementById('news-image-preview').querySelector('img').style.display = 'none';
    document.getElementById('news-image-preview').querySelector('.placeholder').style.display = 'flex';
    document.getElementById('poll-fields').style.display = 'none';
    document.getElementById('publish-date-group').style.display = 'none';
}

function editNews(id) {
    document.getElementById('news-modal').style.display = 'block';
    document.getElementById('modal-news-title').textContent = 'Edit News Article';
    // In a real implementation, you would fetch the news data and populate the form
    // For this example, we'll just open the modal with empty fields
    document.getElementById('news-form').reset();
    document.getElementById('news-image-preview').querySelector('img').style.display = 'none';
    document.getElementById('news-image-preview').querySelector('.placeholder').style.display = 'flex';
    document.getElementById('poll-fields').style.display = 'none';
    document.getElementById('publish-date-group').style.display = 'none';
}

function closeNewsModal() {
    document.getElementById('news-modal').style.display = 'none';
}

function freezeNews(id) {
    // In a real implementation, this would make an API call to freeze the news
    alert(`News item ${id} has been frozen. It will no longer be visible to users.`);
    // Update the UI to reflect the change
}

function unfreezeNews(id) {
    // In a real implementation, this would make an API call to unfreeze the news
    alert(`News item ${id} has been unfrozen. It will now be visible to users.`);
    // Update the UI to reflect the change
}
function toggleScheduleFields() {
    const status = document.getElementById('news-status').value;
    const scheduleField = document.getElementById('schedule-date-field');
    
    if (status === 'scheduled') {
        scheduleField.style.display = 'block';
    } else {
        scheduleField.style.display = 'none';
    }
}
function deleteNews(id) {
    if (confirm('Are you sure you want to delete this news article? This action cannot be undone.')) {
        // Here you would make an API call to delete the news
        alert('News article has been deleted successfully.');
    }
}

// Event listeners
document.getElementById('news-image-upload').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            document.getElementById('news-image-preview').src = event.target.result;
            document.getElementById('news-image-preview').style.display = 'block';
            document.querySelector('.image-placeholder').style.display = 'none';
        };
        reader.readAsDataURL(file);
    }
});

document.getElementById('include-poll').addEventListener('change', function(e) {
    document.getElementById('poll-fields').style.display = this.checked ? 'block' : 'none';
});

document.getElementById('add-poll-option').addEventListener('click', function() {
    const optionsContainer = document.getElementById('poll-options-container');
    const optionCount = optionsContainer.children.length + 1;
    const newOption = document.createElement('div');
    newOption.className = 'poll-option';
    newOption.innerHTML = `
        <input type="text" placeholder="Option ${optionCount}">
        <button type="button" class="btn-icon remove-option">
            <i class="fas fa-times"></i>
        </button>
    `;
    optionsContainer.appendChild(newOption);
    
    // Add event listener to the new remove button
    newOption.querySelector('.remove-option').addEventListener('click', function() {
        optionsContainer.removeChild(newOption);
    });
});

// Character counter for excerpt
document.getElementById('news-excerpt').addEventListener('input', function() {
    document.getElementById('excerpt-char-count').textContent = this.value.length;
});

// Form submission
document.getElementById('news-form').addEventListener('submit', function(e) {
    e.preventDefault();
    // Here you would handle the form submission to save the news
    alert('News article saved successfully!');
    closeNewsModal();
});

