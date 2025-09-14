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

async function runAll() {
    try {
        await getDataFromAPI1();
        await getDataFromAPI2()
        await getDataFromAPI3()
    } catch (error) {
        console.log(`looix rồi cu `,error );
        
    }
}
 runAll(); 