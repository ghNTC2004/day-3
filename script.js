document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const nameSelect = document.getElementById('name-select');
    const ideaInput = document.getElementById('idea-input');
    const addIdeaBtn = document.getElementById('add-idea-btn');
    const resetBtn = document.getElementById('reset-btn');
    const ideaList = document.getElementById('idea-list');
    const ideaCountDisplay = document.getElementById('idea-count');

    let totalIdeas = 0;

    // Avatar Color Palette
    const avatarColors = [
        '#6366f1', '#ec4899', '#8b5cf6', '#10b981', 
        '#f59e0b', '#3b82f6', '#ef4444', '#14b8a6'
    ];

    /**
     * Generates a deterministic color based on the user's name
     */
    const getAvatarColor = (name) => {
        let hash = 0;
        for (let i = 0; i < name.length; i++) {
            hash = name.charCodeAt(i) + ((hash << 5) - hash);
        }
        return avatarColors[Math.abs(hash) % avatarColors.length];
    };

    /**
     * Updates the total ideas counter badge
     */
    const updateCounterDisplay = () => {
        ideaCountDisplay.textContent = `${totalIdeas} idea${totalIdeas !== 1 ? 's' : ''} total`;
    };

    /**
     * Resets only the text input field
     */
    const handleReset = () => {
        ideaInput.value = '';
        ideaInput.focus();
    };

    /**
     * Adds a new idea card to the feed
     */
    const handleAddIdea = () => {
        const userName = nameSelect.value;
        const ideaText = ideaInput.value.trim();

        // Simple validation
        if (!userName) {
            alert('Please select your name from the dropdown.');
            nameSelect.focus();
            return;
        }

        if (!ideaText) {
            alert('Please enter your idea before submitting.');
            ideaInput.focus();
            return;
        }

        // Remove the empty state message if it exists
        const emptyState = ideaList.querySelector('.empty-state');
        if (emptyState) {
            emptyState.remove();
        }

        // Create the idea card element
        const li = document.createElement('li');
        li.className = 'idea-item';
        
        const color = getAvatarColor(userName);
        const currentTime = new Date().toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit' 
        });

        li.innerHTML = `
            <div class="user-avatar" style="background-color: ${color}">
                ${userName.charAt(0)}
            </div>
            <div class="idea-body">
                <div class="idea-header">
                    <span class="author-name">${userName}</span>
                    <span class="post-time">${currentTime}</span>
                </div>
                <div class="idea-text">${escapeHtml(ideaText)}</div>
            </div>
        `;

        // Insert at the top of the feed
        ideaList.prepend(li);
        
        // Update application state
        totalIdeas++;
        updateCounterDisplay();
        
        // Clear input for next idea
        handleReset();
    };

    /**
     * Simple XSS prevention
     */
    const escapeHtml = (text) => {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    };

    // Event Listeners
    addIdeaBtn.addEventListener('click', handleAddIdea);
    resetBtn.addEventListener('click', handleReset);
    
    // Support Enter key for submission
    ideaInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleAddIdea();
        }
    });
});
