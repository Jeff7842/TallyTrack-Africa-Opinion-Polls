// Poll Management Functions
let polls = [];
// Poll Management System
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the poll system
    initPollSystem();
});

function initPollSystem() {
    // Load sample polls
    populatePollCards();

    // Set up event listeners
    setupEventListeners();

    // Hide leadership fields initially
    document.getElementById('leadership-fields').style.display = 'none';
}

function setupEventListeners() {
    // Create Poll Button
    document.getElementById('create-poll-btn').addEventListener('click', openCreatePollModal);

    // Close Modal Button
    document.querySelector('.close-modal').addEventListener('click', closeCreatePollModal);

    // Modal outside click
    document.getElementById('create-poll-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeCreatePollModal();
        }
    });

    // Thumbnail Upload
    document.getElementById('upload-thumbnail').addEventListener('click', function() {
        document.getElementById('thumbnail-input').click();
    });

    document.getElementById('remove-thumbnail').addEventListener('click', resetThumbnail);

    document.getElementById('thumbnail-input').addEventListener('change', function(e) {
        handleThumbnailUpload(e.target.files[0]);
    });

    // Category selection
    document.querySelectorAll('input[name="poll-category"]').forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'leadership') {
                document.getElementById('leadership-fields').style.display = 'block';
            } else {
                document.getElementById('leadership-fields').style.display = 'none';
            }
        });
    });

    // Description character counter
    document.getElementById('poll-description').addEventListener('input', function() {
        document.getElementById('desc-char-count').textContent = this.value.length;
    });

    // Add Option Button
    document.getElementById('add-option-btn').addEventListener('click', addPollOption);

    // Form Navigation
    document.getElementById('next-step-btn').addEventListener('click', goToNextStep);
    document.getElementById('prev-step-btn').addEventListener('click', goToPrevStep);

    // Form Submission
    document.getElementById('create-poll-form').addEventListener('submit', submitPollForm);

    // Filter Events
    document.getElementById('poll-category-filter').addEventListener('change', filterPolls);
    document.getElementById('poll-status-filter').addEventListener('change', filterPolls);
    document.getElementById('poll-region-filter').addEventListener('change', filterPolls);
    document.getElementById('poll-search').addEventListener('input', filterPolls);
}

function openCreatePollModal() {
    document.getElementById('create-poll-modal').style.display = 'block';
    document.body.style.overflow = 'hidden';
    resetFormToStep(1);
}

function closeCreatePollModal() {
    document.getElementById('create-poll-modal').style.display = 'none';
    document.body.style.overflow = 'auto';
    document.getElementById('create-poll-form').reset();
    resetThumbnail();
    resetFormToStep(1);
}

function resetFormToStep(stepNumber) {
    // Reset all steps
    document.querySelectorAll('.form-step').forEach(step => {
        step.classList.remove('active');
    });

    // Activate the specified step
    document.querySelector(`.form-step[data-step="${stepNumber}"]`).classList.add('active');

    // Reset progress steps
    document.querySelectorAll('.step').forEach((step, index) => {
        step.classList.remove('active', 'completed');
        if (index + 1 === stepNumber) {
            step.classList.add('active');
        } else if (index + 1 < stepNumber) {
            step.classList.add('completed');
        }
    });

    // Update navigation buttons
    if (stepNumber === 1) {
        document.getElementById('prev-step-btn').style.display = 'none';
        document.getElementById('next-step-btn').style.display = 'inline-block';
        document.getElementById('submit-poll-btn').style.display = 'none';
    } else if (stepNumber === 4) {
        document.getElementById('prev-step-btn').style.display = 'inline-block';
        document.getElementById('next-step-btn').style.display = 'none';
        document.getElementById('submit-poll-btn').style.display = 'inline-block';
        updateReviewStep();
    } else {
        document.getElementById('prev-step-btn').style.display = 'inline-block';
        document.getElementById('next-step-btn').style.display = 'inline-block';
        document.getElementById('submit-poll-btn').style.display = 'none';
    }
}

function goToNextStep() {
    const currentStep = document.querySelector('.form-step.active').dataset.step;
    const nextStep = parseInt(currentStep) + 1;

    // Validate current step before proceeding
    if (validateStep(currentStep)) {
        resetFormToStep(nextStep);
    }
}

function goToPrevStep() {
    const currentStep = document.querySelector('.form-step.active').dataset.step;
    const prevStep = parseInt(currentStep) - 1;
    resetFormToStep(prevStep);
}

function validateStep(stepNumber) {
    switch (stepNumber) {
        case '1':
            // Validate basic info
            if (!document.getElementById('poll-title').value.trim()) {
                alert('Please enter a poll title');
                return false;
            }
            return true;

        case '2':
            // Validate options
            const options = document.querySelectorAll('.poll-option');
            if (options.length < 2) {
                alert('Please add at least 2 options');
                return false;
            }

            let allOptionsValid = true;
            options.forEach(option => {
                if (!option.querySelector('.option-title').value.trim()) {
                    allOptionsValid = false;
                }
            });

            if (!allOptionsValid) {
                alert('Please fill in all option titles');
                return false;
            }
            return true;

        case '3':
            // Validate settings
            const visibility = document.getElementById('poll-visibility').value;
            if (visibility === 'private' && !validatePassword(document.getElementById('poll-password').value)) {
                alert('Password must be at least 8 characters with uppercase, lowercase, number, and no spaces');
                return false;
            }
            return true;

        default:
            return true;
    }
}

function validatePassword(password) {
    const regex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?!.*\s).{8,}$/;
    return regex.test(password);
}

function handleThumbnailUpload(file) {
    if (!file.type.match('image.*')) {
        alert('Please select an image file');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        const thumbnailPreview = document.getElementById('thumbnail-preview');
        const img = document.getElementById('thumbnail-image');

        img.src = e.target.result;
        img.style.display = 'block';
        thumbnailPreview.querySelector('.placeholder').style.display = 'none';
    };
    reader.readAsDataURL(file);
}

function resetThumbnail() {
    const thumbnailPreview = document.getElementById('thumbnail-preview');
    const img = document.getElementById('thumbnail-image');

    img.src = '';
    img.style.display = 'none';
    thumbnailPreview.querySelector('.placeholder').style.display = 'flex';
    document.getElementById('thumbnail-input').value = '';
}

function addPollOption() {
    const optionsContainer = document.getElementById('poll-options-container');
    const optionId = Date.now();
    const colors = ['#4CAF50', '#2196F3', '#9C27B0', '#FF9800', '#E91E63', '#009688'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const optionHtml = `
        <div class="poll-option" data-option-id="${optionId}">
            <div class="option-header">
                <div class="option-photo-container">
                    <i class="fas fa-user"></i>
                    <input type="file" class="option-photo-input" accept="image/*" style="display: none;">
                </div>
                <div class="option-inputs">
                    <input type="text" class="option-title" placeholder="Option title" required>
                    <div class="option-color-picker">
                        <label>Color:</label>
                        <input type="color" class="option-color" value="${randomColor}">
                    </div>
                </div>
                <button type="button" class="option-delete" onclick="removePollOption(this)">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `;

    optionsContainer.insertAdjacentHTML('beforeend', optionHtml);

    // Add event listener for photo upload
    const newOption = optionsContainer.lastElementChild;
    const photoContainer = newOption.querySelector('.option-photo-container');
    const photoInput = newOption.querySelector('.option-photo-input');

    photoContainer.addEventListener('click', function() {
        photoInput.click();
    });

    photoInput.addEventListener('change', function(e) {
        handleOptionPhotoUpload(e.target.files[0], photoContainer);
    });
}

function removePollOption(button) {
    if (document.querySelectorAll('.poll-option').length <= 2) {
        alert('A poll must have at least 2 options');
        return;
    }

    button.closest('.poll-option').remove();
}

function handleOptionPhotoUpload(file, container) {
    if (!file.type.match('image.*')) {
        alert('Please select an image file');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        container.innerHTML = '';
        const img = document.createElement('img');
        img.src = e.target.result;
        container.appendChild(img);
    };
    reader.readAsDataURL(file);
}

function toggleCustomDuration() {
    const duration = document.getElementById('poll-duration').value;
    const customFields = document.getElementById('custom-duration-fields');

    if (duration === 'custom') {
        customFields.style.display = 'block';

        // Set default dates
        const now = new Date();
        const endDate = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000); // 3 days later

        document.getElementById('poll-start-date').value = formatDateTimeLocal(now);
        document.getElementById('poll-end-date').value = formatDateTimeLocal(endDate);
    } else {
        customFields.style.display = 'none';
    }
}

