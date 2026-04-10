function calc(){
let a=parseFloat(document.getElementById('a').value)||0;
let b=parseFloat(document.getElementById('b').value)||0;
let c=parseFloat(document.getElementById('c').value)||0;

// simple but meaningful variations
let resultValue = (a * 0.5 + b * 0.3 + c * 0.2);
let interpretation = resultValue > 100 
    ? "High impact / high cost scenario"
    : resultValue > 50 
    ? "Moderate impact"
    : "Low impact / efficient";

document.getElementById('result').innerHTML =
"Result: " + resultValue.toFixed(2) + "<br><br>" + interpretation;
}