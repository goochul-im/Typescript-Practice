

function add(x: any, y: any) {
    return x + y
}

let myAdd: (base: number, incr: number) => number = function (x: number, y: number) : number {
    return x + y
};

let z = 100

function addToZ(x: number, y: number) {
    return x + y + z
}

// Optional and Default Param

function buildName(firstName: string, lastName = "Smith"): void {
    return console.log(firstName +  ' ' + lastName)
}

let result1 = buildName("Bod")
let result2 = buildName("Bod", undefined)
// let result3 = buildName("Bod", "adams", "Sr.")
let result4 = buildName("Bod", "adams")

function buildName2(firstName: string, ...restOfName: string[]) {
    return firstName + ' ' + restOfName.join(" ")
}

let employeeName = buildName2("joseph","adams","maria","kein")
console.log(`employeeName is ${employeeName}`)

const person = {
    name: "Kim",
    label : "person",
    printName() {
        console.log(this.label)
    },
}

person.printName() // person이 printName을 호출했기 때문에 this는 person
let fn = person.printName
// fn() // 함수와 객체가 분리되어서 this가 없어짐!!
     // 호출자가 없으므로 에러 발생

// 콜백 함수는 this가 계속 새로 세팅되어버린다
// 아를 해결하기 위해 화살표 함수가 등장함

let deck = {
    sutis: ["hearts", "spades", "clubs", "diamonds"],
    cards: Array(52),
    createCardPicker: function() {
        return () => {
            let pickedCard = Math.floor(Math.random() * 52);
            let pickedSuit = Math.floor(pickedCard / 13);

            return {suit: this.sutis[pickedSuit], card: pickedCard % 13} // 화살표 함수라서 호출되는 순간 this를 캡처해서 들고있음
        }
    }
}

let cardPicker = deck.createCardPicker(); // deck이 호출했으니까 this는 deck
let pickedCard = cardPicker();

console.log(`card: ${pickedCard.card} of ${pickedCard.suit}`)

interface UiElement {
    addClickListener(onclick: (this:void, e:Event) => void) :void
}


export {}