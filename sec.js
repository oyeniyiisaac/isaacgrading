function showGrade() {
    const secondarySchoolGrade = Number(userInput.value)
    if(secondarySchoolGrade >= 75 && secondarySchoolGrade <= 100){
        score.innerHTML = 'A1 - Excellent '
    }else if (secondarySchoolGrade >= 70 && secondarySchoolGrade <= 74 ){
        score.innerHTML = 'B2 - Very Good';
    }else if (secondarySchoolGrade >= 65 && secondarySchoolGrade <= 69 ){
        score.innerHTML = 'B3 - Good';
    }else if (secondarySchoolGrade >= 60 && secondarySchoolGrade <= 64 ){
        score.innerHTML = 'C4 - Credit'
    }else if (secondarySchoolGrade >= 55 && secondarySchoolGrade <= 59 ){
        score.innerHTML = 'C5 - Credit';
    }else if (secondarySchoolGrade >= 50 && secondarySchoolGrade <= 54 ){
        score.innerHTML = 'C6 - Credit';
    }else if (secondarySchoolGrade >= 45 && secondarySchoolGrade <= 49 ){
        score.innerHTML = 'D7 - Pass';
    }else if (secondarySchoolGrade >= 40 && secondarySchoolGrade <= 44 ){
        score.innerHTML = 'E8 - Pass';
    }else if (secondarySchoolGrade >= 0 && secondarySchoolGrade <= 39 ){
        score.innerHTML = 'F9 - Fail';
    }else {
        score.innerHTML = 'Invalid Score';
    }

}