const max3 = (a, b, c) => {
    if(a>b && a>c){
        return a;
    }
    else if (b>a && b>c) {
        return b;
    }
    else {
        return c
    }
}

const a = Number(prompt("zadejte první číslo"))
const b = Number(prompt("zadejte druhé číslo"))
const c = Number(prompt("zadejte třetí číslo"))

document.body.innerHTML += `<p> Největší z čísel ${a}, ${b} a ${c} je ${max3(a,b,c)} </p>`

