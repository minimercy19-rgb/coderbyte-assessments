function CodelandUsernameValidation(str) { 

  // code goes here
  //condition 1
  if (str.length < 4 || str.length > 25) {
    return false;
  }
  //condition2 
  if (!/[a-zA-Z0-9_]/.test(str[-1])) {
    return false;
  }
  //condition 4
  if (str.endsWith("_")) {
    return false;
  }
  for (i = 0; i < str.length; i++) {

  }
  
  return true; 

}
   
// keep this function call here 
console.log(CodelandUsernameValidation(readline()));