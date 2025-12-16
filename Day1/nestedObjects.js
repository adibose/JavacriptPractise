let shiladitya = {
    name : "Shiladitya Bose",
    age : 33,
    occupation : "QA Lead",
    address : {
        city : "Kolkata",
        town : "Barrackpore",
        pincode : 700122,
        direction : function(){
            return "Take right from Harisova Mandir"
        }
    }
}

shiladitya.address.nearestLandmark = "Harisova Mandir"

shiladitya.favourites = {
    sports : ["Cricket","Badminton"],
    food : ["Biriyani","Kebabs"]
}


console.log(shiladitya.favourites.food[0])