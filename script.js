// Helper function: writes any HTML into the #out div
function render(html) {
  document.getElementById('out').innerHTML = html
}

/* 
  Function 1 — greet()
  ---------------------
  - Prompt the user for their name
  - If they type something, display "Hello, NAME!"
  - If they cancel or leave blank, show a friendly message
*/
function greet() {
  const name = prompt("what is your name")
  if (!name.trim()) {
    render('<h1> do you not have a name</h1>')
    return
  }
  render(`hello ${name}`)
  // TODO: Write your code here
}

/* 
  Function 2 — averageNumbers()
  ------------------------------
  - Prompt the user for a list of numbers separated by commas
  - Split the input into an array, turn into numbers
  - Calculate the average
  - Display the average AND the list of numbers
*/
function averageNumbers() {
  // TODO: Write your code here
}

/* 
  Function 3 — timeOfDay()
  -------------------------
  - Get the current hour from the computer clock
  - Decide whether it's morning, afternoon, or evening
  - Display a message like "Good morning!" 
*/
function timeOfDay() {
  const h = new Date().getHours()
  let msg = ''
  if (h < 12) 
    { msg = 'gud morning twin' }
  else if (h < 18) 
    { msg = 'gud afternoon twin' }
  else 
    { msg = 'gud evening twin' }
  render(`<p>${msg}</p>`)
  // TODO: Write your code here
}

/* 
  Function 4 — randomBetween()
  -----------------------------
  - Prompt the user for a minimum and maximum number
  - Generate a random number between them
  - Display the result
  - Handle invalid input (like blanks or min >= max)
*/
function randomBetween() {
  const minNum = parseInt(prompt('pick min #'))
  const maxNum = parseInt(prompt('pick max #'))

  if(isNaN(minNum) || isNaN(maxNum)) {
    render('use a # bro')
    return
  }

  if (minNum >= maxNum) {
    render('make it right bruh')
    return
  }

  const rndmNum = Math.floor(Math.random() * (maxNum - minNum +1) + minNum)
  render(rndmNum)
  // TODO: Write your code here
}

/* 
  Function 5 — clearOutput()
  ---------------------------
  - Clear whatever is inside #out
  - Replace it with a placeholder message like "Output cleared."
*/
function clearOutput() {
  const msg = ''
  render(msg)
  // TODO: Write your code here
}

// ---- Event listeners for the demo buttons ----
document.getElementById('btnGreet').addEventListener('click', greet)
document.getElementById('btnTime').addEventListener('click', timeOfDay)
document.getElementById('btnRandom').addEventListener('click', randomBetween)
document.getElementById('btnClear').addEventListener('click', clearOutput)

/* 
  ------------------------------------------
  Student Challenge Section 
  ------------------------------------------
  Add 4 new functions here, each with its own button in index.html:
  
  1) Change the page title text to something new.
  2) Each time you press the button, the output text color cycles through a few choices (red, green, orange, etc.).
  3) Press the button to change the background color of the output box to a random color.
  4) Ask the user for a number and display that number doubled.
  
  Write each function below, and don’t forget to connect each one 
  to a new button in index.html using addEventListener.
*/
