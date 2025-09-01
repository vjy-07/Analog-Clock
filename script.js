let hour_hand = document.querySelector('.hour-hand');
let min_hand = document.querySelector('.min-hand'); 
let sec_hand = document.querySelector('.sec-hand');

let dh = document.querySelector('.dh');
let dm = document.querySelector('.dm');
let ds = document.querySelector('.ds');

setInterval(() => {
    let time= new Date();
    let h = time.getHours();
    let m = time.getMinutes();
    let s = time.getSeconds();

    let h_rotation = 30*h + m/2; // 360/12 = 30
    let m_rotation = 6*m; // 360/60 = 6
    let s_rotation = 6*s; // 360/60 = 6

    hour_hand.style.transform = `rotate(${h_rotation}deg)`;
    min_hand.style.transform = `rotate(${m_rotation}deg)`;
    sec_hand.style.transform = `rotate(${s_rotation}deg)`;

    dh.innerHTML = (h<10 ? '0'+h : h)>12? (h-12<10 ? '0'+(h-12) : h-12) : (h<10 ? '0'+h : h);
    dm.innerHTML = m<10 ? '0'+m : m;
    ds.innerHTML = s<10 ? '0'+s : s;
})
