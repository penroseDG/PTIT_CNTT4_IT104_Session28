function getDataFromAPI1(callback){
    setTimeout(()=>{
        console.log(` lấy dữ liệu API 1 thành công `);
        callback();
    },5000)
}
function getDataFromAPI2(callback){
    setTimeout(()=>{
        console.log(` lấy dữ liệu API 2 thành công `);
        callback();
    },3000)
}
function getDataFromAPI3(callback){
    setTimeout(()=>{
        console.log(` lấy dữ liệu API 3 thành công `);
        console.log(` lấy tất cả dữ liệu thành vong  `);
    },1000)
}

function runAllTime(){
    getDataFromAPI1(() => {
        getDataFromAPI2(()=>{
            getDataFromAPI3();
        })
    })
}

runAllTime();