const request=require("request")

const forcast=(latitude,longtitude,callback)=>{
const url = "https://api.weatherapi.com/v1/current.json?key=" + process.env.WEATHER_API_KEY + "&q=" + latitude + "," + longtitude; 
request({url ,json:true},(error,response)=>{
    if (error) {
    callback("error low-level",undefined)
    }
    else if(response.body.error){
    callback(response.body.error.message,undefined)
    }
    
        else {
            callback(undefined, response.body.current.temp_c);
        }}
)}

 module.exports=forcast