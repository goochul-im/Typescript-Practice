const user : User = {
    name: "Hayes",
    id: 0,
}

interface User{
    name: string;
    id: number;
}

let isDone: boolean = false;

let decimal : number = 6
let hex : number = 0xf00d
let binary : number = 0b1010
let octal : number = 0o744 // 자바는 0744

let color : string = "blue"
color = 'red'

let fullname = `Bob Bobbington`
let age = 37
let sentence = `안녕하세요 제 이름은 ${fullname}입니다`

let list1 = [1,2,3]
let list2: Array<number> = [1,2,3]

// 튜플
let x :[string, number];
x = ["hello", 10]
// x = [10, "hello"] // 오류

console.log(x[0].substring(1))
// console.log(x[1].substring(1)) // 오류

enum Color {
    RED = 1, GREEN, BLUE
}

let c = Color.GREEN;
console.log(Color.RED)
console.log(Color[0]) // undefined

let notSure: any = 4; // 타입 검사 꺼버리기
notSure.ifItExists();
notSure.toFixed();

let prettySure: Object = 4;
// prettySure.toFixed();

function handle(value: unknown) { // instanceOf와 비슷한 느낌으로 쓰려면 unknown을 써라
    if (typeof value == "string") {
        console.log(value.toUpperCase());
    }

    if (typeof value == "number") {
        console.log(value.toFixed(2));
    }

}

// void 타입은 undefined와 null만 대입 가능, null은 --strictNullCheck가 꺼져있을 때만
let unuse: void = undefined
// unuse = null

// undefined와 null은 다른 모든 타입의 하위 타입임
let u: undefined = undefined
// u = null // 안됨
let n: null = null
// n = null // 안됨

// never는 절대 값이 될 수 없는 타입, "정상적으로 끝나서 값이 돌아오는 일이 없다"
// any도 들어갈 수 없다
function error(message: string) : never { // 항상 예외를 던짐
    throw new Error(message)
}

function fail() { // 항상 예외를 던지기 때문에 never
    return error("something failed")
}

function infinityLoop(): never { // 빠져나올수 없는 무한루프이기에 never
    while (true) {

    }
}

// object는 원시 타입이 아닌 타입
declare function create(o: object | null): void

create({prop: 0})
// create(42) // 에러

// Type assertions
// 타입 추론보다 개발자가 더 타입을 잘 알고 있을 때 타입을 강제할 수 있음
let someValue: any = "this is a string"
let strLength: number = (<string>someValue).length

let strLength2: number = (someValue as string).length






export {}