function togglePasswordField() {
    const visibility = document.getElementById('poll-visibility').value;
    const privateFields = document.getElementById('private-poll-fields');

    if (visibility === 'private') {
        privateFields.style.display = 'block';
    } else {
        privateFields.style.display = 'none';
    }
}

function formatDateTimeLocal(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return `${year}-${month}-${day}T${hours}:${minutes}`;
}

function updateReviewStep() {
    // Update poll preview
    const title = document.getElementById('poll-title').value;
    const description = document.getElementById('poll-description').value;
    const category = document.querySelector('input[name="poll-category"]:checked').value;

    document.getElementById('review-title').textContent = title;
    document.getElementById('review-description').textContent = description || 'No description provided';

    // Update category badge
    const categoryBadge = document.getElementById('review-category');
    categoryBadge.className = 'category-badge ' + category;
    categoryBadge.textContent = category.charAt(0).toUpperCase() + category.slice(1);

    // Update duration
    const duration = document.getElementById('poll-duration').value;
    let durationText = '';
    switch (duration) {
        case '3-days':
            durationText = '3 Days';
            break;
        case '1-week':
            durationText = '1 Week';
            break;
        case '2-weeks':
            durationText = '2 Weeks';
            break;
        case 'custom':
            const startDate = document.getElementById('poll-start-date').value;
            const endDate = document.getElementById('poll-end-date').value;
            durationText = `Custom (${formatDateDisplay(startDate)} to ${formatDateDisplay(endDate)})`;
            break;
    }
    document.getElementById('review-duration').textContent = durationText;

    // Update thumbnail preview
    const thumbnailImg = document.getElementById('thumbnail-image');
    const reviewThumbnail = document.getElementById('review-thumbnail-img');
    if (thumbnailImg.src) {
        reviewThumbnail.src = thumbnailImg.src;
        document.getElementById('review-thumbnail').style.display = 'block';
    } else {
        document.getElementById('review-thumbnail').style.display = 'none';
    }

    // Update options preview
    const optionsPreview = document.getElementById('options-preview');
    optionsPreview.innerHTML = '';

    document.querySelectorAll('.poll-option').forEach(option => {
        const title = option.querySelector('.option-title').value;
        const color = option.querySelector('.option-color').value;

        const optionPreview = document.createElement('div');
        optionPreview.className = 'option-preview';
        optionPreview.innerHTML = `
            <div class="option-preview-color" style="background-color: ${color}"></div>
            <div class="option-preview-title">${title}</div>
        `;
        optionsPreview.appendChild(optionPreview);
    });

    // Update settings summary
    document.getElementById('summary-voting-type').textContent =
        document.getElementById('poll-voting-type').options[document.getElementById('poll-voting-type').selectedIndex].text;

    document.getElementById('summary-visibility').textContent =
        document.getElementById('poll-visibility').options[document.getElementById('poll-visibility').selectedIndex].text;

    document.getElementById('summary-comments').textContent =
        document.getElementById('allow-comments').checked ? 'Enabled' : 'Disabled';
}

