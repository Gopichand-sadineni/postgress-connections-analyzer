//create the multiple clients and check stats for the execution
require('dotenv').config();

const {query,createPool} = require('./connection.js');
const analyzePools     = require('./processMetrics.js');
const metrics = [];
const sampleQuery = {text :`SELECT * FROM users`};

const queryDurations = [];
const noOfClients = 10;

function createClient(pool , poolSize , curClient){
    return query(pool,sampleQuery).then((queryProcessTime)=>{
        queryDurations.push({poolSize,queryProcessTime});
    });
}

function execute(noOfClients){
    let pool = null;
    let averagePoolDuration = 0;
    //test over pool sizes
    for(let poolSize = 5;poolSize <= 30 ; poolSize += 5)
    {
        pool = createPool({max:poolSize});
        for(let  curClient=1; curClient <= noOfClients; curClient++){
            createClient(pool,poolSize , curClient);
        }
    }

}

execute(noOfClients);
setTimeout(()=>{
	console.log(queryDurations)
	const result = analyzePools(queryDurations);
	console.table(result.averages);
	console.log("Sweet spot:", result.sweetSpot);

},10000)
