let str = "MAM";
let rev = str.split("").reverse().join("");

if(str==rev){
    console.log("Palidrome")
}
else{
    console.log("Not Palidrome");
}