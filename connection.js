//create the pool and return the query object 
const {Pool}    = require('pg');
const config  = require('./config.js');

let pool = null;

function createPool(newConfig){
    pool = new Pool({config,...newConfig});
    console.log(`pool created with max_connections ${newConfig.max}`);
    return pool;
}

//interface that handles the query execution
async function query(pool , queryConfig){
    const client = await pool.connect();
    let result = null;
    const queryStartTime = Date.now();
    try{
	    result = await client.query(queryConfig);
    }catch(err){
        console.log("DATABASE LOG:",err);
    }finally{
	    client.release();
    }

    const queryEndTime = Date.now();
    const queryProcessingTime = (queryEndTime - queryStartTime)/1000;
    return queryProcessingTime;
}
module.exports = {query,createPool};
