function updateClock(){
    let cell = document.getElementsByTagName("span")
    let datecell = document.getElementsByTagName("p")

    let now = new Date()

    let hour = now.getHours()
    let minute = now.getMinutes()
    let second = now.getSeconds()
    let millisecond = now.getMilliseconds()
  //AM /PM
    let ampm = hour >= 12 ? "PM" : "AM"
    //convert to 12 hour format
    hour = hour % 12
    hour = hour ? hour : 12
    cell[0].textContent = hour + " " + ampm
    //LEADING ZERO
    hour = hour < 10 ? "0" + hour : hour
    minute = minute < 10 ? "0" + minute : minute
    second = second < 10 ? "0" + second : second
    //put value inside span
    cell[0].textContent = hour
    cell[1].textContent = minute
    cell[2].textContent = second
    cell[3].textContent = millisecond
    //day
    let day = now.getDay()
    switch (day) {

        case 0:
            datecell[0].textContent =
            "sunday"
            break;  
            case 1:
            datecell[0].textContent =
            "Monday"
            break;
            case 2:
            datecell[0].textContent =
            "Tuesday"
            break;
            case 3:
            datecell[0].textContent =
            "Wednesday"
            break;
            case 4:
            datecell[0].textContent =
            "Thursday"
            break;
            case 5:
            datecell[0].textContent =
            "Friday"
            break;
            case 6:
            datecell[0].textContent =
            "Saturday"
            break;
    }

// months
let month = new Date().getMonth()
let monthname = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
datecell[1].textContent = monthname[month]

// Year
datecell[2].textContent = now.getFullYear()
setInterval(updateClock, 1000)
}
updateClock()