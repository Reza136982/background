
const colors = ['#FF5733','#33FF57','#3357FF','#FF33A1','#A133FF'];


document.getElementById('colorButton').addEventListener('click',function () {
    const randomIndex = Math.floor(Math.random() * colors.length);
    
    document.body.style.backgroundColor=colors[randomIndex]
})