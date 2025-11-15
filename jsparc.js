const forms = document.querySelector('form')
// cant select height and weiight here as they  as whenever page reloads these would automatically take the empty values

forms.addEventListener('submit' , function(e){
    e.preventDefault();

    const height = parseInt(document.querySelector('#height').value)
    const weight = parseInt(document.querySelector('#weight').value)
    const results = document.querySelector('#results')
    const remarks = document.querySelector('#remarks')

    if(height === '' || height <0 || isNaN(height))
    {
        results.innerHTML = "please provide apt input"
    }
    else if(weight === '' || weight <0 || isNaN(weight))
    {
        results.innerHTML = "please provide apt input"
    }
   else{
       const bmi = (weight / ((height * height) / 10000)).toFixed(2);
        results.innerHTML = `<span>${bmi}</span>`;
    
        if(bmi>0&&bmi<18.6){
            remarks.innerHTML = "underweight"
        }
        else if(bmi>18.6&&bmi<24.9){
            remarks.innerHTML = "normal range"
        }
        else{
            remarks.innerHTML = "overweight"
        }
    } 
    
})