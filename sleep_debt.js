function getSleepHours(day){
  switch(day){  
    case 'monday' :
    return 8;
    case 'tuesday' :
    return 6;
    case 'wednesday' :
    return 7;
    case 'thursday' :
    return 9;
    case 'friday' :
    return 5;
    case 'saturday' :
    return 5;
    case 'sunday' :
    return 8;
    default:
    return 0;
  }
}
function getActualSleepHours(){
 return getSleepHours('monday') +
       getSleepHours('tuesday') +
       getSleepHours('wednesday') +
       getSleepHours('thursday') +
       getSleepHours('friday') +
       getSleepHours('saturday') +
       getSleepHours('sunday');
}
function getIdealSleepHours(){
  const idealHours = 6 * 7
  return idealHours
}
function calculateSleepDebt(){
  const actualSleepHours = getActualSleepHours()
  const idealSleepHours = getIdealSleepHours()
  let result = actualSleepHours - idealSleepHours
  if (actualSleepHours === idealSleepHours ){
  console.log(' user got the perfect amount of sleep.')
  }
  else if(actualSleepHours > idealSleepHours){
  console.log(`user got more sleep than needed. ${result} hours of sleep`) 
  }
  else if(actualSleepHours < idealSleepHours){
  console.log(` user should get some rest. ${result} hours of sleep`) 
  }
}
calculateSleepDebt()