function formatDateDisplay(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function submitPollForm(e) {
    e.preventDefault();

    // Gather all poll data
    const pollData = {
        title: document.getElementById('poll-title').value,
        description: document.getElementById('poll-description').value,
        category: document.querySelector('input[name="poll-category"]:checked').value,
        thumbnail: document.getElementById('thumbnail-image').src || '',
        options: [],
        duration: document.getElementById('poll-duration').value,
        votingType: document.getElementById('poll-voting-type').value,
        settings: {
            allowComments: document.getElementById('allow-comments').checked,
            anonymousVoting: document.getElementById('anonymous-voting').checked,
            showResultsBefore: document.getElementById('show-results-before').checked,
            requireVerification: document.getElementById('require-verification').checked
        },
        visibility: document.getElementById('poll-visibility').value,
        password: document.getElementById('poll-visibility').value === 'private' ?
            document.getElementById('poll-password').value : null
    };

    // If custom duration, add start/end dates
    if (pollData.duration === 'custom') {
        pollData.startDate = document.getElementById('poll-start-date').value;
        pollData.endDate = document.getElementById('poll-end-date').value;
        pollData.timezone = document.getElementById('poll-timezone').value;
    }

    // If leadership category, add location data
    if (pollData.category === 'leadership') {
        pollData.location = {
            country: document.getElementById('leadership-country').value,
            region: document.getElementById('leadership-region').value,
            constituency: document.getElementById('leadership-constituency').value
        };
    }

    // Gather all options
    document.querySelectorAll('.poll-option').forEach(optionEl => {
        const photoContainer = optionEl.querySelector('.option-photo-container');
        const option = {
            title: optionEl.querySelector('.option-title').value,
            color: optionEl.querySelector('.option-color').value,
            photo: photoContainer.querySelector('img') ? photoContainer.querySelector('img').src : ''
        };
        pollData.options.push(option);
    });

    // In a real app, you would send this data to your backend
    console.log('Poll data to be submitted:', pollData);

    // Simulate API call
    setTimeout(() => {
        alert('Poll created successfully!');
        closeCreatePollModal();
        // Refresh the poll list
        populatePollCards();
    }, 1000);
}
function submitPollForm(e) {
    e.preventDefault();

    const title = document.getElementById('poll-title').value;
    const description = document.getElementById('poll-description').value;
    const category = document.querySelector('input[name="poll-category"]:checked').value;
    const thumbnailSrc = document.getElementById('thumbnail-image').src;

    // Construct a new poll card (simplified version)
    const newPoll = {
        id: Date.now(),
        title,
        description,
        category,
        thumbnail: thumbnailSrc || 'img/default-thumbnail.jpg',
        votes: 0,
        status: 'active'
    };

    // Add to the DOM
    addPollCard(newPoll);

    // Close modal and reset
    closeCreatePollModal();
}
function addPollCard(poll) {
    const pollsGrid = document.querySelector('.polls-grid');

    const pollCard = document.createElement('div');
    pollCard.className = 'poll-card';
    pollCard.innerHTML = `
        <div class="poll-card-header">
            <img src="${poll.thumbnail}" class="poll-card-thumbnail" />
            <div class="poll-card-category ${poll.category}">${poll.category}</div>
            <div class="poll-card-status ${poll.status}">${poll.status}</div>
        </div>
        <div class="poll-card-content">
            <div class="poll-card-title">${poll.title}</div>
            <div class="poll-card-description">${poll.description}</div>
            <div class="poll-card-meta">
                    <span>${poll.created}</span>
                    <span>${poll.comments} comments</span>
                </div>
            <div class="poll-card-stats">
                <div class="poll-card-stat">
                    <div class="poll-card-stat-value">${poll.votes}</div>
                    <div class="poll-card-stat-label">Votes</div>
                </div>
                <div class="poll-card-stat">
                        <div class="poll-card-stat-value">${Math.floor(poll.votes / 10)}%</div>
                        <div class="poll-card-stat-label">Participation</div>
                    </div>
            </div>
            <div class="poll-card-actions">
                <button class="poll-card-btn edit" data-poll-id="${poll.id}"><i class="fas fa-edit"></i> Edit</button>
                <button class="poll-card-btn results" onclick="viewPollResults(${poll.id})"><i class="fas fa-chart-bar"></i> Results</button>
                <button class="poll-card-btn delete" onclick="deletePoll(${poll.id})"><i class="fas fa-trash"></i> Delete</button>
            </div>
        </div>
    `;
    pollsGrid.prepend(pollCard); // Add at the top
    
    attachEditHandlers();
    attachDeleteHandlers(); 
}


function attachEditHandlers() {
    document.querySelectorAll('.poll-card-btn.edit').forEach(button => {
        button.addEventListener('click', () => {
            const pollId = button.dataset.pollId;
            const poll = findPollById(pollId);
            if (poll) openEditPollModal(poll);
        });
    });
}

function attachDeleteHandlers() {
    document.querySelectorAll('.poll-card-btn.delete').forEach(button => {
        button.addEventListener('click', () => {
            const pollId = button.dataset.pollId;
            const card = button.closest('.poll-card');
            if (confirm('Are you sure you want to delete this poll?')) {
                card.remove(); // Remove from DOM
                alert('Poll deleted successfully!');
                // Optionally, you could also send a request to your backend to delete the poll
                // For example:

                // Optional: also remove from your poll array or database
                // removePollById(pollId);
            }
        });
    });
}


function populatePollCards() {
    const pollsGrid = document.querySelector('.polls-grid');

    // Sample poll data - in a real app, this would come from an API
    const polls = [{
            id: 1,
            title: "2027 Presidential Approval Ratings",
            description: "Latest survey results showing presidential approval ratings across all counties.",
            category: "leadership",
            thumbnail: "img/Others/Thumbanails/presidental-questioning.jpg",
            votes: 1245,
            comments: 89,
            status: "active",
            created: "2 days ago"
        },
        {
            id: 2,
            title: "Public Opinion on Inflation Control",
            description: "Poll assessing citizen satisfaction with government measures to combat inflation.",
            category: "economy",
            thumbnail: "img/Others/Thumbanails/Infaltion.jpeg",
            votes: 876,
            comments: 42,
            status: "active",
            created: "5 days ago"
        },
        {
            id: 3,
            title: "Online Learning Satisfaction Survey",
            description: "Results from a national survey on student and parent satisfaction with online learning platforms.",
            category: "development",
            thumbnail: "img/Others/Thumbanails/istock-1065782522.jpg",
            votes: 543,
            comments: 31,
            status: "closed",
            created: "1 week ago"
        },
        {
            id: 4,
            title: "County Governance Performance",
            description: "Citizen ratings of county government performance in service delivery.",
            category: "politics",
            thumbnail: "img/Others/Thumbanails/county.png",
            votes: 987,
            comments: 56,
            status: "scheduled",
            created: "3 days ago"
        }
    ];

    // Update stats counters
    document.getElementById('active-polls-count').textContent = polls.filter(p => p.status === 'active').length;
    document.getElementById('closed-polls-count').textContent = polls.filter(p => p.status === 'closed').length;
    document.getElementById('scheduled-polls-count').textContent = polls.filter(p => p.status === 'scheduled').length;

    // Clear existing cards
    pollsGrid.innerHTML = '';

    // Create cards for each poll
    polls.forEach(poll => {
        const pollCard = document.createElement('div');
        pollCard.className = 'poll-card';
        pollCard.innerHTML = `
            <div class="poll-card-header">
                <img src="${poll.thumbnail}" alt="Poll thumbnail" class="poll-card-thumbnail">
                <span class="poll-card-status ${poll.status}">${poll.status}</span>
                <span class="poll-card-category ${poll.category}">
                    ${poll.category.charAt(0).toUpperCase() + poll.category.slice(1)}
                </span>
            </div>
            <div class="poll-card-content">
                <h3 class="poll-card-title">${poll.title}</h3>
                <p class="poll-card-description">${poll.description}</p>
                <div class="poll-card-meta">
                    <span>${poll.created}</span>
                    <span>${poll.comments} comments</span>
                </div>
                <div class="poll-card-stats">
                    <div class="poll-card-stat">
                        <div class="poll-card-stat-value">${poll.votes}</div>
                        <div class="poll-card-stat-label">Votes</div>
                    </div>
                    <div class="poll-card-stat">
                        <div class="poll-card-stat-value">${Math.floor(poll.votes / 10)}%</div>
                        <div class="poll-card-stat-label">Participation</div>
                    </div>
                </div>
                <button class="poll-card-btn edit" onclick="window.location.href='admin-poll-edit.html?id=${poll.id}'">
                   <i class="fas fa-edit"></i> Edit
                 </button>
                    <button class="poll-card-btn results" onclick="viewPollResults(${poll.id})">
                        <i class="fas fa-chart-bar"></i> Results
                    </button>
                    <button class="poll-card-btn delete" onclick="deletePoll(${poll.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        `;
        pollsGrid.appendChild(pollCard);
    });

    attachEditHandlers();
}

function findPollById(id) {
    return polls.find(p => p.id == id); // Use `==` to allow string/number match
}

function filterPolls() {
    const category = document.getElementById('poll-category-filter').value;
    const status = document.getElementById('poll-status-filter').value;
    const region = document.getElementById('poll-region-filter').value;
    const searchTerm = document.getElementById('poll-search').value.toLowerCase();

    const pollCards = document.querySelectorAll('.poll-card');

    pollCards.forEach(card => {
        const cardCategory = card.querySelector('.poll-card-category').classList[1];
        const cardStatus = card.querySelector('.poll-card-status').classList[1];
        const cardTitle = card.querySelector('.poll-card-title').textContent.toLowerCase();
        const cardDesc = card.querySelector('.poll-card-description').textContent.toLowerCase();

        const categoryMatch = category === 'all' || cardCategory === category;
        const statusMatch = status === 'all' || cardStatus === status;
        const searchMatch = searchTerm === '' ||
            cardTitle.includes(searchTerm) ||
            cardDesc.includes(searchTerm);

        // Region filter would need additional data attributes on cards
        const regionMatch = true; // Simplified for this example

        if (categoryMatch && statusMatch && searchMatch && regionMatch) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}

// Leadership location functions
function updateLeadershipRegions() {
    const country = document.getElementById('leadership-country').value;
    const regionSelect = document.getElementById('leadership-region');

    // Clear existing options
    regionSelect.innerHTML = '<option value="">Select Region/County</option>';

    if (country === 'kenya') {
        const counties = [
            'Baringo', 'Bomet', 'Bungoma', 'Busia', 'Elgeyo-Marakwet', 'Embu',
            'Garissa', 'Homa Bay', 'Isiolo', 'Kajiado', 'Kakamega', 'Kericho',
            'Kiambu', 'Kilifi', 'Kirinyaga', 'Kisii', 'Kisumu', 'Kitui', 'Kwale',
            'Laikipia', 'Lamu', 'Machakos', 'Makueni', 'Mandera', 'Marsabit',
            'Meru', 'Migori', 'Mombasa', 'Murang\'a', 'Nairobi', 'Nakuru', 'Nandi',
            'Narok', 'Nyamira', 'Nyandarua', 'Nyeri', 'Samburu', 'Siaya',
            'Taita-Taveta', 'Tana River', 'Tharaka-Nithi', 'Trans Nzoia',
            'Turkana', 'Uasin Gishu', 'Vihiga', 'Wajir', 'West Pokot'
        ];

        counties.forEach(county => {
            const option = document.createElement('option');
            option.value = county.toLowerCase().replace(/\s+/g, '-');
            option.textContent = county;
            regionSelect.appendChild(option);
        });
    } else if (country === 'tanzania') {
        const regions = [
            'Arusha', 'Dar es Salaam', 'Dodoma', 'Geita', 'Iringa', 'Kagera',
            'Katavi', 'Kigoma', 'Kilimanjaro', 'Lindi', 'Manyara', 'Mara',
            'Mbeya', 'Morogoro', 'Mtwara', 'Mwanza', 'Njombe', 'Pemba North',
            'Pemba South', 'Pwani', 'Rukwa', 'Ruvuma', 'Shinyanga', 'Simiyu',
            'Singida', 'Songwe', 'Tabora', 'Tanga', 'Unguja North', 'Unguja South'
        ];

        regions.forEach(region => {
            const option = document.createElement('option');
            option.value = region.toLowerCase().replace(/\s+/g, '-');
            option.textContent = region;
            regionSelect.appendChild(option);
        });
    } else if (country === 'uganda') {
        const regions = [
            'Central', 'Eastern', 'Northern', 'Western'
        ];

        regions.forEach(region => {
            const option = document.createElement('option');
            option.value = region.toLowerCase();
            option.textContent = region;
            regionSelect.appendChild(option);
        });
    }
}

function updateLeadershipConstituencies() {
    const region = document.getElementById('leadership-region').value;
    const country = document.getElementById('leadership-country').value;
    const constituencySelect = document.getElementById('leadership-constituency');

    // Clear existing options
    constituencySelect.innerHTML = '<option value="">Select Constituency/District</option>';

    if (!region) return;

    // In a real app, this would fetch from an API based on region/country
    // Here we'll just simulate with some sample data
    let constituencies = [];

    if (country === 'kenya') {
        // Sample constituencies for some Kenyan counties
        if (region === 'nairobi') {
            constituencies = [
                'Westlands', 'Dagoretti North', 'Dagoretti South', 'Langata',
                'Kibra', 'Roysambu', 'Kasarani', 'Ruaraka', 'Embakasi South',
                'Embakasi North', 'Embakasi Central', 'Embakasi East',
                'Embakasi West', 'Makadara', 'Kamukunji', 'Starehe', 'Mathare'
            ];
        } else if (region === 'mombasa') {
            constituencies = [
                'Changamwe', 'Jomvu', 'Kisauni', 'Nyali', 'Likoni', 'Mvita'
            ];
        } else if (region === 'kisumu') {
            constituencies = [
                'Kisumu East', 'Kisumu West', 'Kisumu Central', 'Seme',
                'Nyando', 'Muhoroni', 'Nyakach'
            ];
        }
    } else if (country === 'tanzania') {
        // Sample constituencies for some Tanzanian regions
        if (region === 'dar-es-salaam') {
            constituencies = [
                'Ilala', 'Kinondoni', 'Temeke', 'Kigamboni', 'Ubungo'
            ];
        } else if (region === 'arusha') {
            constituencies = [
                'Arusha Urban', 'Arusha Rural', 'Karatu', 'Longido', 'Monduli', 'Ngorongoro'
            ];
        }
    } else if (country === 'uganda') {
        // Sample constituencies for Ugandan regions
        if (region === 'central') {
            constituencies = [
                'Kampala Central', 'Kawempe', 'Makindye', 'Nakawa', 'Rubaga'
            ];
        }
    }

    // Add the constituencies to the select
    constituencies.forEach(constituency => {
        const option = document.createElement('option');
        option.value = constituency.toLowerCase().replace(/\s+/g, '-');
        option.textContent = constituency;
        constituencySelect.appendChild(option);
    });
}

// Poll actions
function editPoll(pollId) {
    // In a real app, this would fetch the poll data and populate the form
    console.log('Editing poll:', pollId);
    openCreatePollModal();
    // You would then load the poll data into the form
}

function viewPollResults(pollId) {
    // In a real app, this would show detailed results
    console.log('Viewing results for poll:', pollId);
    alert(`Viewing results for poll ${pollId}. This would show detailed analytics in a real app.`);
}

function deletePoll(pollId) {
    if (confirm('Are you sure you want to delete this poll? This action cannot be undone.')) {
        // In a real app, this would make an API call to delete the poll
        console.log('Deleting poll:', pollId);
        alert(`Poll ${pollId} deleted successfully.`);
        // Refresh the poll list
        populatePollCards();
    }
}

// Add this to your admin-poll.js file
function populatePollCards() {
    const pollsGrid = document.querySelector('.polls-grid');

    // Sample poll data
    const polls = [{
            id: 1,
            title: "2027 Presidential Approval Ratings",
            description: "Latest survey results showing presidential approval ratings across all counties.",
            category: "leadership",
            thumbnail: "img/Others/Thumbanails/presidental-questioning.jpg",
            votes: 1245,
            comments: 89,
            status: "active",
            created: "2 days ago"
        },
        {
            id: 2,
            title: "Public Opinion on Inflation Control",
            description: "Poll assessing citizen satisfaction with government measures to combat inflation.",
            category: "economy",
            thumbnail: "img/Others/Thumbanails/Infaltion.jpeg",
            votes: 876,
            comments: 42,
            status: "active",
            created: "5 days ago"
        },
        {
            id: 3,
            title: "Online Learning Satisfaction Survey",
            description: "Results from a national survey on student and parent satisfaction with online learning platforms.",
            category: "development",
            thumbnail: "img/Others/Thumbanails/istock-1065782522.jpg",
            votes: 543,
            comments: 31,
            status: "closed",
            created: "1 week ago"
        },
        {
            id: 4,
            title: "County Governance Performance",
            description: "Citizen ratings of county government performance in service delivery.",
            category: "governance",
            thumbnail: "img/Others/Thumbanails/county.png",
            votes: 987,
            comments: 56,
            status: "scheduled",
            created: "3 days ago"
        }
    ];

    // Clear existing cards
    pollsGrid.innerHTML = '';

    // Create cards for each poll
    polls.forEach(poll => {
        const pollCard = document.createElement('div');
        pollCard.className = 'poll-card';
        pollCard.innerHTML = `
            <div class="poll-card-header">
                <img src="${poll.thumbnail}" alt="Poll thumbnail" class="poll-card-thumbnail">
                <span class="poll-card-status ${poll.status}">${poll.status}</span>
                <span class="poll-card-category ${poll.category}">${poll.category.replace('-', ' ')}</span>
            </div>
            <div class="poll-card-content">
                <h3 class="poll-card-title">${poll.title}</h3>
                <p class="poll-card-description">${poll.description}</p>
                <div class="poll-card-meta">
                    <span>${poll.created}</span>
                    <span>${poll.comments} comments</span>
                </div>
                <div class="poll-card-stats">
                    <div class="poll-card-stat">
                        <div class="poll-card-stat-value">${poll.votes}</div>
                        <div class="poll-card-stat-label">Votes</div>
                    </div>
                    <div class="poll-card-stat">
                        <div class="poll-card-stat-value">${Math.floor(poll.votes / 10)}%</div>
                        <div class="poll-card-stat-label">Participation</div>
                    </div>
                </div>
                <div class="poll-card-actions">
                    <button class="poll-card-btn edit" onclick="window.location.href='admin-poll-edit.html?id=${poll.id}'">
                   <i class="fas fa-edit"></i> Edit
                 </button>
                    <button class="poll-card-btn results" onclick="viewResults(${poll.id})">
                        <i class="fas fa-chart-bar"></i> Results
                    </button>
                    <button class="poll-card-btn delete" onclick="deletePoll(${poll.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        `;
        pollsGrid.appendChild(pollCard);
    });
}

// Add these placeholder functions for the actions
function editPoll(pollId) {
    console.log('Editing poll:', pollId);
    // In a real app, this would open an edit modal
}

function viewResults(pollId) {
    showPollResults(pollId);
    viewPollResults(pollId);

    function viewResults(pollId) {
        const poll = polls.find(p => p.id === pollId);
        if (!poll) return alert('Poll not found.');

        let resultsHtml = `
        <h3>Results for "${poll.title}"</h3>
        <p>Status: ${poll.status}</p>
        <p>Votes: ${poll.votes}</p>
        <p>Comments: ${poll.comments}</p>
    `;

        if (poll.status === 'closed') {
            resultsHtml += `<p><strong>This poll is closed. These are the final results.</strong></p>`;
        }

        // Show results in a modal or section
        const resultsModal = document.createElement('div');
        resultsModal.className = 'results-modal';
        resultsModal.innerHTML = `
        <div class="results-content">
            ${resultsHtml}
            <button onclick="this.parentElement.parentElement.remove()">Close</button>
        </div>
    `;
        document.body.appendChild(resultsModal);
    }

}

function deletePoll(pollId) {
    console.log('Deleting poll:', pollId);
    if (confirm('Are you sure you want to delete this poll?')) {
        // In a real app, this would delete the poll from the database
    }
}

// Call the function when the page loads
document.addEventListener('DOMContentLoaded', populatePollCards);

// Filter polls by category
document.getElementById('poll-category-filter').addEventListener('change', function() {
    const category = this.value;
    const pollCards = document.querySelectorAll('.poll-card');

    pollCards.forEach(card => {
        if (category === 'all' || card.querySelector('.poll-card-category').classList.contains(category)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});

// Filter polls by status
document.getElementById('poll-status-filter').addEventListener('change', function() {
    const status = this.value;
    const pollCards = document.querySelectorAll('.poll-card');

    pollCards.forEach(card => {
        if (status === 'all' || card.querySelector('.poll-card-status').classList.contains(status)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});

// Function to show poll results
function showPollResults(pollId) {
    // In a real app, you would fetch this data from your backend
    const pollData = {
        id: 1,
        title: "2027 Presidential Approval Ratings",
        description: "Latest survey results showing presidential approval ratings across all counties. This poll was conducted nationwide with a representative sample of voters.",
        status: "live", // or "closed"
        totalVotes: 1245,
        options: [{
                id: 1,
                title: "William Ruto",
                photo: "img/administration.jpg",
                color: "#4CAF50",
                votes: 543,
                percentage: 43.6
            },
            {
                id: 2,
                title: "Raila Odinga",
                photo: "img/Raila odinga.jpg",
                color: "#2196F3",
                votes: 487,
                percentage: 39.1
            },
            {
                id: 3,
                title: "Martha Karua",
                photo: "img/marthaKarua.jpg",
                color: "#9C27B0",
                votes: 215,
                percentage: 17.3
            }
        ],
        comments: [{
                id: 1,
                author: "John Doe",
                avatar: "img/vector/Vector 2.png",
                time: "2 hours ago",
                text: "The results are quite surprising given the current economic situation."
            },
            {
                id: 2,
                author: "Jane Smith",
                avatar: "img/vector/Vector 6.png",
                time: "1 day ago",
                text: "I think the sample size might be skewed towards urban areas."
            }
        ],
        allowComments: true,
        timeSeriesData: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
            datasets: [{
                    label: "William Ruto",
                    data: [35, 38, 40, 42, 43, 43.6],
                    borderColor: "#4CAF50",
                    backgroundColor: "rgba(76, 175, 80, 0.1)"
                },
                {
                    label: "Raila Odinga",
                    data: [45, 43, 42, 41, 40, 39.1],
                    borderColor: "#2196F3",
                    backgroundColor: "rgba(33, 150, 243, 0.1)"
                },
                {
                    label: "Martha Karua",
                    data: [20, 19, 18, 17, 17, 17.3],
                    borderColor: "#9C27B0",
                    backgroundColor: "rgba(156, 39, 176, 0.1)"
                }
            ]
        }
    };

    // Create modal HTML
    const modalHTML = `
        <div class="poll-results-modal" id="poll-results-modal-${pollId}">
            <div class="poll-results-content">
                <div class="poll-results-header">
                    <div>
                        <h2 class="poll-results-title">${pollData.title}</h2>
                        <span class="poll-status-badge ${pollData.status}">${pollData.status}</span>
                    </div>
                    <button class="close-results-modal">&times;</button>
                </div>
                
                <div class="poll-results-body">
                    <div class="poll-option-results">
                        ${pollData.options.map(option => `
                            <div class="poll-option-item">
                                <img src="${option.photo}" alt="${option.title}" class="poll-option-photo">
                                <span class="poll-option-name">${option.title}</span>
                                <div class="poll-option-bar-container">
                                    <div class="poll-option-bar" style="background-color: ${option.color}20">
                                        <div class="poll-option-bar-fill" style="width: ${option.percentage}%; background-color: ${option.color}"></div>
                                    </div>
                                </div>
                                <span class="poll-option-count" data-votes="${option.votes}" data-percentage="${option.percentage}">${option.votes} votes</span>
                            </div>
                        `).join('')}
                        <div class="poll-total-votes">Total: ${pollData.totalVotes} votes</div>
                    </div>
                    
                    <div class="poll-description">
                        <p>${pollData.description}</p>
                    </div>
                    
                    <div class="poll-charts-container">
                        <div class="poll-chart">
                            <div class="chart-header">
                                <h3 class="chart-title">Vote Distribution</h3>
                            </div>
                            <div class="chart-canvas-container">
                                <canvas id="poll-pie-chart-${pollId}"></canvas>
                            </div>
                        </div>
                        
                        <div class="poll-chart">
                            <div class="chart-header">
                                <h3 class="chart-title">Trend Over Time</h3>
                                <button class="chart-toggle" id="toggle-chart-type-${pollId}">
                                    <span>Percentage</span>
                                    <i class="fas fa-exchange-alt"></i>
                                </button>
                            </div>
                            <div class="chart-canvas-container">
                                <canvas id="poll-line-chart-${pollId}"></canvas>
                            </div>
                        </div>
                    </div>
                    
                    ${pollData.allowComments ? `
                    <div class="poll-comments-section">
                        <h3 class="comments-title">Comments</h3>
                        ${pollData.comments.length > 0 ? `
                            <div class="comment-list">
                                ${pollData.comments.map(comment => `
                                    <div class="comment-item">
                                        <div class="comment-header">
                                            <img src="${comment.avatar}" alt="${comment.author}" class="comment-avatar">
                                            <span class="comment-author">${comment.author}</span>
                                            <span class="comment-time">${comment.time}</span>
                                        </div>
                                        <p class="comment-text">${comment.text}</p>
                                    </div>
                                `).join('')}
                            </div>
                        ` : `
                            <div class="no-comments">No comments yet. Be the first to comment!</div>
                        `}
                    </div>
                    ` : ''}
                </div>
            </div>
        </div>
    `;
    
    // Add modal to DOM
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Show modal
    const modal = document.getElementById(`poll-results-modal-${pollId}`);
    modal.style.display = 'block';
    
    // Initialize charts
    initializePollCharts(pollId, pollData);
    
    // Close modal when clicking X
    modal.querySelector('.close-results-modal').addEventListener('click', () => {
        closePollResultsModal(pollId);
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closePollResultsModal(pollId);
        }
    });
    
    // Toggle between votes and percentage
    const voteCounts = modal.querySelectorAll('.poll-option-count');
    voteCounts.forEach(count => {
        count.addEventListener('click', function() {
            const votes = this.getAttribute('data-votes');
            const percentage = this.getAttribute('data-percentage');
            
            if (this.textContent.includes('votes')) {
                this.textContent = `${percentage}%`;
            } else {
                this.textContent = `${votes} votes`;
            }
        });
    });
    
    // If poll is live, set up auto-refresh
    if (pollData.status === 'live') {
        setupLiveUpdates(pollId);
    }
}

function closePollResultsModal(pollId) {
    const modal = document.getElementById(`poll-results-modal-${pollId}`);
    if (modal) {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

function initializePollCharts(pollId, pollData) {
    // Pie Chart
    const pieCtx = document.getElementById(`poll-pie-chart-${pollId}`).getContext('2d');
    new Chart(pieCtx, {
        type: 'pie',
        data: {
            labels: pollData.options.map(option => option.title),
            datasets: [{
                data: pollData.options.map(option => option.percentage),
                backgroundColor: pollData.options.map(option => option.color),
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.label}: ${context.raw}% (${pollData.options[context.dataIndex].votes} votes)`;
                        }
                    }
                }
            }
        }
    });
    
    // Line Chart
    const lineCtx = document.getElementById(`poll-line-chart-${pollId}`).getContext('2d');
    const lineChart = new Chart(lineCtx, {
        type: 'line',
        data: pollData.timeSeriesData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: false,
                    title: {
                        display: true,
                        text: 'Percentage'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Month'
                    }
                }
            },
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${context.raw}%`;
                        }
                    }
                }
            }
        }
    });
    
    // Toggle between votes and percentage for line chart
    const toggleBtn = document.getElementById(`toggle-chart-type-${pollId}`);
    if (toggleBtn) {
        toggleBtn.addEventListener('click', function() {
            const span = this.querySelector('span');
            if (span.textContent === 'Percentage') {
                span.textContent = 'Votes';
                // Update chart to show votes instead of percentage
                lineChart.data.datasets.forEach((dataset, i) => {
                    dataset.data = pollData.timeSeriesData.datasets[i].data.map(p => 
                        Math.round(p * pollData.totalVotes / 100)
                    );
                });
                lineChart.options.scales.y.title.text = 'Votes';
                lineChart.update();
            } else {
                span.textContent = 'Percentage';
                // Update chart to show percentage
                lineChart.data.datasets.forEach((dataset, i) => {
                    dataset.data = pollData.timeSeriesData.datasets[i].data;
                });
                lineChart.options.scales.y.title.text = 'Percentage';
                lineChart.update();
            }
        });
    }
}

function setupLiveUpdates(pollId) {
    // In a real app, this would connect to a WebSocket or use polling to get updates
    console.log(`Setting up live updates for poll ${pollId}`);
    
    // Simulate live updates for demo purposes
    const interval = setInterval(() => {
        const modal = document.getElementById(`poll-results-modal-${pollId}`);
        if (!modal) {
            clearInterval(interval);
            return;
        }
        
        // Randomly increment some votes
        const voteElements = modal.querySelectorAll('.poll-option-count');
        voteElements.forEach(el => {
            const currentVotes = parseInt(el.getAttribute('data-votes'));
            const newVotes = currentVotes + Math.floor(Math.random() * 5);
            const totalVotes = Array.from(voteElements).reduce((sum, el) => {
                return sum + parseInt(el.getAttribute('data-votes'));
            }, 0);
            
            const newPercentage = ((newVotes / (totalVotes + (newVotes - currentVotes))) * 100).toFixed(1);
            
            el.setAttribute('data-votes', newVotes);
            el.setAttribute('data-percentage', newPercentage);
            
            if (el.textContent.includes('votes')) {
                el.textContent = `${newVotes} votes`;
            } else {
                el.textContent = `${newPercentage}%`;
            }
            
            // Update the bar width
            const barFill = el.closest('.poll-option-item').querySelector('.poll-option-bar-fill');
            barFill.style.width = `${newPercentage}%`;
            
            // Update total votes
            const totalElement = modal.querySelector('.poll-total-votes');
            if (totalElement) {
                const newTotal = Array.from(voteElements).reduce((sum, el) => {
                    return sum + parseInt(el.getAttribute('data-votes'));
                }, 0);
                totalElement.textContent = `Total: ${newTotal} votes`;
            }
        });
    }, 3000);
}

// Function to open edit poll modal with poll data
function openEditPollModal(poll) {
  const modal = document.getElementById('edit-poll-modal');
  if (!modal) return;

  currentEditingPollId = poll.id;
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';

  document.getElementById('edit-poll-title').value = poll.title;
  document.getElementById('edit-poll-description').value = poll.description;

  const optionsContainer = document.getElementById('edit-options-container');
  optionsContainer.innerHTML = '';

  poll.options.forEach((option, index) => {
    const optionDiv = document.createElement('div');
    optionDiv.className = 'edit-option';

    optionDiv.innerHTML = `
      <label>Option ${index + 1} - ${option.title}:</label>
      <div style="display:flex; align-items:center; gap:10px;">
        <input type="number" class="edit-vote-count" data-index="${index}" value="${option.votes}" min="0" style="width:60px;" />
        <button type="button" class="btn-decrease" data-index="${index}">-</button>
        <span>${option.votes} votes</span>
        <button type="button" class="btn-increase" data-index="${index}">+</button>
      </div>
    `;
    optionsContainer.appendChild(optionDiv);
  });

  document.querySelectorAll('.btn-increase').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = btn.dataset.index;
      const input = document.querySelector(`input[data-index='${idx}']`);
      input.value = parseInt(input.value) + 1;
    });
  });

  document.querySelectorAll('.btn-decrease').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = btn.dataset.index;
      const input = document.querySelector(`input[data-index='${idx}']`);
      input.value = Math.max(0, parseInt(input.value) - 1);
    });
  });

