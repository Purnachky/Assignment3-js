/** Problem -03 ( Medicine Planner ) */
var lastDay = 35 ;
// var lastDay = 4 ;
// var lastDay = 6 ;
//write your code here
if(3<lastDay<=30){
for (var day = 1; day <=lastDay; day++ ){
   if(day % 3 == 0){
    console.log(day + ' - ' + 'medicine');
   }else{
    console.log(day + ' - ' + 'rest');
   }
}
}