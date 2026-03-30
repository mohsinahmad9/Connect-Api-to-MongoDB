const getConnection = require('./mongodb');

const updateData = async ()=>{
    const col = await getConnection();
    let result = await col.updateOne(
        {name:"ghenwa"},
        {$set:{name:"Ghenwa Yaman", mobile:"3345566778"}}
    );

    console.log(result);
}

updateData()