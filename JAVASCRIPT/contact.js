let name=document.querySelector('#name');
let email=document.querySelector('#email');
let number=document.querySelector('#number');
let text=document.querySelector('#text');
let subject=document.querySelector('#subject')

document.querySelector('button').addEventListener('click',(e)=>{
// e.preventDefault();
console.log(name.value);
console.log(email.value);
console.log(number.value);
console.log(text.value);
console.log(subject.value);
})