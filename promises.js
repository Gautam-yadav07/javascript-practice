const promise = new Promise((res, rej)=>{
    let isTrue = true
    
    if(isTrue){
        res("Successfull")
        
    }
    else{
        rej("Failed")
    }
})

promise
    .then((result) => {
        console.log("Step 1:", result); 
        return "Processing";   
    })
    .then((secondResult) => {
        console.log("Step 2:", secondResult); 
        return "Final Result";        
    })
    .catch((error) => {
        console.log("Error caught:", error); 
    })

  