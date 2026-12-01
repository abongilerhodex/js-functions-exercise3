// TODO: Create a global variable called globalCount
let globalCount = 0
// TODO: Create a function that demonstrates local scope

function localScope() {
  let car = "McLaren"
   return console.log("locally scoped variable:", car); 
}

// TODO: Create a function that tries to modify both variables
function modifyVariable(){
  car = "BMW X6"
  globalCount = 20
}

// TODO: Create a Student constructor function
function Student(first, last, age, year) {
  this.firstName = first;
  this.lastName = last;
  this.age = age;
  this.year = year;
}

// TODO: Create several student instances
const learner1 = new Student('Abongile','Mbuyazwe', 20, "Second year")
const learner2 = new Student('Connor','Vincent', 23, "Second year")
const learner3 = new Student('Mikyle','Peterson', 22, "Second year")
const learner4 = new Student('Shameeg','Wimter', 19, "Second year")

// TODO: Create an object literal with nested properties
const studentProfile = {
  studentNumber: 21341243,
  userName: 'Abongile_mb',
  campus: 'Redhill',
  email: 'abongilerhodex@gmail.com',
  modules:{ 
    Engineering: 'Thermodynamics I',
    Math: 'Numerical Methods & Computing',
    Design: 'Engineering Design & Machine Elements'
  
  }

}