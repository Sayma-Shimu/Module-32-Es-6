const person = {
    name : 'Selim',
    fruit : 'dalim',
    dish : 'halim',
    friends :[ 'kolim', 'alim', 'lamim'],
    isRich : false,
    money : 30000
};

console.log(person);

const convertToJSON = JSON.stringify(person);
console.log(convertToJSON);
console.log(typeof convertToJSON);


const parseJSON = JSON.parse(convertToJSON)
console.log(parseJSON);
console.log(typeof parseJSON);


