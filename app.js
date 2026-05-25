// Initialize Lucide Icons
lucide.createIcons();

// --- DATA MOCKS ---

const stories = [
    { id: 1, user: 'ananya_p', img: 'https://images.unsplash.com/photo-1617056262446-24ab339d3326?w=150&h=150&fit=crop', viewed: false },
    { id: 2, user: 'rohit_sh', img: 'https://images.unsplash.com/photo-1596414438069-4e0ab88e9bb8?w=150&h=150&fit=crop', viewed: false },
    { id: 3, user: 'priya_m', img: 'https://images.unsplash.com/photo-1601614945398-0cbf0d8a6fc5?w=150&h=150&fit=crop', viewed: true },
    { id: 4, user: 'karan_d', img: 'https://images.unsplash.com/photo-1533450718592-29d45635f0a9?w=150&h=150&fit=crop', viewed: false },
    { id: 5, user: 'neha_k', img: 'https://images.unsplash.com/photo-1589156229687-496a31ad1d1f?w=150&h=150&fit=crop', viewed: true },
    { id: 6, user: 'vikram_s', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop', viewed: true }
];

const posts = [
    {
        id: 1,
        user: 'ananya_p',
        userImg: 'https://images.unsplash.com/photo-1617056262446-24ab339d3326?w=150&h=150&fit=crop',
        time: '2h',
        img: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80',
        likes: '12.4K',
        caption: 'Sunset at the Taj Mahal. Breathtaking as always. ✨🇮🇳',
        comments: 245,
        isAd: false
    },
    {
        id: 'ad1',
        user: 'Myntra',
        userImg: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=150&h=150&fit=crop',
        time: 'Sponsored',
        img: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80',
        likes: '45.1K',
        caption: 'The Great Indian Festival is here! Get up to 80% off on top ethnic wear brands. Shop now!',
        comments: 102,
        isAd: true,
        adCta: 'Shop Now'
    },
    {
        id: 2,
        user: 'foodie_mumbai',
        userImg: 'https://images.unsplash.com/photo-1596414438069-4e0ab88e9bb8?w=150&h=150&fit=crop',
        time: '5h',
        img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80',
        likes: '8,942',
        caption: 'Nothing beats authentic Vada Pav on a rainy day! 🌧️🍔',
        comments: 89,
        isAd: false
    }
];

const chats = [
    { id: 1, name: 'Ananya Patel', msg: 'Loved your recent post!', time: '10m', unread: 2, img: 'https://images.unsplash.com/photo-1617056262446-24ab339d3326?w=150&h=150&fit=crop', online: true },
    { id: 2, name: 'Rahul Dev', msg: 'Are we still meeting for chai?', time: '1h', unread: 0, img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop', online: false },
    { id: 3, name: 'Priya Sharma', msg: 'Sent an attachment.', time: '3h', unread: 1, img: 'https://images.unsplash.com/photo-1601614945398-0cbf0d8a6fc5?w=150&h=150&fit=crop', online: true }
];

const adsCampaigns = [
    { id: 1, name: 'Diwali Mega Sale 2026', status: 'Active', impressions: '845K', clicks: '32K', spend: '₹8,400', img: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=150&h=150&fit=crop' },
    { id: 2, name: 'Winter Collection Launch', status: 'Active', impressions: '355K', clicks: '13.8K', spend: '₹4,050', img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=150&h=150&fit=crop' }
];

// --- RENDER FUNCTIONS ---

function renderStories() {
    const container = document.getElementById('story-tray');
    container.innerHTML = `
        <div class="story">
            <div class="story-ring">
                <img src="https://i.pravatar.cc/150?img=11" alt="Your Story" class="story-img">
            </div>
            <span class="story-username">Your Story</span>
        </div>
    ` + stories.map(s => `
        <div class="story">
            <div class="story-ring ${s.viewed ? 'viewed' : ''}">
                <img src="${s.img}" alt="${s.user}" class="story-img">
            </div>
            <span class="story-username">${s.user}</span>
        </div>
    `).join('');
}

function renderPosts() {
    const container = document.getElementById('post-feed');
    container.innerHTML = posts.map(p => `
        <article class="post">
            <div class="post-header">
                <div class="post-user">
                    <img src="${p.userImg}" alt="${p.user}">
                    <div>
                        <span class="post-username">${p.user}</span>
                        ${p.isAd ? '<span class="sponsored-tag">Sponsored</span>' : ''}
                    </div>
                </div>
                <i data-lucide="more-horizontal" class="post-more"></i>
            </div>
            
            <div class="post-image-container">
                <img src="${p.img}" class="post-image" alt="Post content" loading="lazy">
                ${p.isAd ? `
                <div class="ad-overlay">
                    <button class="btn-cta">${p.adCta}</button>
                </div>
                ` : ''}
            </div>

            <div class="post-actions">
                <div class="action-group">
                    <i data-lucide="heart" class="action-icon"></i>
                    <i data-lucide="message-circle" class="action-icon"></i>
                    <i data-lucide="send" class="action-icon"></i>
                </div>
                <i data-lucide="bookmark" class="action-icon"></i>
            </div>

            <div class="post-likes">${p.likes} likes</div>
            
            <div class="post-caption">
                <span class="username">${p.user}</span>${p.caption}
            </div>
            
            <div class="post-comments-count">View all ${p.comments} comments</div>
            
            <div class="post-add-comment">
                <input type="text" placeholder="Add a comment...">
            </div>
        </article>
    `).join('');
    
    lucide.createIcons();
}

function renderChats() {
    const container = document.getElementById('chat-list');
    container.innerHTML = chats.map(c => `
        <div class="chat-item">
            <div class="chat-avatar">
                <img src="${c.img}" alt="${c.name}">
                ${c.online ? '<div class="online-dot"></div>' : ''}
            </div>
            <div class="chat-info">
                <div class="chat-name">${c.name}</div>
                <div class="chat-preview">
                    <span>${c.msg}</span> • <span>${c.time}</span>
                </div>
            </div>
            ${c.unread > 0 ? `<div class="unread-badge">${c.unread}</div>` : ''}
        </div>
    `).join('');
}

function renderAdsDashboard() {
    const container = document.getElementById('active-campaigns');
    container.innerHTML = adsCampaigns.map(c => `
        <div class="ad-campaign">
            <div class="ad-details">
                <img src="${c.img}" class="ad-thumb" alt="Campaign">
                <div class="ad-info">
                    <h4>${c.name}</h4>
                    <span class="ad-status active">${c.status}</span>
                </div>
            </div>
            <div class="ad-metrics">
                <div class="metric"><strong>${c.impressions}</strong> <span>Impr.</span></div>
                <div class="metric"><strong>${c.spend}</strong> <span>Spent</span></div>
            </div>
        </div>
    `).join('');
}

function renderProfileGrid() {
    const container = document.getElementById('profile-grid');
    // Generate some dummy grid images
    const gridHtml = Array.from({length: 9}).map((_, i) => `
        <div class="grid-item">
            <img src="https://images.unsplash.com/photo-${1500000000000 + i * 1000}?w=300&h=300&fit=crop" loading="lazy">
            <div class="grid-overlay">
                <div class="grid-stat"><i data-lucide="heart"></i> 1.2K</div>
                <div class="grid-stat"><i data-lucide="message-circle"></i> 45</div>
            </div>
        </div>
    `).join('');
    container.innerHTML = gridHtml;
    lucide.createIcons();
}

function renderSuggestions() {
    const container = document.getElementById('suggestion-list');
    container.innerHTML = `
        <div class="suggestion-item">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop">
            <div class="suggestion-info">
                <h4>zara_fashion</h4>
                <span>Followed by ananya_p + 3 more</span>
            </div>
            <button class="btn-text">Follow</button>
        </div>
        <div class="suggestion-item">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop">
            <div class="suggestion-info">
                <h4>tech_guru_in</h4>
                <span>New to Indiagram</span>
            </div>
            <button class="btn-text">Follow</button>
        </div>
    `;
}

// --- NAVIGATION LOGIC ---

function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.view');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active class to clicked item
            item.classList.add('active');

            // Hide all views
            views.forEach(view => {
                view.classList.remove('active');
                view.classList.add('hidden'); // Ensure hidden class is added for logic if needed
                setTimeout(() => view.style.display = 'none', 50);
            });

            // Show target view
            const targetId = item.getAttribute('data-view');
            const targetView = document.getElementById(targetId);
            if (targetView) {
                targetView.style.display = 'block';
                setTimeout(() => {
                    targetView.classList.remove('hidden');
                    targetView.classList.add('active');
                }, 50);
            }
        });
    });
}

// --- INITIALIZE ---

document.addEventListener('DOMContentLoaded', () => {
    renderStories();
    renderPosts();
    renderChats();
    renderAdsDashboard();
    renderProfileGrid();
    renderSuggestions();
    setupNavigation();
});
