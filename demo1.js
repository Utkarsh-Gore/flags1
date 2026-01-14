// let btn=document.querySelector("button");
// let body=document.querySelector("body");
// let value="light";
// btn.addEventListener("click",()=>{
//    if(value=="dark"){
//     value="light";
//     body.style.backgroundColor="black";
//    }
//    else{
//     value="dark";
//     body.style.backgroundColor="white";
//    }
// })

// function getnum() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       let num = Math.floor(Math.random() * 10) + 1;
//       console.log(num);
//       resolve(num);
//     }, 1000);
//   });
// }
// async function demo() {
//   await getnum();
//   await getnum();
//   await getnum();
//   await getnum();
//   await getnum();
// }


// let h2=document.querySelector("h2");
// let btn=document.querySelector("button");
// async function getmean() {
//     let word=document.querySelector("input").value;
//     try {
//         let url=`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
// ;
//         let res=await fetch(url);
//         let data=await res.json();
//         let result=data[0].meanings[0].definitions[0].definition;
//         h2.innerText=result;
//     } catch (err) {
//         console.log("the word is not exist"+err);
//         h2.innerText="Word not in dic";
//     }
    
// }
// btn.addEventListener("click",getmean);


let btn=document.querySelector("button");
let div=document.querySelector(".class");
async function getflags() {
    let name=document.querySelector("input").value;
    try {
        let url=`https://restcountries.com/v3.1/name/${name}`;
        let res=await fetch(url);
        let data=await res.json();
        let f=data[0].flags.png;
        console.log(f);
        div.style.backgroundSize="cover";
        div.style.backgroundImage=`url(${f})`;

        
    } catch (err) {
        console.log("some error occured : "+err);
        
    }
}
btn.addEventListener("click",getflags);