document.querySelectorAll('.poll-card-btn.edit').forEach(button => {
    button.addEventListener('click', function () {
        const pollId = this.dataset.pollId;
        const poll = findPollById(pollId); // Implement this lookup
        openEditPollModal(poll);
    });
});

}

// Close modal logic
if (document.querySelector('.close-edit-modal')) {
  document.querySelector('.close-edit-modal').addEventListener('click', function () {
    document.getElementById('edit-poll-modal').style.display = 'none';
    document.body.style.overflow = 'auto';
  });
}

// Submit edit form
if (document.getElementById('edit-poll-form')) {
  document.getElementById('edit-poll-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const poll = findPollById(currentEditingPollId);
    if (!poll) return;

    poll.title = document.getElementById('edit-poll-title').value;
    poll.description = document.getElementById('edit-poll-description').value;

    document.querySelectorAll('.edit-vote-count').forEach(input => {
      const index = input.dataset.index;
      poll.options[index].votes = parseInt(input.value);
    });

    populatePollCards();
    document.getElementById('edit-poll-modal').style.display = 'none';
    document.body.style.overflow = 'auto';
  });
}

// Function to close edit poll modal
function closeEditPollModal() {
    document.getElementById('edit-poll-modal').style.display = 'none';
    document.body.classList.remove('modal-open');
    resetEditPollForm();
}

