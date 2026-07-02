let percentage = prompt("Enter you percentage");

if (percentage >= 90 && percentage < 100) {
  console.log("You Grade is: A+");
} else if (percentage >= 80 && percentage < 90) {
  console.log("You Grade is: A");
} else if (percentage >= 70 && percentage < 80 ) {
  console.log("You Grade is: B");
} else if (percentage >= 60 && percentage < 70) {
  console.log("You Grade is: C");
} else if (percentage >= 50 && percentage < 60 ) {
  console.log("You Grade is: D");
} else if (percentage >= 100 || percentage <= 0) {
  console.log("You Enter Invalid Number");
} else {
  console.log("You Fail");
}
