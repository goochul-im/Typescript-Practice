
interface ClockConstructor { // 생성자로 (number, number)를 가지면서 생성되는 인스턴스가 ClockInterface 타입인 것
    new (hour: number, minute: number): ClockInterface
}

interface ClockInterface {
    tick(): void
}

function createClock(ctor: ClockConstructor, hour: number, minute: number) : ClockInterface {
    return new ctor(hour, minute);
}

class DigitalClock implements ClockInterface {
    constructor(h: number, m: number) {}

    tick() {
        console.log("beep beep")
    }

}

class AnalogClock implements ClockInterface {
    constructor(h: number, m: number) {
    }

    tick() {
        console.log("tick tock")
    }
}

let digital = createClock(DigitalClock, 12, 17)
let analog = createClock(AnalogClock, 7, 32)

let b = DigitalClock
let clock = new b(10,20)

    // setInterval(() => {
    //     digital.tick()
    //     analog.tick()
    // }, 1000)


// 인터페이스 확장하기

interface Shape{
    color: string
}

interface Square extends Shape, PenStroke{
    sideLength: number
}

let square = {} as Square
square.color = 'blue'
square.sideLength = 10
square.penWidth = 5.0

console.log(square)

interface PenStroke {
    penWidth: number
}

// 하이브리드 타입
interface Counter {
    (start: number): string
    interval: number
    reset(): void
}

function getCounter(): Counter { // 함수인데도 프로퍼티가 붙을 수 있다??
    let counter = (function (start: number) {
        console.log("start : ", start)
    }) as Counter
    counter.interval = 123
    counter.reset = function (){}
    return counter
}

let c = getCounter()
c(10)
c.reset()
c.interval = 5.0

// 클래스를 상속받는 인터페이스
class Control {
    private state: any;
}

interface SelectableControl extends Control {
    // 이 인터페이스를 구현하려면 Control도 같이 상속해야함!!
    select(): void
}

class Button extends Control implements SelectableControl {
    select(){}
}

class TextBox extends Control {
    select() {}
}

// class Image implements SelectableControl { // 이거는 안된다.
//     private state: any
//     select() {}
// }

class World {
    latitude: number = 0;
    longitude: number = 0;
}

interface Locate extends World {
    view(): string
}

class Location extends World implements Locate{ // implements는 타입 검사만 함!!
                                                // extends는 실제 멤버 상속 !!
    view(): string {
        return "";
    }

}

let location = new Location()

console.log(`latitude = ${location.latitude}, longitude = ${location.longitude}`)


export {}