const os = require('os');

// console.log(os.platform()); // win 32 || linux || 
// console.log(os.arch()); // x64 || x86 || arm64
// console.log(os.cpus().length); // 4 || 8 || 12
// console.log(os.homedir());
// console.log(os.totalmem()/(1024*1024*1024) + "GB");
// console.log(os.freemem()/(1024*1024) + "MB")
const path = require('path');

// const filePath = path.resolve("core_modules.js");
// console.log(filePath);

// const filePath = path.join( "lecture 3 " , "lecture 5 " , "core_modules.js");
// console.log(filePath);

const fs = require('fs');
const { log } = require('console');

// const data = fs.readFileSync("sample.txt", "utf-8");
// console.log(data);

// const UpdatedFile = fs.writeFileSync("sample.txt" , "Hello Hero")
// console.log(UpdatedFile);

// const data = fs.readFileSync("sample.txt", "utf-8");
// console.log(data);

// const cypto = require('crypto')
// const password = "Alex@1234"

// const hash = cypto.createHash("sha256").update(password).digest("hex")
// console.log(hash);


// const salt = cypto.randomBytes(16).toString("hex");
// const hash = cypto.createHmac("sha256" , salt).update(password).digest("hex")
// console.log(hash);


const dns = require('dns');
dns.lookup("mcsl.manacube.com" , (err , address , family)=>{
    if(err){
        console.log(err)
    } else{
        console.log(address);
        console.log(family);
        
        
    }

})

dns.reverse("172.65.172.241" , (err , hostname)=>{
    if(err){
        console.log(err);
        
    }else{
        console.log(hostname);
        
    }
})