// alert('Working')
function uniGrade(){
    const universityGrade = Number(uniInput.value)
    if(universityGrade >= 70 && universityGrade <= 100){
        uniScore.innerHTML = 'A -  First Class Honour(4.50 - 5.00 Points)'
    }else if(universityGrade >= 60 && universityGrade <= 69){
        uniScore.innerHTML = 'B - Second Class Upper(3.50 - 4.49 Points) '
    }else if(universityGrade >= 50 && universityGrade <= 59){
        uniScore.innerHTML = 'C - Second Class Lower (2.40 - 3.49 Points)'
    }else if(universityGrade >= 45 && universityGrade <= 49){
        uniScore.innerHTML = 'D - Third Class Honours (1.50 - 2.39 Points)'
    }else if(universityGrade >= 40 && universityGrade <= 44){
        uniScore.innerHTML = 'E - Pass (1.00 - 1.49 Points)'
    }else if(universityGrade >= 0 && universityGrade <= 39){
        uniScore.innerHTML = 'F - Fail'
    }else{
        uniScore.innerHTML = 'Invalid Score'
    }
}
