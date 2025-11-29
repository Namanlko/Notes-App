class NotesApp {
    constructor() {
        this.API_BASE = '/api/notes';
        this.currentEditingId = null;
        this.initializeEventListeners();
        this.loadNotes();
    }

    initializeEventListeners() {
        const noteForm = document.getElementById('noteForm');
        const cancelBtn = document.getElementById('cancelBtn');

        noteForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
        cancelBtn.addEventListener('click', () => this.cancelEdit());

        // Add input limitations
        document.getElementById('noteTitle').addEventListener('input', this.updateTitleCounter);
        document.getElementById('noteContent').addEventListener('input', this.updateContentCounter);
    }

    updateTitleCounter = (e) => {
        const maxLength = 100;
        const currentLength = e.target.value.length;
        // Optional: Add character counter display
    }

    updateContentCounter = (e) => {
        const maxLength = 1000;
        const currentLength = e.target.value.length;
        // Optional: Add character counter display
    }

    async handleFormSubmit(e) {
        e.preventDefault();
        
        const title = document.getElementById('noteTitle').value.trim();
        const content = document.getElementById('noteContent').value.trim();

        if (!title || !content) {
            this.showNotification('Please fill in both title and content', 'error');
            return;
        }

        if (title.length > 100) {
            this.showNotification('Title must be less than 100 characters', 'error');
            return;
        }

        if (content.length > 1000) {
            this.showNotification('Content must be less than 1000 characters', 'error');
            return;
        }

        const submitBtn = document.getElementById('submitBtn');
        const originalText = submitBtn.innerHTML;
        
        try {
            submitBtn.innerHTML = '<span>Loading...</span>';
            submitBtn.disabled = true;

            if (this.currentEditingId) {
                await this.updateNote(this.currentEditingId, { title, content });
                this.showNotification('Note updated successfully', 'success');
            } else {
                await this.createNote({ title, content });
                this.showNotification('Note created successfully', 'success');
            }
            
            this.resetForm();
            this.loadNotes();
        } catch (error) {
            console.error('Error saving note:', error);
            this.showNotification('Error saving note. Please try again.', 'error');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }

    async createNote(noteData) {
        const response = await fetch(this.API_BASE, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(noteData)
        });

        if (!response.ok) {
            throw new Error('Failed to create note');
        }

        return await response.json();
    }

    async getNotes() {
        const response = await fetch(this.API_BASE);
        if (!response.ok) {
            throw new Error('Failed to fetch notes');
        }
        return await response.json();
    }

    async updateNote(id, noteData) {
        const response = await fetch(`${this.API_BASE}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(noteData)
        });

        if (!response.ok) {
            throw new Error('Failed to update note');
        }

        return await response.json();
    }

    async deleteNote(id) {
        const response = await fetch(`${this.API_BASE}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Failed to delete note');
        }
    }

    async loadNotes() {
        try {
            const notes = await this.getNotes();
            this.displayNotes(notes);
            this.updateNotesCount(notes.length);
        } catch (error) {
            console.error('Error loading notes:', error);
            this.showNotification('Error loading notes. Please check if the server is running.', 'error');
        }
    }

    displayNotes(notes) {
        const notesList = document.getElementById('notesList');
        const emptyState = document.getElementById('emptyState');

        if (notes.length === 0) {
            notesList.classList.add('hidden');
            emptyState.classList.remove('hidden');
            return;
        }

        notesList.classList.remove('hidden');
        emptyState.classList.add('hidden');

        notesList.innerHTML = notes.map(note => `
            <div class="note-card fade-in" data-note-id="${note.id}">
                <div class="note-header">
                    <h3 class="note-title">${this.escapeHtml(note.title)}</h3>
                    <div class="note-actions">
                        <button class="action-btn edit-btn" onclick="app.editNote(${note.id})" title="Edit note">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                            </svg>
                        </button>
                        <button class="action-btn delete-btn" onclick="app.deleteNoteHandler(${note.id})" title="Delete note">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M3 6h18"></path>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
                                <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                        </button>
                    </div>
                </div>
                <div class="note-content">${this.escapeHtml(note.content)}</div>
                <div class="note-footer">
                    <span class="note-date">${this.formatDate(note.updatedAt)}</span>
                </div>
            </div>
        `).join('');
    }

    updateNotesCount(count) {
        const countElement = document.getElementById('notesCount');
        countElement.textContent = `${count} ${count === 1 ? 'note' : 'notes'}`;
    }

    async editNote(id) {
        try {
            const response = await fetch(`${this.API_BASE}/${id}`);
            if (!response.ok) {
                throw new Error('Failed to fetch note');
            }
            
            const note = await response.json();
            
            document.getElementById('noteTitle').value = note.title;
            document.getElementById('noteContent').value = note.content;
            document.getElementById('form-title').textContent = 'Edit Note';
            document.getElementById('submitBtn').innerHTML = '<span>Update Note</span>';
            document.getElementById('cancelBtn').style.display = 'flex';
            
            this.currentEditingId = id;
            
            // Scroll to form
            document.querySelector('.note-form-section').scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
            
            // Focus on title
            document.getElementById('noteTitle').focus();
        } catch (error) {
            console.error('Error loading note for edit:', error);
            this.showNotification('Error loading note for editing.', 'error');
        }
    }

    async deleteNoteHandler(id) {
        if (!confirm('Are you sure you want to delete this note? This action cannot be undone.')) {
            return;
        }

        try {
            await this.deleteNote(id);
            this.showNotification('Note deleted successfully', 'success');
            this.loadNotes();
        } catch (error) {
            console.error('Error deleting note:', error);
            this.showNotification('Error deleting note. Please try again.', 'error');
        }
    }

    cancelEdit() {
        this.resetForm();
        this.showNotification('Edit cancelled', 'info');
    }

    resetForm() {
        document.getElementById('noteForm').reset();
        document.getElementById('form-title').textContent = 'Create New Note';
        document.getElementById('submitBtn').innerHTML = '<span>Create Note</span>';
        document.getElementById('cancelBtn').style.display = 'none';
        this.currentEditingId = null;
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
            return 'Today';
        } else if (diffDays === 2) {
            return 'Yesterday';
        } else if (diffDays <= 7) {
            return `${diffDays - 1} days ago`;
        } else {
            return date.toLocaleDateString();
        }
    }

    showNotification(message, type = 'info') {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
        `;

        // Add basic notification styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#ef4444' : type === 'success' ? '#10b981' : '#3b82f6'};
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            z-index: 1000;
            font-size: 0.875rem;
            font-weight: 500;
            animation: slideIn 0.3s ease-out;
        `;

        document.body.appendChild(notification);

        // Auto remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOut 0.3s ease-in';
                setTimeout(() => notification.remove(), 300);
            }
        }, 3000);
    }

    escapeHtml(unsafe) {
        return unsafe
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }
}

// Add CSS for notifications
const notificationStyles = `
@keyframes slideIn {
    from {
        transform: translateX(100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}

@keyframes slideOut {
    from {
        transform: translateX(0);
        opacity: 1;
    }
    to {
        transform: translateX(100%);
        opacity: 0;
    }
}
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    window.app = new NotesApp();
});