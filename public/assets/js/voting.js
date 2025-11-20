// Voting page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Sample poll data
    const polls = [
      {
        id: 1,
        title: "Presidential Term Limits",
        category: "governance",
        question: "Should the constitution be amended to limit presidential terms to two?",
        image: "https://source.unsplash.com/random/600x400/?president",
        options: [
          { id: 1, text: "Yes, two terms maximum", votes: 1250 },
          { id: 2, text: "No, let voters decide", votes: 750 },
          { id: 3, text: "Other solution", votes: 250 }
        ],
        status: "active",
        totalVotes: 2250,
        comments: [
          { id: 1, author: "Citizen123", time: "2 hours ago", text: "Term limits prevent power consolidation.", votes: 15 },
          { id: 2, author: "DemocracyNow", time: "1 hour ago", text: "Voters should decide through elections.", votes: 8 }
        ]
      },
      {
        id: 2,
        title: "Universal Basic Income",
        category: "economy",
        question: "Should the government implement a universal basic income program?",
        image: "https://source.unsplash.com/random/600x400/?money",
        options: [
          { id: 1, text: "Yes, immediately", votes: 980 },
          { id: 2, text: "Pilot program first", votes: 1200 },
          { id: 3, text: "No, not feasible", votes: 520 }
        ],
        status: "active",
        totalVotes: 2700,
        comments: []
      },
      {
        id: 3,
        title: "Judicial Reform",
        category: "justice",
        question: "Should judges be subject to term limits and performance reviews?",
        image: "https://source.unsplash.com/random/600x400/?judge",
        options: [
          { id: 1, text: "Yes, absolutely", votes: 1800 },
          { id: 2, text: "No, current system works", votes: 600 },
          { id: 3, text: "Unsure", votes: 300 }
        ],
        status: "active",
        totalVotes: 2700,
        comments: [
          { id: 1, author: "LegalEagle", time: "3 hours ago", text: "Judicial independence is crucial.", votes: 22 }
        ]
      }
    ];
  
    // Render polls
    function renderPolls(filter = "active") {
      const pollsGrid = document.querySelector('.polls-grid');
      pollsGrid.innerHTML = '';
      
      const filteredPolls = polls.filter(poll => poll.status === filter);
      
      if (filteredPolls.length === 0) {
        pollsGrid.innerHTML = '<div class="no-polls">No polls found in this category.</div>';
        return;
      }
      
      filteredPolls.forEach(poll => {
        const pollCard = document.createElement('div');
        pollCard.className = 'poll-card';
        pollCard.innerHTML = `
          <div class="poll-header theme-${poll.category}">
            <div class="poll-category">${poll.category.charAt(0).toUpperCase() + poll.category.slice(1)}</div>
            <h3 class="poll-title">${poll.title}</h3>
            <div class="poll-meta">
              <span><i class="fas fa-users"></i> ${poll.totalVotes.toLocaleString()} votes</span>
              <span><i class="fas fa-clock"></i> Closes in 3 days</span>
            </div>
          </div>
          <div class="poll-body">
            <p class="poll-question">${poll.question}</p>
            ${poll.image ? `<img src="${poll.image}" alt="${poll.title}" class="poll-image">` : ''}
            <div class="voting-options">
              ${poll.options.map(option => `
                <button class="vote-btn" data-poll="${poll.id}" data-option="${option.id}">
                  <i class="far fa-circle"></i>
                  <span>${option.text}</span>
                </button>
              `).join('')}
            </div>
            <div class="vote-stats">
              ${poll.options.map(option => `
                <div class="stat-item">
                  <span class="stat-label">${option.text}</span>
                  <span class="stat-value">${Math.round((option.votes / poll.totalVotes) * 100)}%</span>
                </div>
                <div class="progress-container">
                  <div class="progress-bar" style="width: ${(option.votes / poll.totalVotes) * 100}%; background-color: var(--${poll.category}-color);"></div>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="poll-footer">
            <button class="action-btn view-comments"><i class="far fa-comment"></i> Comments (${poll.comments.length})</button>
            <button class="action-btn share-poll"><i class="fas fa-share-alt"></i> Share</button>
          </div>
          <div class="comments-section">
            <div class="comment-form">
              <input type="text" class="comment-input" placeholder="Add your comment...">
              <button class="comment-submit">Post</button>
            </div>
            <div class="comments-list">
              ${poll.comments.length > 0 ? 
                poll.comments.map(comment => `
                  <div class="comment-item">
                    <div class="comment-header">
                      <span class="comment-author">${comment.author}</span>
                      <span class="comment-time">${comment.time}</span>
                    </div>
                    <p class="comment-text">${comment.text}</p>
                    <div class="comment-actions">
                      <div class="comment-vote">
                        <i class="fas fa-arrow-up"></i>
                        <span>${comment.votes}</span>
                      </div>
                      <div class="comment-vote">
                        <i class="fas fa-arrow-down"></i>
                      </div>
                    </div>
                  </div>
                `).join('') : 
                '<p class="no-comments">No comments yet. Be the first to comment!</p>'
              }
            </div>
          </div>
        `;
        pollsGrid.appendChild(pollCard);
      });
      
      // Initialize event listeners for new elements
      initVotingEvents();
    }
    
    // Initialize voting event listeners
    function initVotingEvents() {
      // Vote button click
      document.querySelectorAll('.vote-btn').forEach(btn => {
        btn.addEventListener('click', function() {
          const pollId = parseInt(this.getAttribute('data-poll'));
          const optionId = parseInt(this.getAttribute('data-option'));
          
          // Remove active class from all buttons in this poll
          this.closest('.poll-card').querySelectorAll('.vote-btn').forEach(b => {
            b.classList.remove('active');
            b.querySelector('i').className = 'far fa-circle';
          });
          
          // Add active class to clicked button
          this.classList.add('active');
          this.querySelector('i').className = 'fas fa-check-circle';
          
          // In a real app, you would send this vote to the server here
          console.log(`Voted for option ${optionId} in poll ${pollId}`);
        });
      });
      
      // View comments toggle
      document.querySelectorAll('.view-comments').forEach(btn => {
        btn.addEventListener('click', function() {
          const commentsSection = this.closest('.poll-card').querySelector('.comments-section');
          commentsSection.style.display = commentsSection.style.display === 'block' ? 'none' : 'block';
        });
      });
      
      // Share button
      document.querySelectorAll('.share-poll').forEach(btn => {
        btn.addEventListener('click', function() {
          const pollTitle = this.closest('.poll-card').querySelector('.poll-title').textContent;
          alert(`Share "${pollTitle}" with others!`);
        });
      });
      
      // Comment submission
      document.querySelectorAll('.comment-submit').forEach(btn => {
        btn.addEventListener('click', function() {
          const input = this.previousElementSibling;
          const commentText = input.value.trim();
          
          if (commentText) {
            // In a real app, you would send this comment to the server
            const commentsList = this.closest('.comments-section').querySelector('.comments-list');
            const noCommentsMsg = commentsList.querySelector('.no-comments');
            
            if (noCommentsMsg) {
              noCommentsMsg.remove();
            }
            
            const newComment = document.createElement('div');
            newComment.className = 'comment-item';
            newComment.innerHTML = `
              <div class="comment-header">
                <span class="comment-author">You</span>
                <span class="comment-time">Just now</span>
              </div>
              <p class="comment-text">${commentText}</p>
              <div class="comment-actions">
                <div class="comment-vote">
                  <i class="fas fa-arrow-up"></i>
                  <span>0</span>
                </div>
                <div class="comment-vote">
                  <i class="fas fa-arrow-down"></i>
                </div>
              </div>
            `;
            
            commentsList.prepend(newComment);
            input.value = '';
          }
        });
      });
      
      // Comment voting
      document.querySelectorAll('.comment-vote i').forEach(icon => {
        icon.addEventListener('click', function() {
          const voteCount = this.nextElementSibling;
          if (voteCount) {
            const currentVotes = parseInt(voteCount.textContent);
            voteCount.textContent = this.classList.contains('fa-arrow-up') ? currentVotes + 1 : currentVotes - 1;
          }
        });
      });
    }
    
    // Tab switching
    document.querySelectorAll('.polls-tabs .tab-btn').forEach(tab => {
      tab.addEventListener('click', function() {
        // Remove active class from all tabs
        this.parentElement.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
        
        // Add active class to clicked tab
        this.classList.add('active');
        
        // Render polls for this tab
        renderPolls(this.getAttribute('data-tab'));
      });
    });
    
    // Category filter
    document.getElementById('category-filter').addEventListener('change', function() {
      // In a real app, you would filter polls by category
      console.log(`Filtering by category: ${this.value}`);
    });
    
    // Search functionality
    document.querySelector('.search-bar input').addEventListener('input', function() {
      // In a real app, you would search polls
      console.log(`Searching for: ${this.value}`);
    });
    
    // Initialize with active polls
    renderPolls('active');
    
    // Live chat toggle
    const chatToggle = document.createElement('div');
    chatToggle.className = 'fab';
    chatToggle.innerHTML = '<i class="fas fa-comments"></i>';
    chatToggle.title = 'Live Chat';
    document.body.appendChild(chatToggle);
    
    const chatWindow = document.createElement('div');
    chatWindow.className = 'realtime-chat';
    chatWindow.innerHTML = `
      <div class="chat-header">
        <div class="chat-title">Live Discussion</div>
        <button class="chat-close"><i class="fas fa-times"></i></button>
      </div>
      <div class="chat-messages">
        <div class="chat-message">
          <div class="message-author">Moderator</div>
          <div class="message-text">Welcome to the live discussion! Please keep conversations civil and on-topic.</div>
        </div>
      </div>
      <div class="chat-input">
        <form class="chat-form">
          <input type="text" class="chat-input-field" placeholder="Type your message...">
          <button type="submit" class="chat-submit">Send</button>
        </form>
      </div>
    `;
    document.body.appendChild(chatWindow);
    
    chatToggle.addEventListener('click', function() {
      chatWindow.style.display = chatWindow.style.display === 'block' ? 'none' : 'block';
    });
    
    chatWindow.querySelector('.chat-close').addEventListener('click', function() {
      chatWindow.style.display = 'none';
    });
    
    chatWindow.querySelector('.chat-form').addEventListener('submit', function(e) {
      e.preventDefault();
      const input = this.querySelector('.chat-input-field');
      const messageText = input.value.trim();
      
      if (messageText) {
        const messagesContainer = chatWindow.querySelector('.chat-messages');
        const newMessage = document.createElement('div');
        newMessage.className = 'chat-message';
        newMessage.innerHTML = `
          <div class="message-author">You</div>
          <div class="message-text">${messageText}</div>
        `;
        
        messagesContainer.appendChild(newMessage);
        input.value = '';
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
      }
    });
  });
  document.addEventListener('DOMContentLoaded', function() {
    // Get the back link element
    const backLink = document.getElementById('back-link');
    
    // Set the back link destination
    backLink.href = sessionStorage.getItem('previousPage') || 'functionality.html#voting';
    
    // Sample poll data - in a real app, this would come from a database
    const allPolls = {
        1: {
            id: 1,
            title: "National Anthem Modernization",
            category: "national",
            image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85",
            question: "Should we modernize our national anthem to reflect contemporary values while preserving its essence?",
            options: [
                { text: "Yes, with modifications", votes: 522, percentage: 42 },
                { text: "No, keep traditional", votes: 435, percentage: 35 },
                { text: "Complete rewrite", votes: 288, percentage: 23 }
            ],
            endTime: "2025-07-15",
            totalVotes: 1245
        },
        2: {
            id: 2,
            title: "Term Limits for Legislators",
            category: "governance",
            image: "https://images.unsplash.com/photo-1521791136064-7986c2920216",
            question: "Should we implement term limits for national legislators to encourage new leadership?",
            options: [
                { text: "Yes, 2 terms max", votes: 1268, percentage: 58 },
                { text: "No, voters decide", votes: 700, percentage: 32 },
                { text: "Other solution", votes: 219, percentage: 10 }
            ],
            endTime: "2025-07-18",
            totalVotes: 2187
        },
        // Add more polls as needed
    };

    // Get poll ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const pollId = urlParams.get('poll') || 1; // Default to poll 1 if none specified
    
    // Load the requested poll
    if (allPolls[pollId]) {
        renderPoll(allPolls[pollId]);
        document.getElementById('current-poll-title').textContent = allPolls[pollId].title;
    } else {
        // If poll not found, redirect to voting section
        window.location.href = 'functionality.html#voting';
    }

    // Rest of your existing voting.js code...
    function renderPoll(poll) {
        const votingCard = document.querySelector('.voting-card');
        votingCard.innerHTML = `
            <img src="${poll.image}" alt="${poll.title}" class="poll-image">
            <div class="poll-content">
                <div class="poll-header theme-${poll.category}">
                    <div class="poll-category">${poll.category.charAt(0).toUpperCase() + poll.category.slice(1)}</div>
                    <h1 class="poll-title">${poll.title}</h1>
                    <div class="poll-meta">
                        <span><i class="fas fa-clock"></i> Ends in ${getDaysRemaining(poll.endTime)} days</span>
                        <span><i class="fas fa-users"></i> ${poll.totalVotes.toLocaleString()} votes</span>
                    </div>
                </div>
                <p class="poll-description">${poll.question}</p>
                <div class="poll-options">
                    ${poll.options.map(option => `
                        <div class="poll-option" data-option="${option.text.replace(/\s+/g, '-').toLowerCase()}">
                            <div class="option-header">
                                <span class="option-label">${option.text}</span>
                                <span class="option-percentage">${option.percentage}%</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${option.percentage}%"></div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <button class="vote-button">Submit Vote</button>
            </div>
        `;
    }
    
    function getDaysRemaining(endDate) {
        const end = new Date(endDate);
        const now = new Date();
        return Math.ceil((end - now) / (1000 * 60 * 60 * 24));
    }
});