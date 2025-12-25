/**
 * TicketView - Presentation Layer (MVC View)
 * 
 * Responsibilities:
 * - Render ticket data to the DOM
 * - Update metric displays
 * - Show/hide modals for creating and viewing tickets
 * - Handle all DOM manipulations
 * 
 * This is the "V" in MVC - All visual updates happen here
 * The View NEVER modifies data directly - it only displays what Model provides
 */

class TicketView {
    constructor() {
        // Cache DOM elements for faster access
        this.tableBody = document.querySelector('#ticket-table tbody');
        this.ticketDetailsPanel = document.getElementById('ticket-details');
        this.totalTicketsSpan = document.getElementById('total-tickets');
        this.openTicketsSpan = document.getElementById('open-tickets');
        this.closedTicketsSpan = document.getElementById('closed-tickets');
        this.statusFilter = document.getElementById('status-filter');
        this.newTicketBtn = document.getElementById('new-ticket-btn');
        this.createTicketModal = document.getElementById('create-ticket-modal');
    }

    /**
     * Render all tickets in the table
     * @param {array} tickets - Array of ticket objects to display
     */
    renderTickets(tickets) {
        // Clear existing table rows
        this.tableBody.innerHTML = '';

        // Check if there are no tickets
        if (tickets.length === 0) {
            this.tableBody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 40px; color: #718096;">
                        No tickets found
                    </td>
                </tr>
            `;
            return;
        }

        // Create a row for each ticket
        tickets.forEach(ticket => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${ticket.id}</strong></td>
                <td>${ticket.customer}</td>
                <td>${ticket.issue}</td>
                <td><span class="badge badge-${ticket.status}">${this.formatStatus(ticket.status)}</span></td>
                <td><span class="priority priority-${ticket.priority}">${ticket.priority}</span></td>
                <td><button class="btn btn-view" data-ticket-id="${ticket.id}">View</button></td>
            `;
            this.tableBody.appendChild(row);
        });
    }

    /**
     * Show the create ticket modal
     * - FIX: ensure the form reuses existing CSS classes and form structure
     *   so the modal visually matches the rest of the dashboard.
     * - Minimal markup changes; uses .form-group, .form-actions, .btn, etc.
     * @param {function} onSubmit - Callback when form is submitted
     */
    showCreateTicketModal(onSubmit) {
        // Create modal HTML using existing CSS classes to keep UI consistent
        const modal = `
            <div class="modal-overlay" id="create-modal-overlay">
                <div class="modal-content modal-form">
                    <div class="modal-header">
                        <h2>➕ Create New Ticket</h2>
                        <button class="btn btn-close" id="close-create-modal">✕</button>
                    </div>
                    <div class="modal-body">
                        <form id="create-ticket-form" novalidate>
                            <div class="form-group">
                                <label for="customer-name">Customer Name *</label>
                                <input 
                                    class="input" 
                                    type="text" 
                                    id="customer-name" 
                                    placeholder="Enter customer name"
                                    required
                                >
                            </div>

                            <div class="form-group">
                                <label for="customer-email">Customer Email *</label>
                                <input 
                                    class="input" 
                                    type="email" 
                                    id="customer-email" 
                                    placeholder="Enter customer email"
                                    required
                                >
                            </div>

                            <div class="form-group">
                                <label for="issue-description">Issue Description *</label>
                                <textarea 
                                    class="input" 
                                    id="issue-description" 
                                    placeholder="Describe the customer issue"
                                    rows="5"
                                    required
                                ></textarea>
                            </div>

                            <div class="form-group">
                                <label for="priority-select">Priority *</label>
                                <select id="priority-select" class="input" required>
                                    <option value="">Select a priority</option>
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                </select>
                            </div>

                            <div class="form-actions">
                                <button type="submit" class="btn btn-save">Create Ticket</button>
                                <button type="button" class="btn btn-close" id="cancel-create-modal">Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        `;

        // Clear and show the modal
        this.createTicketModal.innerHTML = modal;
        this.createTicketModal.style.display = 'flex';

        // Get form elements
        const form = document.getElementById('create-ticket-form');
        const closeBtn = document.getElementById('close-create-modal');
        const cancelBtn = document.getElementById('cancel-create-modal');
        const overlay = document.getElementById('create-modal-overlay');

        // Handle form submission
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = {
                customer: document.getElementById('customer-name').value.trim(),
                email: document.getElementById('customer-email').value.trim(),
                issue: document.getElementById('issue-description').value.trim(),
                priority: document.getElementById('priority-select').value
            };

            // Call the callback with form data
            onSubmit(formData);

            // Close modal
            this.closeCreateTicketModal();
        });

        // Handle close button clicks
        closeBtn.addEventListener('click', () => this.closeCreateTicketModal());
        cancelBtn.addEventListener('click', () => this.closeCreateTicketModal());

        // Close modal when clicking outside
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                this.closeCreateTicketModal();
            }
        });
    }

    /**
     * Close the create ticket modal
     */
    closeCreateTicketModal() {
        this.createTicketModal.style.display = 'none';
        this.createTicketModal.innerHTML = '';
    }

    /**
     * Render the ticket details modal/panel
     * @param {object} ticket - The ticket object to display
     * @param {function} onStatusChange - Callback when status changes
     * @param {function} onAddResponse - Callback when adding response
     */
    renderTicketDetails(ticket, onStatusChange, onAddResponse) {
        const modal = document.createElement('div');
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${ticket.id}</h2>
                    <button class="btn btn-close" id="close-modal">✕</button>
                </div>
                <div class="modal-body">
                    <!-- Ticket Information Section -->
                    <div class="detail-group">
                        <div class="detail-label">Customer</div>
                        <div class="detail-value">${ticket.customer}</div>
                    </div>

                    <div class="detail-group">
                        <div class="detail-label">Email</div>
                        <div class="detail-value">${ticket.email}</div>
                    </div>

                    <div class="detail-group">
                        <div class="detail-label">Issue</div>
                        <div class="detail-value">${ticket.issue}</div>
                    </div>

                    <div class="detail-group">
                        <div class="detail-label">Description</div>
                        <div class="detail-value">${ticket.description}</div>
                    </div>

                    <div class="detail-group">
                        <div class="detail-label">Current Status</div>
                        <select id="status-select" class="detail-value">
                            <option value="open" ${ticket.status === 'open' ? 'selected' : ''}>Open</option>
                            <option value="in-progress" ${ticket.status === 'in-progress' ? 'selected' : ''}>In Progress</option>
                            <option value="closed" ${ticket.status === 'closed' ? 'selected' : ''}>Closed</option>
                        </select>
                    </div>

                    <div class="detail-group">
                        <div class="detail-label">Priority</div>
                        <div class="detail-value">${this.formatPriority(ticket.priority)}</div>
                    </div>

                    <div class="detail-group">
                        <div class="detail-label">Created</div>
                        <div class="detail-value">${this.formatDate(ticket.created)}</div>
                    </div>

                    <!-- Responses Section -->
                    <div class="responses-section">
                        <h3 style="margin-bottom: 20px; color: #2d3748;">Conversation History</h3>
                        ${this.renderResponses(ticket.responses)}
                    </div>

                    <!-- Add Response Section -->
                    <div class="detail-group">
                        <div class="detail-label">Add Response</div>
                        <textarea id="response-text" placeholder="Type your response here..."></textarea>
                    </div>
                </div>

                <div class="modal-actions">
                    <button class="btn btn-save" id="save-status">Update Status</button>
                    <button class="btn btn-view" id="add-response" style="background: #48bb78;">Add Response</button>
                    <button class="btn btn-close" id="close-modal-bottom">Close</button>
                </div>
            </div>
        `;

        // Clear and show the panel
        this.ticketDetailsPanel.innerHTML = '';
        this.ticketDetailsPanel.appendChild(modal);
        this.ticketDetailsPanel.style.display = 'flex';

        // Attach event listeners to modal buttons
        document.getElementById('close-modal').addEventListener('click', () => this.closeTicketDetails());
        document.getElementById('close-modal-bottom').addEventListener('click', () => this.closeTicketDetails());

        document.getElementById('save-status').addEventListener('click', () => {
            const newStatus = document.getElementById('status-select').value;
            onStatusChange(ticket.id, newStatus);
        });

        document.getElementById('add-response').addEventListener('click', () => {
            const responseText = document.getElementById('response-text').value;
            if (responseText.trim()) {
                onAddResponse(ticket.id, responseText);
            }
        });

        // Close modal when clicking outside of it
        this.ticketDetailsPanel.addEventListener('click', (e) => {
            if (e.target === this.ticketDetailsPanel) {
                this.closeTicketDetails();
            }
        });
    }

    /**
     * Render responses in a readable format
     * @param {array} responses - Array of response objects
     * @returns {string} HTML string of formatted responses
     */
    renderResponses(responses) {
        if (responses.length === 0) {
            return '<p style="color: #718096;">No responses yet</p>';
        }

        return responses.map(response => `
            <div class="response-item">
                <div class="response-author">${response.author}</div>
                <div class="response-date">${this.formatDate(response.date)}</div>
                <div class="response-text">${response.message}</div>
            </div>
        `).join('');
    }

    /**
     * Close the ticket details modal
     */
    closeTicketDetails() {
        this.ticketDetailsPanel.style.display = 'none';
        this.ticketDetailsPanel.innerHTML = '';
    }

    /**
     * Update the metric cards at the top
     * @param {object} metrics - Object containing metric counts
     */
    updateMetrics(metrics) {
        this.totalTicketsSpan.textContent = metrics.totalTickets;
        this.openTicketsSpan.textContent = metrics.openTickets;
        this.closedTicketsSpan.textContent = metrics.closedTickets;
    }

    /**
     * Helper: Format status for display
     * @param {string} status - Status value
     * @returns {string} Formatted status
     */
    formatStatus(status) {
        const statusMap = {
            'open': 'Open',
            'in-progress': 'In Progress',
            'closed': 'Closed'
        };
        return statusMap[status] || status;
    }

    /**
     * Helper: Format priority for display
     * @param {string} priority - Priority value
     * @returns {string} Formatted priority
     */
    formatPriority(priority) {
        return priority.charAt(0).toUpperCase() + priority.slice(1);
    }

    /**
     * Helper: Format ISO date to readable format
     * @param {string} isoDate - ISO format date string
     * @returns {string} Formatted date
     */
    formatDate(isoDate) {
        const date = new Date(isoDate);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    /**
     * Get the current status filter value
     * @returns {string} The selected filter value
     */
    getStatusFilter() {
        return this.statusFilter.value;
    }

    /**
     * Set listener for status filter changes
     * @param {function} callback - Function to call when filter changes
     */
    onStatusFilterChange(callback) {
        this.statusFilter.addEventListener('change', callback);
    }

    /**
     * Set listener for new ticket button click
     * @param {function} callback - Function to call when button is clicked
     */
    onNewTicketClick(callback) {
        this.newTicketBtn.addEventListener('click', callback);
    }

    /**
     * Set listener for view button clicks
     * @param {function} callback - Function to call when view button is clicked
     */
    onViewTicket(callback) {
        this.tableBody.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-view')) {
                const ticketId = e.target.dataset.ticketId;
                callback(ticketId);
            }
        });
    }
}