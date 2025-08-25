const extractNumbers = (str) => {
  return str.match(/\d+/g).map(num => parseInt(num));
}
extractNumbers("a1fg5hj6")
console.log(extractNumbers("a1fg5hj6"))

// 2
let a = 1
let b = 1
function fibanacci() {
    const next = a + b
    a = b
    b = next
    if (b >= 145) {
        return;
    }
    console.log(b)
    requestAnimationFrame(fibanacci);
}
fibanacci();
// 3
async function getTitle() {
    try {
        const response = await fetch("https://fakestoreapi.com/products")
        const data = await response.json()
        data.forEach((product) => {
            console.log("TITLE:", product.title)
        })
    }
    catch (error) {
        console.log(error)
    }
}
getTitle().then()
// 4
const btns = document.querySelector('.btnParent')

btns.onclick = (event) => {
 if(event.target.tagName === 'BUTTON') {
     const color = event.target.textContent;
     document.body.style.backgroundColor = color
 }
}
// 5
const block =  document.querySelector('.block')
const activeBlock =  document.querySelector('.block2')
activeBlock.addEventListener('click', () => {
    block.classList.toggle('hidden')

})
// 6
const num = document.getElementById('num')

let i = 0;
let timer = setInterval(() => {
    num.textContent = ++i;
    if (i === 100) clearInterval(timer);
}, 1);