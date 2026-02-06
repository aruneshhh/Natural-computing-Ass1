/* 
 * Assignment 1: Obstacles and Collective Migration (Node.js version)
 * 
 * To run and save data:
 * node assignment1.js > simulation_data.txt
 */

let CPM = require("../artistoo_minimal/build/artistoo-cjs.js")

let config = {
    ndim : 2,
    field_size : [150, 150],

    conf : {
        T : 20,
        
        // Adhesion [ Background, Obstacle(1), Cell(2) ]
        J : [
            [0,  20,  20],
            [20, 500, 500], // Obstacles repel everyone (act like walls)
            [20, 500,  10]  // Cells stick to cells (10), repel obstacles (500)
        ],

        // Volume: Obstacles (250) are half size of Cells (500)
        V        : [0, 250, 500],
        LAMBDA_V : [0, 200, 30],      // Obstacles rigid, Cells flexible
        
        // Perimeter: Obstacles circular, Cells ruffled
        P        : [0, 60, 240],
        LAMBDA_P : [0, 200, 2],       
        
        // Activity: Only Cell (2) migrates
        LAMBDA_ACT : [0, 0, 300],
        MAX_ACT    : [0, 0, 40],
        ACT_MEAN   : "geometric"
    },

    simsettings : {
        // We set NRCELLS to 0 because we seed manually in initializeGrid()
        NRCELLS     : [0, 0], 
        
        RUNTIME     : 2000,   // How long to run
        IMGFRAMERATE: 10,     // Frequency of console logging
        
        // Set to true if you want to generate images (requires canvas/node-canvas)
        // For pure data analysis, keep false to speed it up.
        SAVEIMG     : false, 
        SAVEPATH    : "img",
        EXPNAME     : "assignment1"
    }
}

/* 
 * Custom Simulation Class
 * We extend the default class to customize how the grid is initialized
 * and what data is logged to the console.
 */
class MySimulation extends CPM.Simulation {
    
    initializeGrid(){
        // 1. Create the helper to add cells
        if( !this.helpClasses.gm ) this.addGridManipulator()
        this.C.reset()

        // 2. Place Obstacles (Kind 1) in a grid pattern
        // Spaced every 35 pixels
        for( let x = 20; x < this.C.extents[0]; x += 35 ){
            for( let y = 20; y < this.C.extents[1]; y += 35 ){
                this.gm.seedCellAt( 1, [x, y] )
            }
        }

        // 3. Fill the empty space with Migrating Cells (Kind 2)
        // Try 200 times to place cells in random spots
        let cells_placed = 0
        for( let i = 0; i < 200; i++ ){
            let rx = Math.floor(this.C.random() * this.C.extents[0])
            let ry = Math.floor(this.C.random() * this.C.extents[1])
            
            // seedCellAt returns ID > 0 if successful
            if( this.gm.seedCellAt( 2, [rx, ry] ) > 0 ){
                cells_placed++
            }
        }
        
        // Use standard error for info so it doesn't mess up the data file
        console.error(`Initialized: ${cells_placed} Blue Cells placed among obstacles.`)
    }

    // This runs every 'IMGFRAMERATE' steps
    logStats(){
        // Get all cell centroids
        const centroids = this.C.getStat( CPM.Centroids )
        
        // Iterate over all cells
        for( let cid of this.C.cellIDs() ){
            // Only log data for the Migrating Cells (Kind 2)
            if( this.C.cellKind(cid) === 2 ){
                let p = centroids[cid]
                // Print: Time  CellID  X  Y
                console.log( this.time + "\t" + cid + "\t" + p[0] + "\t" + p[1] )
            }
        }
    }
}

// Create and run the simulation
let sim = new MySimulation( config )
sim.run()
