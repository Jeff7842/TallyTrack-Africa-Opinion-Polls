// AdminDashboard.jsx
import React, { useState, useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

const AdminDashboard = () => {
  // State for sidebar toggle
  const [sidebarActive, setSidebarActive] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [members, setMembers] = useState([]);
  const [users, setUsers] = useState([]);
  const [payments, setPayments] = useState([]);
  const [pollOptionsCount, setPollOptionsCount] = useState(3);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showCreatePollModal, setShowCreatePollModal] = useState(false);
  
  // Refs for charts
  const userGrowthChartRef = useRef(null);
  const pollParticipationChartRef = useRef(null);
  const userAnalyticsChartRef = useRef(null);
  const pollPerformanceChartRef = useRef(null);
  const votingPatternsChartRef = useRef(null);
  const securityMetricsChartRef = useRef(null);

  // Initialize charts
  useEffect(() => {
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.color = '#4b5563';
    Chart.defaults.borderColor = '#e5e7eb';

    initializeCharts();
    loadMembers();
    loadUsers();
    loadPayments();
    initializeRecentActivity();
    initializeSecurityDashboard();

    return () => {
      // Clean up charts when component unmounts
      Object.values(chartInstances.current).forEach(chart => chart.destroy());
    };
  }, []);

  const chartInstances = useRef({});

  const initializeCharts = () => {
    // User Growth Chart
    if (userGrowthChartRef.current) {
      chartInstances.current.userGrowth = new Chart(userGrowthChartRef.current, {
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
    if (pollParticipationChartRef.current) {
      chartInstances.current.pollParticipation = new Chart(pollParticipationChartRef.current, {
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
    if (userAnalyticsChartRef.current) {
      chartInstances.current.userAnalytics = new Chart(userAnalyticsChartRef.current, {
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
    if (pollPerformanceChartRef.current) {
      chartInstances.current.pollPerformance = new Chart(pollPerformanceChartRef.current, {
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

    // Voting Patterns Chart
    if (votingPatternsChartRef.current) {
      chartInstances.current.votingPatterns = new Chart(votingPatternsChartRef.current, {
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
    if (securityMetricsChartRef.current) {
      chartInstances.current.securityMetrics = new Chart(securityMetricsChartRef.current, {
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
  };

  const loadMembers = () => {
    // Sample data
    const sampleMembers = [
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
      // More members...
    ];
    setMembers(sampleMembers);
  };

  const loadUsers = () => {
    // Sample data
    const sampleUsers = [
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
      // More users...
    ];
    setUsers(sampleUsers);
  };

  const loadPayments = () => {
    // Sample data
    const samplePayments = [
      {
        id: 'PAY-2024-001',
        memberId: 1,
        amount: 5000,
        currency: 'KES',
        period: 'Jan 2024',
        date: '2024-01-15',
        method: 'mpesa',
        status: 'completed',
        reference: 'REF-001'
      },
      // More payments...
    ];
    setPayments(samplePayments);
  };

  const initializeRecentActivity = () => {
    // Implementation would populate recent activity
  };

  const initializeSecurityDashboard = () => {
    // Implementation would populate security indicators
  };

  const handleNavigation = (sectionId) => {
    setActiveSection(sectionId);
  };

  const toggleSidebar = () => {
    setSidebarActive(!sidebarActive);
  };

  const handleLogout = () => {
    // Logout logic
    window.location.href = 'admin-login.html';
  };

  const handleMemberSearch = (e) => {
    const searchTerm = e.target.value.toLowerCase();
    // Filter members based on search term
  };

  const handleAddMember = (e) => {
    e.preventDefault();
    // Add member logic
  };

  const handleAddUser = (e) => {
    e.preventDefault();
    // Add user logic
  };

  const handleCreatePoll = (e) => {
    e.preventDefault();
    // Create poll logic
  };

  const addPollOption = () => {
    setPollOptionsCount(pollOptionsCount + 1);
  };

  const renderMemberCard = (member) => {
    const formattedPosition = member.position.toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

    return (
      <div className="member-card" key={member.id}>
        <div className="member-header">
          <img src={member.flag} alt="Country Flag" className="member-flag" />
          <div className="member-profile">
            <img src={member.photo} alt="Member Photo" className="member-avatar" />
            <div className="member-info">
              <h3 className="member-name">{member.name}</h3>
              <p className="member-position">{formattedPosition}</p>
              {member.area && <p className="member-area">{member.area}</p>}
            </div>
          </div>
        </div>
        <div className="member-details">
          <div className="detail-item">
            <span className="detail-label">County</span>
            <span className="detail-value">{member.county}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Gender</span>
            <span className="detail-value">{member.gender}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Age</span>
            <span className="detail-value">{member.age}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Party</span>
            <span className="detail-value">{member.party}</span>
          </div>
        </div>
        <div className="member-stats">
          <div className="stat-item">
            <div className="stat-value">{member.votes.toLocaleString()}</div>
            <div className="stat-label">Total Votes</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{member.approvalRating}%</div>
            <div className="stat-label">Approval Rating</div>
          </div>
        </div>
        <div className="member-actions">
          <button className="btn-edit">
            <i className="fas fa-edit"></i> Edit
          </button>
          <button className="btn-freeze">
            <i className="fas fa-snowflake"></i> Freeze
          </button>
          <button className="btn-delete">
            <i className="fas fa-trash"></i> Delete
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <div className={`admin-sidebar ${sidebarActive ? 'active' : ''}`}>
        <div className="sidebar-header">
          <h2>TallyTrack Admin</h2>
        </div>
        <nav className="sidebar-nav">
          <ul>
            <li className={`nav-item ${activeSection === 'dashboard' ? 'active' : ''}`}>
              <a href="#dashboard" onClick={() => handleNavigation('dashboard')}>
                <i className="fas fa-tachometer-alt"></i> Dashboard
              </a>
            </li>
            <li className={`nav-item ${activeSection === 'members' ? 'active' : ''}`}>
              <a href="#members" onClick={() => handleNavigation('members')}>
                <i className="fas fa-users"></i> Members
              </a>
            </li>
            <li className={`nav-item ${activeSection === 'users' ? 'active' : ''}`}>
              <a href="#users" onClick={() => handleNavigation('users')}>
                <i className="fas fa-user-cog"></i> User Management
              </a>
            </li>
            <li className={`nav-item ${activeSection === 'polls' ? 'active' : ''}`}>
              <a href="#polls" onClick={() => handleNavigation('polls')}>
                <i className="fas fa-poll"></i> Polls
              </a>
            </li>
            <li className={`nav-item ${activeSection === 'payments' ? 'active' : ''}`}>
              <a href="#payments" onClick={() => handleNavigation('payments')}>
                <i className="fas fa-money-bill-wave"></i> Payments
              </a>
            </li>
            <li className={`nav-item ${activeSection === 'reports' ? 'active' : ''}`}>
              <a href="#reports" onClick={() => handleNavigation('reports')}>
                <i className="fas fa-chart-bar"></i> Reports
              </a>
            </li>
            <li className={`nav-item ${activeSection === 'security' ? 'active' : ''}`}>
              <a href="#security" onClick={() => handleNavigation('security')}>
                <i className="fas fa-shield-alt"></i> Security
              </a>
            </li>
            <li className={`nav-item ${activeSection === 'settings' ? 'active' : ''}`}>
              <a href="#settings" onClick={() => handleNavigation('settings')}>
                <i className="fas fa-cog"></i> Settings
              </a>
            </li>
          </ul>
        </nav>
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="admin-main">
        {/* Header */}
        <header className="admin-header">
          <div className="header-left">
            <button className="menu-toggle" onClick={toggleSidebar}>
              <i className="fas fa-bars"></i>
            </button>
            <h1>{activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}</h1>
          </div>
          <div className="header-right">
            <div className="search-bar">
              <input type="text" placeholder="Search..." />
              <i className="fas fa-search"></i>
            </div>
            <div className="user-profile">
              <img src="img/admin-avatar.jpg" alt="Admin" />
              <span>Admin User</span>
            </div>
          </div>
        </header>

        {/* Dashboard Section */}
        {activeSection === 'dashboard' && (
          <div className="admin-section active" id="dashboard">
            <div className="dashboard-grid">
              {/* Stats Cards */}
              <div className="stats-card">
                <div className="card-icon bg-blue">
                  <i className="fas fa-users"></i>
                </div>
                <div className="card-content">
                  <h3>Total Members</h3>
                  <p>1,245</p>
                </div>
              </div>
              
              {/* More stats cards... */}

              {/* Charts */}
              <div className="chart-card">
                <h3>User Growth</h3>
                <canvas ref={userGrowthChartRef} id="userGrowthChart"></canvas>
              </div>

              <div className="chart-card">
                <h3>Poll Participation</h3>
                <canvas ref={pollParticipationChartRef} id="pollParticipationChart"></canvas>
              </div>

              <div className="chart-card">
                <h3>User Analytics</h3>
                <canvas ref={userAnalyticsChartRef} id="userAnalyticsChart"></canvas>
              </div>

              <div className="chart-card">
                <h3>Poll Performance</h3>
                <canvas ref={pollPerformanceChartRef} id="pollPerformanceChart"></canvas>
              </div>

              {/* Recent Activity */}
              <div className="activity-card">
                <h3>Recent Activity</h3>
                <div className="activity-list">
                  {/* Activity items would be rendered here */}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Members Section */}
        {activeSection === 'members' && (
          <div className="admin-section active" id="members">
            <div className="section-header">
              <h2>Members Management</h2>
              <div className="section-actions">
                <button className="btn-primary" onClick={() => {/* Open add member modal */}}>
                  <i className="fas fa-plus"></i> Add Member
                </button>
                <button className="btn-outline">
                  <i className="fas fa-download"></i> Export
                </button>
              </div>
            </div>

            <div className="members-filters">
              <div className="search-filter">
                <input type="text" placeholder="Search members..." onChange={handleMemberSearch} />
                <i className="fas fa-search"></i>
              </div>
              <div className="filter-group">
                <select id="position-filter">
                  <option value="all">All Positions</option>
                  <option value="member of parliament">MP</option>
                  <option value="women representative">Women Rep</option>
                  {/* More options */}
                </select>
                <select id="gender-filter">
                  <option value="all">All Genders</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
                <select id="county-filter">
                  <option value="all">All Counties</option>
                  {/* County options */}
                </select>
                <select id="country-filter">
                  <option value="all">All Countries</option>
                  <option value="kenya">Kenya</option>
                </select>
              </div>
            </div>

            <div className="members-grid">
              {members.map(member => renderMemberCard(member))}
            </div>
          </div>
        )}

        {/* User Management Section */}
        {activeSection === 'users' && (
          <div className="admin-section active" id="users">
            <div className="section-header">
              <h2>User Management</h2>
              <div className="section-actions">
                <button className="btn-primary" onClick={() => setShowAddUserModal(true)}>
                  <i className="fas fa-plus"></i> Add User
                </button>
              </div>
            </div>

            <div className="user-filters">
              <div className="search-filter">
                <input type="text" placeholder="Search users..." />
                <i className="fas fa-search"></i>
              </div>
              <div className="filter-group">
                <select id="role-filter">
                  <option value="all">All Roles</option>
                  <option value="super-admin">Super Admin</option>
                  <option value="data-analyst">Data Analyst</option>
                  <option value="other">Other</option>
                </select>
                <select id="status-filter">
                  <option value="all">All Statuses</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
            </div>

            <div className="user-stats">
              <div className="stat-card">
                <h4>Total Users</h4>
                <p>24</p>
              </div>
              <div className="stat-card">
                <h4>Active</h4>
                <p>18</p>
              </div>
              <div className="stat-card">
                <h4>Inactive</h4>
                <p>3</p>
              </div>
              <div className="stat-card">
                <h4>Scheduled</h4>
                <p>2</p>
              </div>
              <div className="stat-card">
                <h4>Closed</h4>
                <p>1</p>
              </div>
            </div>

            <table className="user-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Photo</th>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>National ID</th>
                  <th>2FA Code</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Salary</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, index) => (
                  <tr key={user.id}>
                    <td>{index + 1}</td>
                    <td><img src={user.photo} alt={user.firstName} className="user-avatar" /></td>
                    <td>{user.firstName}</td>
                    <td>{user.lastName}</td>
                    <td>{user.username}</td>
                    <td>{user.email}</td>
                    <td>{user.phone}</td>
                    <td>{user.nationalId}</td>
                    <td>{user.twoFactorCode}</td>
                    <td>
                      <span className={`user-role ${user.role === 'super-admin' ? 'super-admin' : 
                        user.role === 'data-analyst' ? 'data-analyst' : 'other'}`}>
                        {user.role === 'other' && user.customRoleName ? user.customRoleName : user.role.replace('-', ' ')}
                      </span>
                    </td>
                    <td>
                      <span className={`user-status ${user.status}`}>
                        {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                      </span>
                    </td>
                    <td>KSHs{user.salary.toLocaleString()}</td>
                    <td>
                      <div className="user-actions">
                        <button className="btn-action btn-view" title="View">
                          <i className="fas fa-eye"></i>
                        </button>
                        <button className="btn-action btn-edit" title="Edit">
                          <i className="fas fa-edit"></i>
                        </button>
                        <button className="btn-action btn-delete" title="Delete">
                          <i className="fas fa-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Polls Section */}
        {activeSection === 'polls' && (
          <div className="admin-section active" id="polls">
            <div className="section-header">
              <h2>Poll Management</h2>
              <div className="section-actions">
                <button className="btn-primary" onClick={() => setShowCreatePollModal(true)}>
                  <i className="fas fa-plus"></i> Create Poll
                </button>
              </div>
            </div>

            {/* Poll content would go here */}
          </div>
        )}

        {/* Other sections (Payments, Reports, Security, Settings) would follow the same pattern */}

        {/* Add User Modal */}
        {showAddUserModal && (
          <div className="modal-overlay">
            <div className="modal">
              <div className="modal-header">
                <h3>Add New User</h3>
                <button className="modal-close" onClick={() => setShowAddUserModal(false)}>
                  <i className="fas fa-times"></i>
                </button>
              </div>
              <div className="modal-body">
                <form id="add-user-form" onSubmit={handleAddUser}>
                  <div className="form-group">
                    <label htmlFor="user-first-name">First Name</label>
                    <input type="text" id="user-first-name" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="user-last-name">Last Name</label>
                    <input type="text" id="user-last-name" required />
                  </div>
                  {/* More form fields... */}
                  <div className="form-actions">
                    <button type="button" className="btn-outline" onClick={() => setShowAddUserModal(false)}>
                      Cancel
                    </button>
                    <button type="submit" className="btn-primary">
                      Save User
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Create Poll Modal */}
        {showCreatePollModal && (
          <div className="modal-overlay">
            <div className="modal large">
              <div className="modal-header">
                <h3>Create New Poll</h3>
                <button className="modal-close" onClick={() => setShowCreatePollModal(false)}>
                  <i className="fas fa-times"></i>
                </button>
              </div>
              <div className="modal-body">
                <form id="create-poll-form" onSubmit={handleCreatePoll}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="poll-title">Poll Title</label>
                      <input type="text" id="poll-title" required />
                    </div>
                    <div className="form-group">
                      <label>Poll Category</label>
                      <div className="radio-group">
                        <label>
                          <input type="radio" name="poll-category" value="national-identity" defaultChecked />
                          National Identity
                        </label>
                        <label>
                          <input type="radio" name="poll-category" value="governance" />
                          Governance
                        </label>
                        {/* More categories */}
                      </div>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Poll Thumbnail</label>
                    <div className="thumbnail-upload">
                      <div className="thumbnail-placeholder">
                        <i className="fas fa-camera"></i>
                        <span>Upload Thumbnail</span>
                      </div>
                      <img id="poll-thumbnail-preview" style={{display: 'none'}} />
                      <input type="file" id="poll-thumbnail-upload" accept="image/*" />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="poll-duration">Duration</label>
                      <select id="poll-duration" onChange={(e) => {/* Handle duration selection */}}>
                        <option value="1-day">1 Day</option>
                        <option value="3-days">3 Days</option>
                        <option value="1-week">1 Week</option>
                        <option value="custom">Custom</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="poll-visibility">Visibility</label>
                      <select id="poll-visibility" onChange={(e) => {/* Handle visibility selection */}}>
                        <option value="public">Public</option>
                        <option value="private">Private</option>
                      </select>
                    </div>
                  </div>

                  <div className="poll-options-section">
                    <h4>Poll Options</h4>
                    <div id="poll-options-container">
                      {/* Options would be rendered here */}
                    </div>
                    <button type="button" className="btn-outline" onClick={addPollOption}>
                      <i className="fas fa-plus"></i> Add Option
                    </button>
                  </div>

                  <div className="form-actions">
                    <button type="button" className="btn-outline" onClick={() => setShowCreatePollModal(false)}>
                      Cancel
                    </button>
                    <button type="submit" className="btn-primary">
                      Create Poll
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;