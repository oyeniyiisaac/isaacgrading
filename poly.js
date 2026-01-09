function polyGrade(){
    const polytechnicGrade = Number(polyInput.value)
    if(polytechnicGrade >= 70 && polytechnicGrade <= 100){
        polyScore.innerHTML = 'A1 - Excellent  First Class(4.00 points)'
    }else if (polytechnicGrade >= 60 && polytechnicGrade <= 69){
        polyScore.innerHTML = 'B - Very Good  Second Class Upper(3.00 - 3.50 Points)'
    }else if (polytechnicGrade >= 50 && polytechnicGrade <= 59){
        polyScore.innerHTML = 'C - Good Second Class Lower(2.75 - 2.99 Points)'
    }else if (polytechnicGrade >= 40 && polytechnicGrade <= 49){
        polyScore.innerHTML = 'D - Pass Third Class(2.00 - 2.50 Points)'
    }else if (polytechnicGrade >= 0 && polytechnicGrade <= 39){
        polyScore.innerHTML = 'F - Fail (0.00 Points)'
    }else{
        polyScore.innerHTML = 'Invalid Score'
    }
}