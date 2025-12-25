/**
 * TicketController - Application Logic Layer (MVC Controller)
 * 
 * Responsibilities:
 * - Handle user interactions (clicks, form submissions)
 * - Connect Model (data) and View (display)
 * - Coordinate data updates with view refreshes
 * - Manage application flow and state
 * 
 * This is the "C" in MVC - Controller acts as the "orchestrator"
 * It listens to user actions, asks Model to update data, then tells View to redraw
 */

class TicketController {
    constructor(model, view) {
        // Store references to Model and View
        this.model = model;
        this.view = view;

        // Initialize the application
        this.initialize();
    }

    /**
     * Initialize the application
     * Set up event listeners and render initial state
     */
    initialize() {
        console.log('🚀 Ticket System Initializing...');

        // Wait a moment for data to load from JSON (if needed)
        setTimeout(() => {
            // Render initial ticket list
            this.renderTickets();

            // Update metrics display
            this.updateMetrics();

            // Attach event listeners
            this.setupEventListeners();

            console.log('✓ Ticket System Ready');
        }, 500);
    }

    /**
     * Set up all event listeners
     * This is where user interactions are captured
     */
    setupEventListeners() {
        // Listen for status filter changes
        this.view.onStatusFilterChange(() => {
            this.renderTickets();
        });

        // Listen for new ticket button clicks
        this.view.onNewTicketClick(() => {
            this.handleNewTicketClick();
        });

        // Listen for view ticket button clicks
        this.view.onViewTicket((ticketId) => {
            this.handleViewTicket(ticketId);
        });
    }

    /**
     * Handle new ticket button click
     * Show the create ticket modal
     */
    handleNewTicketClick() {
        console.log('ℹ️  Opening create ticket modal');
        this.view.showCreateTicketModal((formData) => {
            this.handleCreateTicket(formData);
        });
    }

    /**
     * Handle creating a new ticket
     * @param {object} formData - Form data from the create ticket modal
     */
    handleCreateTicket(formData) {
        // Validate form data
        if (!formData.customer || !formData.email || !formData.issue || !formData.priority) {
            alert('Please fill in all fields');
            return;
        }

        // Create the ticket via model
        const newTicket = this.model.createTicket(formData);

        console.log(`✓ New ticket created: ${newTicket.id}`);

        // Show success message
        alert(`✓ Ticket ${newTicket.id} created successfully!`);

        // Refresh the ticket list
        this.renderTickets();

        // Update metrics
        this.updateMetrics();
    }

    /**
     * Render tickets based on current filter
     * This is the main display update function
     */
    renderTickets() {
        // Get current filter from the view
        const statusFilter = this.view.getStatusFilter();

        // Ask model to get filtered tickets
        const tickets = this.model.getTickets(statusFilter);

        // Tell view to display the tickets
        this.view.renderTickets(tickets);
    }

    /**
     * Update metrics display
     */
    updateMetrics() {
        // Ask model for metric data
        const metrics = this.model.getMetrics();

        // Tell view to display the metrics
        this.view.updateMetrics(metrics);
    }

    /**
     * Handle viewing a ticket
     * @param {string} ticketId - The ticket ID to view
     */
    handleViewTicket(ticketId) {
        // Get the ticket data from model
        const ticket = this.model.getTicketById(ticketId);

        if (ticket) {
            // Show the ticket details in the view
            this.view.renderTicketDetails(
                ticket,
                // Callback: when user changes status
                (id, newStatus) => {
                    this.handleStatusChange(id, newStatus);
                },
                // Callback: when user adds a response
                (id, message) => {
                    this.handleAddResponse(id, message);
                }
            );
        }
    }

    /**
     * Handle ticket status change
     * - FIX: use the Model's return value to ensure status was persisted.
     * - Always refresh tickets and metrics after a successful update.
     * - Keep DOM updates in View / Controller only (no DOM in Model).
     * @param {string} ticketId - The ticket ID
     * @param {string} newStatus - The new status value
     */
    handleStatusChange(ticketId, newStatus) {
        // Update the data in model (Model handles persistence)
        const updated = this.model.updateTicketStatus(ticketId, newStatus); // returns boolean

        if (!updated) {
            // If update failed, inform user and do not change UI state
            alert(`Failed to update ticket ${ticketId}. Please try again.`);
            return;
        }

        console.log(`ℹ️  Status updated for ${ticketId} → ${newStatus}`);

        // Close the details panel (View responsibility)
        this.view.closeTicketDetails();

        // Refresh the main ticket list and metrics immediately so UI reflects persisted state
        this.renderTickets();    // re-render ticket table (will reflect the new status)
        this.updateMetrics();    // update metric cards (Open / Closed counts)

        // Show a success message to user
        alert(`Ticket ${ticketId} status updated to ${newStatus}`);
    }

    /**
     * Handle adding a response to a ticket
     * @param {string} ticketId - The ticket ID
     * @param {string} message - The response message
     */
    handleAddResponse(ticketId, message) {
        // Add the response via model
        this.model.addResponse(ticketId, 'Support Agent - You', message);

        console.log(`ℹ️  Response added to ${ticketId}`);

        // Refresh the ticket details display
        const ticket = this.model.getTicketById(ticketId);
        this.view.renderTicketDetails(
            ticket,
            (id, newStatus) => this.handleStatusChange(id, newStatus),
            (id, msg) => this.handleAddResponse(id, msg)
        );

        // Show success message
        alert('Response added successfully');
    }
}