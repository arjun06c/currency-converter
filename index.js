
fetch('https://api.frankfurter.app/latest').then(res=>res.json())
.then(data=>displayfun(data));
let select=document.querySelectorAll('.currency');
let input=document.querySelector('.amount');   
let btn=document.querySelector('.btn');       
let result=document.querySelector('.resalt');  
  
function displayfun(data){
   let curr=Object.entries(data.rates)
   for(let i=0;i<curr.length;i++)
   {
let opt = `<option value="${curr[i][0]}">${curr[i][0]}</option>`;
    select[0].innerHTML+=opt;
    select[1].innerHTML+=opt;
   }
};
btn.addEventListener('click',()=>{
    let amount=input.value;
    let curr1=select[0].value;
    let curr2=select[1].value;
    if(curr1==curr2)
    {
        alert("please select different currency");
        console.log("same currency");
    }
    else{
    convertfun(amount,curr1,curr2);
    }
})
function convertfun(amount, curr1, curr2) {
  const host = "api.frankfurter.app";
  fetch(`https://${host}/latest?amount=${amount}&from=${curr1}&to=${curr2}`)
    .then(resp => resp.json())
    .then(data => {
      result.value = Object.values(data.rates)[0]; 
      
    });
}
