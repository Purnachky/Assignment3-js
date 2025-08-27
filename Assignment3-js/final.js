/** Problem -01 ( Divide the Asset ) */
var area = 800;
// var area = 100;
//var area = 15;
//var area = 2060;
//write your code here
if( 0 < area <= 10^9){
        var land = area / 2;
        console.log(land);
 }


 /** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
// var money = 45000;
// var money = 9999;
//write your code here
if(25000<=money){
   console.log('Laptop');
}else if(10000<=money){
     console.log('Cycle');
}else{
   console.log('Chocolate');
}


/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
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


/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
// var fileName= "result.pdf";
// var fileName= "data.docx";
// var fileName= "#exp.mp4";
// var fileName= "docx.txt";
// var fileName= "docx.xpdf";
// var fileName= "slipdf.txt";
//write your code here
if(fileName.startsWith('#') || fileName.includes('.pdf','.docx')){
     console.log("Store");
}else{
    console.log("Delete");
}


/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
// var student= { name: "monu" , roll: 99,department: "eee"  };
// var student= { name: "mewo" , roll: 96 ,department: "cse"  };
//write your code here
var email = student.name + student.roll + '.' + student.department + '@ph.ac.bd';
console.log(email);