// Function to fetch poll data from database
async function fetchPollData(pollId) {
    try {
        // Replace with your actual API call
        const response = await fetch(`/api/polls/${pollId}`);
        if (!response.ok) {
            throw new Error('Failed to fetch poll data');
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching poll:', error);
        throw error;
    }
}

// Function to populate edit form with poll data
function populateEditPollForm(pollData) {
    // Basic info
    document.getElementById('edit-poll-title').value = pollData.title;
    document.getElementById('edit-poll-title-display').textContent = pollData.title;
    document.getElementById('edit-poll-description').value = pollData.description;
    document.getElementById('edit-desc-char-count').textContent = pollData.description.length;
    
    // Set category
    document.querySelector(`input[name="edit-poll-category"][value="${pollData.category}"]`).checked = true;
    
    // Set thumbnail if exists
    if (pollData.thumbnail) {
        document.getElementById('edit-thumbnail-image').src = pollData.thumbnail;
        document.getElementById('edit-thumbnail-image').style.display = 'block';
        document.querySelector('#edit-thumbnail-preview .placeholder').style.display = 'none';
    }
    
    // Leadership details if applicable
    if (pollData.leadershipDetails) {
        document.getElementById('edit-leadership-country').value = pollData.leadershipDetails.country;
        updateEditLeadershipRegions();
        setTimeout(() => {
            document.getElementById('edit-leadership-region').value = pollData.leadershipDetails.region;
            updateEditLeadershipConstituencies();
            setTimeout(() => {
                document.getElementById('edit-leadership-constituency').value = pollData.leadershipDetails.constituency;
            }, 100);
        }, 100);
    }
    
    // Populate current options
    const optionsContainer = document.getElementById('edit-poll-options-container');
    optionsContainer.innerHTML = '';
    
    pollData.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'edit-poll-option-item';
        optionElement.innerHTML = `
            <div class="option-content">
                <input type="text" value="${option.text}" class="edit-option-text" data-option-id="${option.id}">
                <span class="option-votes">Votes: ${option.votes}</span>
            </div>
            <div class="option-actions">
                <button type="button" class="btn-icon edit-remove-option" title="Remove" data-option-id="${option.id}">
                    <i class="fas fa-times"></i>
                </button>
                <button type="button" class="btn-icon edit-adjust-votes" title="Adjust Votes" data-option-id="${option.id}">
                    <i class="fas fa-plus-minus"></i>
                </button>
            </div>
        `;
        optionsContainer.appendChild(optionElement);
    });
    
    // Voting type
    document.getElementById('edit-poll-voting-type').value = pollData.votingType;
    
    // Duration
    if (pollData.customDuration) {
        document.getElementById('edit-poll-duration').value = 'custom';
        toggleEditCustomDuration();
        document.getElementById('edit-poll-start-date').value = formatDateTimeForInput(pollData.startDate);
        document.getElementById('edit-poll-end-date').value = formatDateTimeForInput(pollData.endDate);
    } else {
        document.getElementById('edit-poll-duration').value = pollData.duration;
    }
    
    // Settings
    document.getElementById('edit-allow-comments').checked = pollData.allowComments;
    document.getElementById('edit-anonymous-voting').checked = pollData.anonymousVoting;
    document.getElementById('edit-show-results-before').checked = pollData.showResultsBefore;
    document.getElementById('edit-require-verification').checked = pollData.requireVerification;
    
    // Visibility
    document.getElementById('edit-poll-visibility').value = pollData.visibility;
    if (pollData.visibility === 'private') {
        toggleEditPasswordField();
        document.getElementById('edit-poll-password').value = pollData.password;
    }
    
    // Results display
    document.getElementById('edit-results-gradient').value = pollData.resultsGradient || '#4CAF50';
    document.getElementById('edit-results-display').value = pollData.resultsDisplay || 'percentage';
    
    // Initialize step navigation
    setupEditPollStepNavigation();
}

