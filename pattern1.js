// Upper left triangle

const n1 = 5;

for (let i = 0; i < n1; i++){
    let row = "";
    for (let j = 0; j <= i; j++){
        row += "*";       
    }
    console.log(row);
    
}


// Lower left triangle

const n2 = 5;
for (let i = 5; i > 0; i--) {
    let row = "";
    for (j = 0; j < i; j++) {
        row += "*";
    }
    console.log(row);
}



