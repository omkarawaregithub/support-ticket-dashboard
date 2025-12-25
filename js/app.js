/**
 * Application Entry Point
 * 
 * This file ties everything together:
 * 1. Creates instances of Model, View, and Controller
 * 2. Passes them to each other to establish the MVC architecture
 * 3. Starts the application
 */

// Initialize the MVC components
const model = new TicketModel();      // Data layer
const view = new TicketView();        // Display layer
const controller = new TicketController(model, view);  // Logic layer

/**
 * MVC FLOW EXPLANATION:
 * 
 * 1. USER INTERACTION (View)
 *    - User clicks "New Ticket" or "View" button
 *    
 * 2. EVENT HANDLER (Controller)
 *    - Controller listens and calls appropriate handler
 *    
 * 3. DATA REQUEST (Model)
 *    - Controller asks Model for data or to create/update
 *    
 * 4. DISPLAY UPDATE (View)
 *    - Controller asks View to render modals or tables
 *    
 * 5. DATA PERSISTENCE (Model)
 *    - Model automatically saves to LocalStorage
 *    
 * 6. REFRESH DISPLAY (View)
 *    - Controller tells View to refresh the list
 * 
 * This cycle repeats for every user interaction.
 */