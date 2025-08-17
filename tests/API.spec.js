const { test, expect } = require('@playwright/test');
var userid;
test.only("Get data", async ({ request }) => {
    const response = await request.get("https://api.restful-api.dev/objects")

    console.log(await response.json())
    expect(response.status()).toBe(200);
})
test("Create data", async ({ request }) => {
   const response =await request.post("https://api.restful-api.dev/objects",
        {
            data: {
                "name": "Apple MacBook Pro 16",
                "data": {
                    "year": 2019,
                    "price": 1849.99,
                    "CPU model": "Intel Core i9",
                    "Hard disk size": "1 TB"
                }
            }, headers: {
                "Accept": "application/json"
            }
        })
        console.log(await response.json())
        expect(response.status()).toBe(200)
         var res  =await response.json();
          userid =res.id;
})
test("Update data", async ({ request }) => {
   const response =await request.put("https://api.restful-api.dev/objects/"+"ff8081819782e69e019887c3a98306b7",
        {
            data: {
                "name": "Vaibhav Patil",
                "data": {
                    "year": 2020,
                    "price": 1849.99,
                    "CPU model": "Intel Core i9",
                    "Hard disk size": "1 TB",
                    "color": "silver"
                }
            }, headers: {
                "Accept": "application/json"
            }
        })
        console.log(await response.json())
        expect(response.status()).toBe(200)
        
})
test("Delete data",async ({request})=>{
  
   const  response=await request.delete("https://api.restful-api.dev/objects/"+"ff8081819782e69e019887c3a98306b7")
    expect(response.status()).toBe(404);

})