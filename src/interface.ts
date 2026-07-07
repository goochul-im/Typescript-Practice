
// 타입스크립트에서는 이런것도 됨..
// 인자로 전달받는 객체에 해당 프로퍼티가 있는지만 검사함
// 전체 구조가 맞는지는 확인하지 않음
function printLabel(labelObj: { label: string }) {
    console.log(labelObj.label)
}

let myObj = {size:10, label: "Size 10 Object"}
printLabel(myObj)

interface LabelValue {
    label : string
}

function printLabel2(labelObj: LabelValue) {
    console.log(labelObj.label)
}

let myObj2 = {size:10, label: "Size 10 Object"}
printLabel2(myObj2)
// printLabel2({size:10, label: "Size 10 Object"}) // 이거는 또 안됨... 객체 리터럴을 바로 넣으면 엄격하게 검사한다고 함

// 물음표는 있을수도 있고, 없을수도 있는 값. nullable하다는걸 나타낸다.
interface SquareConfig {
    color?: string;
    width?: number;
    // [propName: string]: any // string : any 형식의 어떤 프로퍼티라도 들어올수 있다는 뜻
                            // key 이름은 string 형식의 아무거나
}

function createSquare(config: SquareConfig): { color: string, area: number } {
    let newSquare = {color: "white", area: 100}
    if (config.color) {
        newSquare.color = config.color
    }
    if (config.width) {
        newSquare.area = config.width ** 2
    }

    return newSquare
}

let mySquare = createSquare({color: "black", width: 200})
console.log(mySquare)

// readonly
interface Point {
    readonly x: number;
    readonly y: number;
}

let p1: Point = {x: 10, y: 20}
// p1.x = 5; // readonly이기 때문에 재대입 불가
let a: number[] = [1, 2, 3, 4]
let ro: ReadonlyArray<number> = a; // 깊은 복사 아님 !!
a[0] = 12
a.push(5)
// ro[0] = 12; // readonly 배열이라 재대입 불가
// ro.push(5)
// ro.length = 100 // 길이 조정 안됨
// a = ro // 이것도 안되네?
a = ro as number[] // 타입 어설션으로는 됨
console.log(a)

// const와 readonly가 무엇이 다른가?
const val1 = {
    name: "Kim",
    age: 12
}

// val1 = { // 변수 재대입은 안됨
//     name: "kang",
//     age: 22
// }

// 근데 프로퍼티 재대입은 됨
val1.name = "kang"
val1.age = 22

type User = {
    readonly name: string;
    age: number;
}

const val2 : User = {
    name : "Kim",
    age : 12
}

// val2.name = "kang" // 프로퍼티가 readonly라서 재대입이 안됨
val2.age = 22

// 초과 타입 검사
// 인터페이스에 선언되어있지 않은 프로퍼티를 전달하면 컴파일러는 에러를 냄

// let wringSquare = createSquare({ colour: "black", width : 100}) // 인터페이스와 맞지 않는 객체 리터럴
let wringSquare = createSquare({ colour: "black", width : 100} as SquareConfig) // 이렇게 사용하면 추가 타입 검사 회피 가능
let config = { colour: "black", width : 100 };
let newMySquare = createSquare(config) // 이렇게 쓰면 초과 타입 검사 안함;; 진짜 헷갈리네

interface SearchFunc {
    name: string;
    (source: string, substring: string): boolean;
}

let mySearch: SearchFunc
mySearch = function (src: string, sub: string) { // 타입만 맞으면 됨..
    let result = src.search(sub)
    return result > -1;
};

console.log(mySearch("strsrt", "str1"));

// indexable Type
interface StringArray {
    [index: number]: string
}

let myArray: StringArray
myArray = ["Bob", "Fred"]

let myStr = myArray[0]
console.log(myStr)

interface NumberDictionary {
    [index: string]: number
    length: number
    // name: string // 이거 안됨
}

interface NumberOrStringDictionary {
    [index: string]: number | string
    length: number
    name: string
}

interface ClockInterface {
    currentTime: Date;
    setTime(d: Date): void;
}

class Clock implements ClockInterface {
    currentTime: Date = new Date();

    setTime(d: Date): void {
        this.currentTime = d;
    }

    constructor(h: number, m: number) {
    }

}









export {}