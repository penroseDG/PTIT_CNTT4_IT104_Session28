function askPhonenumber(callback){
    console.log(` Đức gọi cho eiu xin số điện thoại của PenroseDG `);
    console.log(` Anh đợi em tí em tìm số `);
    setTimeout(() => {
        console.log(` tìm thấy rồi `);
        phone = 93151560 ; 
        callback(phone);
        
    } , 3000 )
    // console.log(`Anh gọi cho PenroseDG theo số : ${phone}`); 
}
function processPhoneNumber(sdt){
    console.log(`anh gọi theo số : ${sdt}`);
}
askPhonenumber(processPhoneNumber);