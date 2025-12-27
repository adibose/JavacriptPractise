function getData(data,getNextData){
    setTimeout(()=>{
        console.log("Fetched Data",data)
        if(getNextData){
            getNextData();
        }

    },2000)
}
//callBack hell example
getData(1,()=>{
    getData(2,()=>{
        getData(3);
    });
});
// getData(2);
// getData(3);