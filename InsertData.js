const getConnection = require('./mongodb')

async function insertData()
{
    const col = await getConnection();
    const document = {name:'Mohammad Ali', email:"mohammadali@gmail.com",mobile:"9988776655"};

    const result = await col.insertOne(document)
    console.log(result)
    if(result.acknowledged)
    {
        console.log("Data Inserted")
    }
    else
    {
        console.log("Data Not Inserted")
    }
}


async function InsertMultipleData()
{
    const col = await getConnection();
    const data = [
            {
                name : "Anupam Mittal",
                city : "Noida",
                mobile : "9897000012"
            },
            {
                name : "Mukesh Ambani",
                city : "Mumbai",
                mobile : "9897098012"
            },
            {
                name : "Gazal Alakh",
                city : "Ludhiana",
                mobile : "9897098012"
            },
        ];

     const result = await col.insertMany(data);
     if(result.acknowledged)
    {
        console.log("Multiple Data Inserted")
    }
    else
    {
        console.log("Multiple Data Not Inserted")
    }
}
//insertData();
InsertMultipleData()