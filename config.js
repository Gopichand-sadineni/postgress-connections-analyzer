// this defines the configuration for connecting to database

const config = {
	user     : process.env.PGUSER,
	password : process.env.PGPASSWORD,
	host     : process.env.PGHOST,
	port     : process.env.PGPORT,
	database : process.env.PGDATABASE,
	min : 2,
	max : 5,
	connectionTimeoutMillis : 500,
	idleTimeoutMillis : 1000
}

module.exports = config;
