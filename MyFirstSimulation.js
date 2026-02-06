// https://artistoo.net/manual/your-first-simulation.html

let CPM = require("../artistoo_minimal/build/artistoo-cjs.js")

let config = {

	// Grid settings
	ndim : 2,
	field_size : [100,100],
	
	// CPM parameters and configuration
	conf : {
		T : 200,			// CPM temperature
				
		// Adhesion parameters:
		J: [[0,20], [20,100]] ,
		
		// VolumeConstraint parameters
		LAMBDA_V : [0,50],	// VolumeConstraint importance per cellkind
		V : [0,500]		// Target volume of each cellkind
	},
	
	// Simulation setup and configuration
	simsettings : {
		// Cells on the grid
		NRCELLS : [5],		// Number of cells to seed for all
					// non-background cellkinds.
		RUNTIME : 500,                // Only used in node
		SAVEIMG : true,
		IMGFRAMERATE : 10,	
		SAVEPATH : "img",
		EXPNAME : "simulation",
		SEED : 5,		
		CANVASCOLOR : "eaecef",
		zoom : 4		// zoom in on canvas with this factor.
	}
}

// Initialize simulation for node
let sim = new CPM.Simulation( config )

function initialize(){
    sim = new CPM.Simulation( config )
}


// Run with: node MyFirstSimulation.js
sim.run()