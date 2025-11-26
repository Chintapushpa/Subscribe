const  subscribeButton=document.getElementById('subscribe');
subscribeButton.addEventListener('click', ()=>{
    document.querySelector('.subscribe-note').innerHTML='Thanku for subscribing our channel'
    subscribeButton.innerHTML='Subscribed'
    subscribeButton.classList.add('disable')

})