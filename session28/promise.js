function getDataFromAPI1() {
    return new Promise((resolve, reject) =>{
        setTimeout(()=> {
            console.log(` lấy dữ liệu từ API tải lên giao diện thành công `);
            resolve()
        })
    })
}
function getDataFromAPI2() {
    return new Promise((resolve, reject) =>{
        setTimeout(()=> {
            console.log(` lấy dữ liệu từ API2 tải lên giao diện thành công `);
            resolve()
        })
    })
}
function getDataFromAPI3() {
    return new Promise((resolve, reject) =>{
        setTimeout(()=> {
            console.log(` lấy dữ liệu từ API3 tải lên giao diện thành công `);
            resolve()
        })
    })
}

function runAll() {
    getDataFromAPI1()
    .then(()=>{
        getDataFromAPI2()
    })
    .then(() => {
        console.log(` hoàn thành rồi cu  `);   
    })
    .then(()=>{
        getDataFromAPI3()
    })
      .then(() => {
        console.log(` hoàn thành hết rồi cu  `);   
    })
    .catch((error) => {
        console.log(` lỗi rồi cu `, error );
    })
}
 runAll(); 