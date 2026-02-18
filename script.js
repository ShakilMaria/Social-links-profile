const social_item = document.querySelectorAll('li');
console.log(social_item);

social_item.forEach((e)=>{
    e.addEventListener('click', ()=>{
        social_item.forEach((item)=>{
            item.classList.remove('active')
        })
        e.classList.add('active')
    })
    
})