function primE(szam) {
    let i = 2;
    while (i <= Math.sqrt(szam) && szam % i != 0) {
        i++;
    }
    return i > Math.sqrt(szam);
}

function szamjegyekOsszege(szam) {
    let z = 0;
    while (szam > 0) {
        let c = szam % 10;
        z = z + c;
        szam = Math.floor(szam / 10);
    }
    return z;
}

function testSzamjegyekOsszege() {
    const TESZTESETEK = [
        {
            szam: 0,
            elvart: 0,
            szoveg: "0-ás eset",
        },
        {
            szam: 1,
            elvart: 1,
            szoveg: "1-es eset",
        },
        {
            szam: 23,
            elvart: 5,
            szoveg: "23-as eset",
        },
        {
            szam: 123456789,
            elvart: 45,
            szoveg: "123456789-es eset",
        },
        {
            szam: -12,
            elvart: 0,
            szoveg: "negativ számos eset",
        },
    ];

    for (let i = 0; i < TESZTESETEK.length; i++) {
        let eredmeny = szamjegyekOsszege(TESZTESETEK[i].szam);
        console.assert(
            eredmeny === TESZTESETEK[i].elvart,
            `szam=${TESZTESETEK[i].szam}, elvart=${TESZTESETEK[i].elvart}, szoveg=${TESZTESETEK[i].szoveg}`
        );
    }
    console.log("Minden teszt lefutott!")
}

function testPrimE(){
        const TESZTESETEK = [
        {
            szam: 0,
            elvart: true,
            szoveg: "0-ás eset",
        },
        {
            szam: 4,
            elvart: false,
            szoveg: "4-es eset",
        },
        {
            szam: 7,
            elvart: true,
            szoveg: "7-as eset",
        },
        {
            szam: 7757,
            elvart: true,
            szoveg: "7757-es eset",
        },
        {
            szam: -12,
            elvart: false,
            szoveg: "negativ számos eset",
        }
    ];
    for (let i = 0; i < TESZTESETEK.length; i++) {
        let eredmeny = primE(TESZTESETEK[i].szam);
        console.assert(
            eredmeny === TESZTESETEK[i].elvart,
            `szam=${TESZTESETEK[i].szam}, elvart=${TESZTESETEK[i].elvart}, szoveg=${TESZTESETEK[i].szoveg}`
        );
    }
    console.log("Minden teszt lefutott!")
}

testSzamjegyekOsszege();
testPrimE();