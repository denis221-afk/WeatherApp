 export function getCoords() {
     return   new Promise((resolve, rejekt) => {
        navigator.geolocation.getCurrentPosition(pos => {
            resolve({
                lat: pos.coords.latitude,
                long: pos.coords.longitude
            })

        }); 
        (err) => rejekt(err)
    }); 
    }