const   secondArrow = document.querySelector('.s'),
        minuteArrow = document.querySelector('.m'),
        hourArrow   = document.querySelector('.h'),
        hoursBox    = document.querySelector('.hours'),
        minutesBox  = document.querySelector('.minutes');
        

// new Date() - отдает встроенный объект с информацией о дате и времени
function startWatch() {
    const time = new Date()
    const hours = time.getHours()
    const minutes = time.getMinutes()
    const seconds = time.getSeconds()
    
    hourArrow.style.transform = `rotate(${hours * 30}deg)`
    minuteArrow.style.transform = `rotate(${minutes * 6}deg)`
    secondArrow.style.transform = `rotate(${seconds * 6}deg)`
    
    hoursBox.innerHTML = hours < 10 ? '0' + hours : hours
    minutesBox.innerHTML = minutes < 10 ? '0' + minutes : minutes   
    
    
    setTimeout(() => {
        startWatch()
    }, 1000);
     
}
startWatch()




// Рекурсия - это проднутая работа с функциями и этот термин означает когда функция запускает саму себя

// let i = 1;

// function rek() {
//     if(i < 10) {
//         console.log(i);
//         i++
//         rek()
//     }
// }
// rek()


// setTimeout() - встроенная асинхронная функция которая выполняет указанный код через указанное количество  миллисекунд

// setTimeout(() => {
//     console.log(10);
// }, 1000);


const links = document.querySelectorAll('.tabsItem')
const tabs  = document.querySelectorAll('.tabsContentItem')



links.forEach((el,i) => {
    el.addEventListener('click', () => {
        removeActive()
        el.classList.add('active')
        tabs[i].classList.add('active')
    })
})

function removeActive() {
    links.forEach((el,i) => {
        el.classList.remove('active')
        tabs[i].classList.remove('active')
    })
}


const   secondsTimer = document.querySelector('.stopwatch__seconds'),
        minutesTimer = document.querySelector('.stopwatch__minutes'),
        hoursTimer   = document.querySelector('.stopwatch__hours'),
        btnTimer     = document.querySelector('.stopwatch__btn'),
        span         = document.querySelector('.tabsLink__span');
        
btnTimer.addEventListener('click', () => {
    if(btnTimer.innerHTML == 'start') {
        btnTimer.innerHTML = 'stop'
        span.classList.add('active')
        setTimeout(() => {
            startTimer(0) 
        }, 1000);
    }else if (btnTimer.innerHTML == 'stop') {
        btnTimer.innerHTML = 'clear'
        span.classList.remove('active')
        span.classList.add('active_clear')
    }else {
        btnTimer.innerHTML = 'start'
        span.classList.remove('active_clear')
        secondsTimer.innerHTML = 0
        minutesTimer.innerHTML = 0
        hoursTimer.innerHTML   = 0
    }
})


function startTimer (i) {
    if(btnTimer.innerHTML !== 'stop') {
        return 
    }
    
    if(i == 59) {
        i = 0
        secondsTimer.innerHTML = i
        if(minutesTimer.innerHTML == 59) {
            minutesTimer.innerHTML = 0
            hoursTimer.innerHTML++
        }else {
            minutesTimer.innerHTML++
        }
    }else {
        i++
        secondsTimer.innerHTML = i
    }
    
    setTimeout(() => {
        startTimer(i)
    }, 1000);
}