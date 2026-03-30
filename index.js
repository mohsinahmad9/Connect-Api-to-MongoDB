const getConnection = require('./mongodb')
async function getData()
{
     let collection = await getConnection();
     let response = await collection.find({"name":"ghenwa"}).toArray();
    console.log(response)
}

getData()