// Helper function to format date for datetime-local input
function formatDateTimeForInput(dateString) {
    const date = new Date(dateString);
    return date.toISOString().slice(0, 16);
}

// Function to update leadership regions based on selected country
function updateEditLeadershipRegions() {
    const country = document.getElementById('edit-leadership-country').value;
    const regionSelect = document.getElementById('edit-leadership-region');
    
    regionSelect.innerHTML = '<option value="">Select Region/County</option>';
    
    if (country === 'kenya') {
        // Add Kenyan counties
        const counties = ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', /* ... other counties */];
        counties.forEach(county => {
            const option = document.createElement('option');
            option.value = county.toLowerCase().replace(' ', '-');
            option.textContent = county;
            regionSelect.appendChild(option);
        });
    } else if (country === 'tanzania') {
        // Add Tanzanian regions
        const regions = ['Dar es Salaam', 'Arusha', 'Dodoma', /* ... other regions */];
        regions.forEach(region => {
            const option = document.createElement('option');
            option.value = region.toLowerCase().replace(' ', '-');
            option.textContent = region;
            regionSelect.appendChild(option);
        });
    }
    // Add other countries as needed
}

// Function to update leadership constituencies based on selected region
function updateEditLeadershipConstituencies() {
    const region = document.getElementById('edit-leadership-region').value;
    const constituencySelect = document.getElementById('edit-leadership-constituency');
    
    constituencySelect.innerHTML = '<option value="">Select Constituency/District</option>';
    
    if (region) {
        // This would be replaced with actual constituencies from your database
        // For demo purposes, we'll add some generic ones
        const constituencies = ['Central', 'North', 'South', 'East', 'West'];
        constituencies.forEach(constituency => {
            const option = document.createElement('option');
            option.value = constituency.toLowerCase();
            option.textContent = constituency;
            constituencySelect.appendChild(option);
        });
    }
}

