const input = document.querySelector('input');
const upperCaseOutput = document.querySelector('#uppercase span');
const lowerCaseOutput = document.querySelector('#lowercase span');
const CamelCaseOutput = document.querySelector('#camelcase span');
const pascalCaseOutput = document.querySelector('#pascalcase span');
const snakeCaseOutput = document.querySelector('#snakecase span');
const kebabCaseOutput = document.querySelector('#kebabcase span');
const trimCaseOutput = document.querySelector('#trimcase span');







function capitalizeString(str)
{
    if(!str) return str;
    return (str[0].toUpperCase() + str.slice(1, str.length));
}


function CamelCase(str)
{
    const lowerCaseString = str.toLowerCase();
    const wordsArray = lowerCaseString.split(" ");
    const finalArray = wordsArray.map((word, i) => {
        if(i == 0) return word;
        return capitalizeString(word);
    });
    return finalArray.join("");
}

function PascalCase(str)
{
    debugger;
    const lowerCaseString = str.toLowerCase();
    const wordsArray = lowerCaseString.split(" ");
    const finalArray = wordsArray.map((word, i) => {
        return capitalizeString(word);
    });
    return finalArray.join("");
}

function SnakeCase(str)
{
    return str.replaceAll(" ", "_");    
}

function KebabCase(str)
{
    return str.split(" ").join("-");
}

function TrimCase(str)
{
    return str.split(" ").join("");
}

function updateScreen()
{
    lowerCaseOutput.innerText = input.value.trim().toLowerCase();
    upperCaseOutput.innerText = input.value.trim().toUpperCase();
    CamelCaseOutput.innerText = CamelCase(input.value.trim());
    pascalCaseOutput.innerText = PascalCase(input.value.trim());
    snakeCaseOutput.innerText = SnakeCase(input.value.trim());
    kebabCaseOutput.innerText = KebabCase(input.value.trim());
    trimCaseOutput.innerText = TrimCase(input.value.trim());
}

updateScreen();

input.addEventListener("input", updateScreen)