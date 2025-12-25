/**
 * TicketModel - Data Management Layer (MVC Model)
 * 
 * Responsibilities:
 * - Load tickets from LocalStorage or initialize from tickets.json
 * - Persist ticket changes to LocalStorage
 * - Filter tickets by status
 * - Create new tickets
 * - Update ticket data
 * - Calculate metrics
 * 
 * This is the "M" in MVC - All data logic happens here
 */

class TicketModel {
    constructor() {
        // Initialize tickets array
        this.tickets = [];
        
        // Initialize LocalStorage with ticket data
        this.initializeData();
    }

    /**
     * Initialize data from LocalStorage or tickets.json
     * Checks if data exists in LocalStorage first
     * If not, loads from tickets.json and saves to LocalStorage
     */
    initializeData() {
        const storedTickets = localStorage.getItem('supportTickets');

        if (storedTickets) {
            // Data exists in LocalStorage - use it
            this.tickets = JSON.parse(storedTickets);
            console.log('✓ Loaded tickets from LocalStorage');
        } else {
            // No data in LocalStorage - load from JSON file
            this.loadFromJSON();
        }
    }

    /**
     * Load initial ticket data from tickets.json
     * - FIX for Vercel: use a relative path './data/tickets.json' so the file is
     *   resolved relative to index.html on the static host.
     * - Add safe error handling to avoid uncaught NOT_FOUND errors on fetch.
     */
    loadFromJSON() {
        const tryFetch = (url) => fetch(url).then(res => {
            if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
            return res.json();
        });

        // Try the relative path first (works when site is served from repo root)
        tryFetch('./data/tickets.json')
            // Optional fallback: try absolute path (rarely needed, kept as safety)
            .catch(() => tryFetch('/data/tickets.json'))
            .then(data => {
                if (data && Array.isArray(data.tickets)) {
                    this.tickets = data.tickets;
                    this.saveToLocalStorage();
                    console.log('✓ Loaded tickets from JSON and saved to LocalStorage');
                } else {
                    throw new Error('Invalid JSON structure in tickets.json');
                }
            })
            .catch(error => {
                // Friendly failover: log the error and initialize an empty list
                // (This prevents the app from crashing with an uncaught NOT_FOUND.)
                console.warn('tickets.json not found or failed to load:', error);
                // Keep behavior safe: initialize empty tickets (or you can seed a demo ticket)
                this.tickets = this.tickets || [];
                this.saveToLocalStorage(); // ensure LocalStorage exists
            });
    }

    /**
     * Save all tickets to LocalStorage
     * Called after any data modification
     */
    saveToLocalStorage() {
        localStorage.setItem('supportTickets', JSON.stringify(this.tickets));
    }

    /**
     * Generate a unique ticket ID
     * Format: TKT-XXX where XXX is a 3-digit number
     * @returns {string} Unique ticket ID
     */
    generateTicketId() {
        // Get the highest ticket number currently in use
        const existingIds = this.tickets.map(t => {
            const match = t.id.match(/TKT-(\d+)/);
            return match ? parseInt(match[1]) : 0;
        });

        const maxId = existingIds.length > 0 ? Math.max(...existingIds) : 0;
        const newId = maxId + 1;

        // Format as TKT-001, TKT-002, etc.
        return `TKT-${String(newId).padStart(3, '0')}`;
    }

    /**
     * Create a new ticket
     * @param {object} ticketData - Object containing customer, email, issue, priority
     * @returns {object} The newly created ticket
     */
    createTicket(ticketData) {
        const newTicket = {
            id: this.generateTicketId(),
            customer: ticketData.customer,
            email: ticketData.email,
            issue: ticketData.issue,
            description: ticketData.issue, // Use issue as description for now
            status: 'open', // New tickets always start as open
            priority: ticketData.priority,
            created: new Date().toISOString(),
            updated: new Date().toISOString(),
            responses: []
        };

        // Add to tickets array
        this.tickets.push(newTicket);

        // Save to LocalStorage
        this.saveToLocalStorage();

        console.log(`✓ New ticket created: ${newTicket.id}`);
        return newTicket;
    }

    /**
     * Get all tickets or filtered tickets based on status
     * @param {string} statusFilter - Filter by status: 'all', 'open', 'in-progress', 'closed'
     * @returns {array} Filtered array of tickets
     */
    getTickets(statusFilter = 'all') {
        if (statusFilter === 'all') {
            return this.tickets;
        }
        return this.tickets.filter(ticket => ticket.status === statusFilter);
    }

    /**
     * Get a single ticket by ID
     * @param {string} ticketId - The ticket ID to find
     * @returns {object} The ticket object or null
     */
    getTicketById(ticketId) {
        return this.tickets.find(ticket => ticket.id === ticketId);
    }

    /**
     * Update ticket status
     * - FIX: ensure we locate the ticket robustly, update its status,
     *   update the updated timestamp, persist to LocalStorage and
     *   return a boolean indicating success.
     *
     * No DOM logic added here (strict MVC compliance).
     * Modified lines are minimal and focused on persistence correctness.
     * @param {string} ticketId - The ticket ID to update
     * @param {string} newStatus - New status value
     * @returns {boolean} true if update succeeded, false otherwise
     */
    updateTicketStatus(ticketId, newStatus) {
        // Find index so we can be sure we're mutating the model array item
        const idx = this.tickets.findIndex(t => t.id === ticketId);

        if (idx === -1) {
            // Ticket not found; do not attempt to modify anything
            console.warn(`TicketModel.updateTicketStatus: ticket ${ticketId} not found`);
            return false; // explicit failure
        }

        // Update the ticket object (only data changes)
        this.tickets[idx].status = newStatus;
        this.tickets[idx].updated = new Date().toISOString();

        // Persist change immediately to LocalStorage
        this.saveToLocalStorage(); // <-- ensures persistence

        // Success
        console.log(`✓ Ticket ${ticketId} status updated to ${newStatus} (persisted)`);
        return true;
    }

    /**
     * Add a response to a ticket
     * @param {string} ticketId - The ticket ID
     * @param {string} author - Author name
     * @param {string} message - Response message
     */
    addResponse(ticketId, author, message) {
        const ticket = this.getTicketById(ticketId);
        if (ticket) {
            ticket.responses.push({
                author: author,
                date: new Date().toISOString(),
                message: message
            });
            ticket.updated = new Date().toISOString();
            this.saveToLocalStorage();
            console.log(`✓ Response added to ticket ${ticketId}`);
        }
    }

    /**
     * Calculate dashboard metrics
     * @returns {object} Object containing metric counts
     */
    getMetrics() {
        return {
            totalTickets: this.tickets.length,
            openTickets: this.tickets.filter(t => t.status === 'open').length,
            inProgressTickets: this.tickets.filter(t => t.status === 'in-progress').length,
            closedTickets: this.tickets.filter(t => t.status === 'closed').length
        };
    }
}