// Function to toggle custom duration fields
function toggleEditCustomDuration() {
    const customFields = document.getElementById('edit-custom-duration-fields');
    if (document.getElementById('edit-poll-duration').value === 'custom') {
        customFields.style.display = 'block';
    } else {
        customFields.style.display = 'none';
    }
}

// Function to toggle password field for private polls
function toggleEditPasswordField() {
    const passwordFields = document.getElementById('edit-private-poll-fields');
    if (document.getElementById('edit-poll-visibility').value === 'private') {
        passwordFields.style.display = 'block';
    } else {
        passwordFields.style.display = 'none';
    }
}

// Function to setup step navigation for edit poll form
function setupEditPollStepNavigation() {
    const steps = document.querySelectorAll('#edit-poll-modal .form-step');
    const prevBtn = document.getElementById('edit-prev-step-btn');
    const nextBtn = document.getElementById('edit-next-step-btn');
    const submitBtn = document.getElementById('edit-submit-poll-btn');
    let currentStep = 0;
    
    function showStep(stepIndex) {
        steps.forEach((step, index) => {
            step.classList.toggle('active', index === stepIndex);
            step.style.display = index === stepIndex ? 'block' : 'none';
        });
        
        // Update progress steps
        document.querySelectorAll('#edit-poll-modal .progress-steps .step').forEach((step, index) => {
            step.classList.toggle('active', index <= stepIndex);
        });
        
        // Update button visibility
        prevBtn.style.display = stepIndex === 0 ? 'none' : 'inline-block';
        nextBtn.style.display = stepIndex === steps.length - 1 ? 'none' : 'inline-block';
        submitBtn.style.display = stepIndex === steps.length - 1 ? 'inline-block' : 'none';
    }
    
    prevBtn.addEventListener('click', () => {
        if (currentStep > 0) {
            currentStep--;
            showStep(currentStep);
        }
    });
    
    nextBtn.addEventListener('click', () => {
        if (validateStep(currentStep)) {
            currentStep++;
            showStep(currentStep);
            updateEditReviewSection();
        }
    });
    
    // Initialize
    showStep(0);
}

// Function to validate current step
function validateStep(stepIndex) {
    switch (stepIndex) {
        case 0: // Basic info
            const title = document.getElementById('edit-poll-title').value.trim();
            if (!title) {
                alert('Please enter a poll title');
                return false;
            }
            return true;
            
        case 1: // Poll options
            const options = document.querySelectorAll('#edit-poll-options-container .edit-poll-option-item');
            if (options.length < 2) {
                alert('Please add at least two options');
                return false;
            }
            return true;
            
        // Other steps don't require validation
        default:
            return true;
    }
}

// Function to update review section with current values
function updateEditReviewSection() {
    // Basic info
    document.getElementById('edit-review-title').textContent = document.getElementById('edit-poll-title').value;
    document.getElementById('edit-review-description').textContent = document.getElementById('edit-poll-description').value;
    
    // Category
    const category = document.querySelector('input[name="edit-poll-category"]:checked').value;
    const categoryBadge = document.getElementById('edit-review-category');
    categoryBadge.textContent = category.charAt(0).toUpperCase() + category.slice(1);
    categoryBadge.className = 'category-badge ' + category;
    
    // Duration
    const duration = document.getElementById('edit-poll-duration').value;
    if (duration === 'custom') {
        const startDate = new Date(document.getElementById('edit-poll-start-date').value);
        const endDate = new Date(document.getElementById('edit-poll-end-date').value);
        document.getElementById('edit-review-duration').textContent = 
            `${formatDate(startDate)} to ${formatDate(endDate)}`;
    } else {
        document.getElementById('edit-review-duration').textContent = 
            duration.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
    }
    
    // Options preview
    const optionsPreview = document.getElementById('edit-options-preview');
    optionsPreview.innerHTML = '';
    
    document.querySelectorAll('#edit-poll-options-container .edit-poll-option-item').forEach(item => {
        const optionText = item.querySelector('.edit-option-text').value;
        const optionVotes = item.querySelector('.option-votes').textContent;
        
        const optionElement = document.createElement('div');
        optionElement.className = 'option-preview-item';
        optionElement.innerHTML = `
            <div class="option-preview-text">${optionText}</div>
            <div class="option-preview-votes">${optionVotes}</div>
        `;
        optionsPreview.appendChild(optionElement);
    });
    
    // Settings summary
    document.getElementById('edit-summary-voting-type').textContent = 
        document.getElementById('edit-poll-voting-type').options[document.getElementById('edit-poll-voting-type').selectedIndex].text;
    document.getElementById('edit-summary-visibility').textContent = 
        document.getElementById('edit-poll-visibility').options[document.getElementById('edit-poll-visibility').selectedIndex].text;
    document.getElementById('edit-summary-comments').textContent = 
        document.getElementById('edit-allow-comments').checked ? 'Enabled' : 'Disabled';
    
    // Check if vote adjustment is enabled
    const voteAdjustmentEnabled = document.getElementById('edit-enable-vote-adjustment').checked;
    document.getElementById('edit-summary-vote-adjustments').textContent = 
        voteAdjustmentEnabled ? 'Enabled' : 'None';
}

