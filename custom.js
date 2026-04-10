    //const add = document.getElementById("add");

    //add.addEventListener('click', function(){

//const olitem= document.getElementById("olitem");
//const input = document.getElementById("input").value;
//const text = document.createTextNode(input);
//const newItem= document.createElement("li");
//newItem.appendChild(text);
//olitem.appendChild(newItem);

   // })

   //to do list
  
    const toDoInput = document.querySelector(".toDoInput");
   const main = document.querySelector(".main");
   const singleToDo = document.querySelector(".singleToDo")
  
    

   const handel = ()=>{
      const myDiv = document.createElement('div');
      const input = document.createElement("input");
      const myDiv2 = document.createElement("div")
       const edit = document.createElement("button")
        const deleteButton = document.createElement("button")
         const done = document.createElement("button")

         myDiv.appendChild(input);
         myDiv.classList.add("singleToDo");
         main.appendChild(myDiv);
         myDiv.appendChild(myDiv2);
         myDiv2.appendChild(edit)
         myDiv2.appendChild(deleteButton)
         myDiv2.appendChild(done);

         myDiv2.classList.add("toDoButton");
         edit.innerHTML = "Edit";
         deleteButton.innerHTML = "Del";
         done.innerHTML = "Done"
         input.value = toDoInput.value;
         toDoInput.value = "";
         input.setAttribute("readonly","readonly");
         
         
         //counter
        
     
            

        
   deleteButton.addEventListener('click', ()=>{
              
            myDiv.remove();
          
   })

        done.addEventListener('click',()=>{
myDiv.style.backgroundColor = "red";
edit.remove();
done.remove();
        }) 
        
edit.addEventListener("click", ()=>{
    if(edit.innerHTML== "edit"){
         edit.innerHTML = "save";
            input.removeAttribute("readonly");
    }else{

         edit.innerHTML = "edit";
            input.setAttribute("readonly","readonly");
    }
           
        
         
         })

   }





 let count = 0;
          const countButton = document.querySelector("#countButton")
          const counter = document.querySelector(".counter")
        countButton.addEventListener("click", ()=>{
                
                count++;
                
                counter.innerHTML = count;
        })
         