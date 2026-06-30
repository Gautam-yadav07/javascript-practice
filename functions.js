// IFFE function 

(function() {
  const message = "Immedietly invoked function ";
  console.log(message);
})();



// Generator Function - Generator fun can pause its execution and resume it later

function* generator(){
    yield 1;
    yield 2
    yield 3
}
let count = generator()
console.log(count.next().value)
console.log(count.next())