// Helper function to format date for display
function formatDate(date) {
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Function to reset edit poll form
function resetEditPollForm() {
    document.getElementById('edit-poll-form').reset();
    document.getElementById('edit-poll-options-container').innerHTML = '';
    document.getElementById('edit-new-poll-options-container').innerHTML = '';
    document.getElementById('edit-vote-adjustment-fields').innerHTML = '';
    document.getElementById('edit-vote-adjustment-fields').style.display = 'none';
    document.getElementById('edit-enable-vote-adjustment').checked = false;
    
    // Reset thumbnail
    document.getElementById('edit-thumbnail-image').src = '';
    document.getElementById('edit-thumbnail-image').style.display = 'none';
    document.querySelector('#edit-thumbnail-preview .placeholder').style.display = 'flex';
}

// Event listeners for edit poll modal
document.addEventListener('DOMContentLoaded', function() {
    // Thumbnail upload
    document.getElementById('edit-upload-thumbnail').addEventListener('click', function() {
        document.getElementById('edit-thumbnail-input').click();
    });
    
    document.getElementById('edit-thumbnail-input').addEventListener('change', function(e) {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = function(event) {
                document.getElementById('edit-thumbnail-image').src = event.target.result;
                document.getElementById('edit-thumbnail-image').style.display = 'block';
                document.querySelector('#edit-thumbnail-preview .placeholder').style.display = 'none';
            };
            reader.readAsDataURL(e.target.files[0]);
        }
    });
    
    // Remove thumbnail
    document.getElementById('edit-remove-thumbnail').addEventListener('click', function() {
        document.getElementById('edit-thumbnail-image').src = '';
        document.getElementById('edit-thumbnail-image').style.display = 'none';
        document.querySelector('#edit-thumbnail-preview .placeholder').style.display = 'flex';
        document.getElementById('edit-thumbnail-input').value = '';
    });
    
    // Add new option
    document.getElementById('edit-add-option-btn').addEventListener('click', function() {
        const container = document.getElementById('edit-new-poll-options-container');
        const optionId = 'new-' + Date.now();
        
        const optionElement = document.createElement('div');
        optionElement.className = 'edit-poll-option-item';
        optionElement.innerHTML = `
            <div class="option-content">
                <input type="text" placeholder="Enter option text" class="edit-option-text" data-option-id="${optionId}">
            </div>
            <div class="option-actions">
                <button type="button" class="btn-icon edit-remove-option" title="Remove" data-option-id="${optionId}">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        container.appendChild(optionElement);
    });
    
    // Remove option (delegated event)
    document.getElementById('edit-poll-options-container').addEventListener('click', function(e) {
        if (e.target.closest('.edit-remove-option')) {
            const optionId = e.target.closest('.edit-remove-option').getAttribute('data-option-id');
            document.querySelector(`.edit-poll-option-item[data-option-id="${optionId}"]`)?.remove();
        }
    });
    
    // Adjust votes (delegated event)
    document.getElementById('edit-poll-options-container').addEventListener('click', function(e) {
        if (e.target.closest('.edit-adjust-votes')) {
            const optionId = e.target.closest('.edit-adjust-votes').getAttribute('data-option-id');
            const optionItem = document.querySelector(`.edit-poll-option-item[data-option-id="${optionId}"]`);
            const optionText = optionItem.querySelector('.edit-option-text').value;
            
            // Show vote adjustment fields
            document.getElementById('edit-enable-vote-adjustment').checked = true;
            document.getElementById('edit-vote-adjustment-fields').style.display = 'block';
            
            // Populate adjustment fields
            const adjustmentFields = document.getElementById('edit-vote-adjustment-fields');
            adjustmentFields.innerHTML = `
                <div class="form-group">
                    <label>Adjust Votes for: ${optionText}</label>
                    <div class="form-row">
                        <div class="form-group">
                            <label>Operation</label>
                            <select class="vote-operation">
                                <option value="add">Add Votes</option>
                                <option value="subtract">Subtract Votes</option>
                                <option value="set">Set Exact Value</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Amount</label>
                            <input type="number" class="vote-amount" min="0" value="0">
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Reason for Adjustment</label>
                        <textarea class="vote-reason" placeholder="Explain why you're adjusting these votes"></textarea>
                    </div>
                    <button type="button" class="btn btn-primary btn-sm save-vote-adjustment" data-option-id="${optionId}">
                        Save Adjustment
                    </button>
                </div>
            `;
            
            // Save adjustment
            adjustmentFields.querySelector('.save-vote-adjustment').addEventListener('click', function() {
                const operation = adjustmentFields.querySelector('.vote-operation').value;
                const amount = parseInt(adjustmentFields.querySelector('.vote-amount').value);
                const reason = adjustmentFields.querySelector('.vote-reason').value;
                
                if (isNaN(amount) || amount < 0) {
                    alert('Please enter a valid positive number');
                    return;
                }
                
                // Here you would typically save this adjustment to your database
                // For now, we'll just update the UI
                const votesElement = optionItem.querySelector('.option-votes');
                const currentVotes = parseInt(votesElement.textContent.replace('Votes: ', ''));
                let newVotes = currentVotes;
                
                switch (operation) {
                    case 'add':
                        newVotes += amount;
                        break;
                    case 'subtract':
                        newVotes = Math.max(0, currentVotes - amount);
                        break;
                    case 'set':
                        newVotes = amount;
                        break;
                }
                
                votesElement.textContent = `Votes: ${newVotes}`;
                document.getElementById('edit-vote-adjustment-fields').style.display = 'none';
                
                // Show success message
                alert(`Successfully adjusted votes for "${optionText}"`);
            });
        }
    });
    
    // Toggle vote adjustment fields
    document.getElementById('edit-enable-vote-adjustment').addEventListener('change', function() {
        document.getElementById('edit-vote-adjustment-fields').style.display = 
            this.checked ? 'block' : 'none';
    });
    
    // Form submission
    document.getElementById('edit-poll-form').addEventListener('submit', function(e) {
        e.preventDefault();
        savePollChanges();
    });
});

// Function to save poll changes
async function savePollChanges() {
    const pollId =document.getElementById('poll-container').dataset.pollId;
    const formData = collectEditPollFormData();
    
    try {
        // Replace with your actual API call
        const response = await fetch(`/api/polls/${pollId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });
        
        if (!response.ok) {
            throw new Error('Failed to save poll changes');
        }
        
        const result = await response.json();
        alert('Poll updated successfully!');
        closeEditPollModal();
        
        // Refresh the poll list or current view
        refreshPollDisplay();
    } catch (error) {
        console.error('Error saving poll:', error);
        alert('Failed to save poll changes. Please try again.');
    }
}

// Function to collect data from edit poll form
function collectEditPollFormData() {
    const options = [];
    
    // Current options
    document.querySelectorAll('#edit-poll-options-container .edit-poll-option-item').forEach(item => {
        const optionId = item.querySelector('.edit-option-text').getAttribute('data-option-id');
        const optionText = item.querySelector('.edit-option-text').value;
        const votesText = item.querySelector('.option-votes').textContent;
        const votes = parseInt(votesText.replace('Votes: ', ''));
        
        options.push({
            id: optionId,
            text: optionText,
            votes: votes
        });
    });
    
    // New options
    document.querySelectorAll('#edit-new-poll-options-container .edit-poll-option-item').forEach(item => {
        const optionText = item.querySelector('.edit-option-text').value;
        if (optionText.trim()) {
            options.push({
                id: 'new-' + Date.now(),
                text: optionText,
                votes: 0
            });
        }
    });
    
    // Basic data
    const formData = {
        title: document.getElementById('edit-poll-title').value,
        description: document.getElementById('edit-poll-description').value,
        category: document.querySelector('input[name="edit-poll-category"]:checked').value,
        options: options,
        votingType: document.getElementById('edit-poll-voting-type').value,
        allowComments: document.getElementById('edit-allow-comments').checked,
        anonymousVoting: document.getElementById('edit-anonymous-voting').checked,
        showResultsBefore: document.getElementById('edit-show-results-before').checked,
        requireVerification: document.getElementById('edit-require-verification').checked,
        visibility: document.getElementById('edit-poll-visibility').value,
        resultsGradient: document.getElementById('edit-results-gradient').value,
        resultsDisplay: document.getElementById('edit-results-display').value
    };
    
    // Duration
    const duration = document.getElementById('edit-poll-duration').value;
    if (duration === 'custom') {
        formData.startDate = document.getElementById('edit-poll-start-date').value;
        formData.endDate = document.getElementById('edit-poll-end-date').value;
    } else {
        formData.duration = duration;
    }
    
    // Password if private
    if (formData.visibility === 'private') {
        formData.password = document.getElementById('edit-poll-password').value;
    }
    
    // Leadership details if category is leadership
    if (formData.category === 'leadership') {
        formData.leadershipDetails = {
            country: document.getElementById('edit-leadership-country').value,
            region: document.getElementById('edit-leadership-region').value,
            constituency: document.getElementById('edit-leadership-constituency').value
        };
    }
    
    // Thumbnail (would need actual file upload handling)
    if (document.getElementById('edit-thumbnail-image').style.display !== 'none') {
        formData.thumbnail = document.getElementById('edit-thumbnail-image').src;
    }
    
    return formData;
}

// Function to refresh poll display after edit
function refreshPollDisplay() {
    // This would be specific to how your polls are displayed
    // Might involve re-fetching and re-rendering the poll list
    console.log('Refresh poll display after edit');
}