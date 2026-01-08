function add(r){
    let row =r.closest("tr") ;
    let  status = row.cells[8];

    let bonus = row.cells[6];
    let final = row.cells[7];

    let enteredBonus = Number(prompt("enter bonus"));

    let finalText = final.innerText;      
    let finalNumber = Number(finalText.split("/")[0]);

    if(enteredBonus >0 && Number.isInteger(enteredBonus) && !isNaN(enteredBonus)){
        let newFinal=finalNumber + enteredBonus;
        bonus.innerText=enteredBonus;
    
    if(newFinal > 100) alert("the Bonus made grades greater than 100")
    
    else{ 
        final.innerText=Number(newFinal)+ "/100";
        if(newFinal>=90){
            row.style.backgroundColor = "yellow";  
            status.innerText = "Perfect";
        }
        else if (newFinal>=50){
            row.style.backgroundColor = "green";   
            status.innerText ="Sucsess"         
        }
        else{
            
            row.style.backgroundColor = "red"; 
            status.innerText ="Fail"           
        
        }
            

    }
    
    
    }
    else{
        alert("Try again")
}

}
function show(r) {
    let row = r.closest("tr");

    let name = row.cells[0].innerText;
    let bonus = row.cells[6].innerText;
    let finalGrade = row.cells[7].innerText;
    let status = row.cells[8].innerText;

    alert(
        "Student Details \n\n" +
        "Name: " + name + "\n" +        
        "Bonus: " + bonus + "\n" +
        "Final Grade: " + finalGrade + "\n" +
        "Status: " + status
    );
}
