
let form=document.getElementById("form1")
const addressInput=document.getElementById("address")
const resultsBox = document.getElementById("results");
const countryf = document.getElementById("country");
const latf = document.getElementById("latitude");
const lonf = document.getElementById("longtitude");
const tempraturef=document.getElementById("temprature") 

let address = "";
resultsBox.style.display = "none";

form.addEventListener('submit',(e)=>{
 e.preventDefault()
address=addressInput.value.trim()
if (!address) return;
   weatherfunction()
    form.reset()
})
let weatherfunction = async()=>{
    try{
        const res = await fetch('/weather?address='+encodeURIComponent(address))
        const data=await res.json()
        console.log(data)
        if(data.error){
            resultsBox.style.display = "none";
            countryf.innerText = "";
            latf.innerText = "";
            lonf.innerText = "";
            tempraturef.innerText=''
        }
        else{
            countryf.innerText = data.location;
            latf.innerText = data.latitude;
            lonf.innerText = data.longtitude;
            tempraturef.innerText=data.temp + "°C"
            resultsBox.style.display = "flex";
            
           
        }
}
catch(e){
    console.log(e)
}}