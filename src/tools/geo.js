const request=require("request")
const geo=(address,callback)=>{
    const geocodeurl =
  "https://api.mapbox.com/geocoding/v5/mapbox.places/" +
  encodeURIComponent(address) +
  ".json?access_token=" +
  process.env.MAPBOX_TOKEN;
request({url:geocodeurl,json:true},(error,response)=>{
    if(error){
        callback("erorrrrrrrrr",undefined)
    }
    else if(response.body.message){
        callback(response.body.message,undefined)
    }
    else if(response.body.features.length==0){
        callback("not found loc",undefined)
    }
    else{
        callback(undefined,{
        longtitude:response.body.features[0].center[0],
        latitude:response.body.features[0].center[1],
        
         })
       }
    })
   }

   module.exports=geo