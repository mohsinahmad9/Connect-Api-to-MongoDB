const {MongoClient} = require('mongodb')
const url = "mongodb://0.0.0.0:27017/"
const client = new MongoClient(url)



async function getConnection()
{
    let result =await client.connect();
    let db = result.db('ghenwadb');
    return db.collection('demo');
}

module.exports = getConnection