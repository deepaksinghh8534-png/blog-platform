let currentUser = localStorage.getItem('currentUser') || null;
let posts = JSON.parse(localStorage.getItem('posts')) || [];

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    updateUI();
    renderPosts();
});

// Auth Functions
function toggleAuth() {
    const modal = document.getElementById('auth-modal');
    modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
}

function login() {
    const username = document.getElementById('username').value;
    if (username.trim()) {
        currentUser = username;
        localStorage.setItem('currentUser', username);
        toggleAuth();
        updateUI();
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUI();
}

function updateUI() {
    const createSection = document.getElementById('create-post-section');
    const loginMsg = document.getElementById('login-msg');
    const userDisplay = document.getElementById('user-display');
    const loginBtn = document.getElementById('login-btn');
    const logoutBtn = document.getElementById('logout-btn');

    if (currentUser) {
        createSection.style.display = 'block';
        loginMsg.style.display = 'none';
        userDisplay.innerText = `Hi, ${currentUser}! `;
        loginBtn.style.display = 'none';
        logoutBtn.style.display = 'inline-block';
    } else {
        createSection.style.display = 'none';
        loginMsg.style.display = 'block';
        userDisplay.innerText = '';
        loginBtn.style.display = 'inline-block';
        logoutBtn.style.display = 'none';
    }
}

// Blog CRUD
function addPost() {
    const title = document.getElementById('post-title').value;
    const content = document.getElementById('post-content').value;

    if (title && content) {
        const newPost = {
            id: Date.now(),
            author: currentUser,
            title: title,
            content: content,
            comments: []
        };
        posts.unshift(newPost);
        saveAndRender();
        document.getElementById('post-title').value = '';
        document.getElementById('post-content').value = '';
    }
}

function deletePost(id) {
    posts = posts.filter(post => post.id !== id);
    saveAndRender();
}

function addComment(postId) {
    const commentInput = document.getElementById(`comment-input-${postId}`);
    const text = commentInput.value;

    if (text && currentUser) {
        const post = posts.find(p => p.id === postId);
        post.comments.push({
            user: currentUser,
            text: text
        });
        saveAndRender();
    } else if (!currentUser) {
        alert("Please login to comment");
    }
}

function saveAndRender() {
    localStorage.setItem('posts', JSON.stringify(posts));
    renderPosts();
}

function renderPosts() {
    const container = document.getElementById('posts-container');
    container.innerHTML = posts.map(post => `
        <div class="post-card">
            <h3>${post.title}</h3>
            <small>By: ${post.author}</small>
            <p>${post.content}</p>
            ${post.author === currentUser ? `<button onclick="deletePost(${post.id})" style="background:red; padding:5px 10px; margin-top:5px;">Delete</button>` : ''}
            
            <div class="comment-section">
                <h4>Comments</h4>
                <div id="comments-${post.id}">
                    ${post.comments.map(c => `
                        <div class="comment"><strong>${c.user}:</strong> ${c.text}</div>
                    `).join('')}
                </div>
                <input type="text" id="comment-input-${post.id}" placeholder="Write a comment...">
                <button onclick="addComment(${post.id})">Post Comment</button>
            </div>
        </div>
    `).join('');
}