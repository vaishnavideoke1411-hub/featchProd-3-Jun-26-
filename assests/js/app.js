const cl = console.log;


function featchProdId() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() > .5 ;
                if(success) {
                    let res = 'Product Id Featched Successfully...!' ;
                    resolve(res)
                }else{
                    let err = 'Something went wrong while featching product...'
                }
        }, 900);
    })

}
   
function featchProdDetails(){
    return new Promise((resolve , reject) => {
        setTimeout(() => {
            let success = Math.random() > 0.5
                if(success) {
                    let res = 'Product details featched successfully...!'
                    resolve(res)
                }else{
                    let err = 'Something went wrong while featching product Details...!'
                    reject(err)
                }
        }, 700);
    })
}

function featchProdReview(){
    return new Promise((resolve , reject) => {
        setTimeout(() => {
            let success = Math.random() > 0.5
                if(success){
                    let res = 'Product Review Featched Successfully...!'
                    resolve(res)
                }else {
                    let err = 'Something went Wrong wile Reviewing the data...!'
                    reject(err)
                }
        }, 800);
    })
}

featchProdId()
    .then(res => {
        cl(res)
        return featchProdDetails()
    })
        .then(res => {
            cl(res)
            return featchProdReview()
        })
            .then(res => {
                cl(res)
            })

    .catch(err => {
        swal.fire({
            title : err,
            icon : 'error',
            timer : 3000
        })
        cl(err)
    })