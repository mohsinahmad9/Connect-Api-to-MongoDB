const getConnection = require('./mongodb');

const deleteData = async ()=>{
    const col = await getConnection();
    let result = await col.deleteOne({name:"Mukesh Ambani"})
    console.log(result)
}

deleteData()