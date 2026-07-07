type Easing = "ease-in" | "ease-out" | "ease-in-out" // 이 타입을 사용한다면 이 문자열 중 하나만 사용해야함

class UIElement {
    animate(dx: number, dy: number, easing: Easing) {
        if (easing === "ease-in") {

        } else if (easing === "ease-out") {

        }else if (easing === "ease-in-out") {

        } else {

        }
    }
}

let button = new UIElement()
button.animate(0,0,"ease-in-out")
button.animate(0,0,"ease-in")

function rollDice(): 1 | 2 | 3 | 4 | 5 | 6 {
    return (Math.floor(Math.random() * 6) + 1) as 1 | 2 | 3 | 4 | 5 | 6
}

const result = rollDice()
console.log(result);

interface MapConfig {
    lng: number;
    lat: number;
    tileSize: 8 | 16 | 32; // 이 세가지 중에 하나만
}

declare function setupMap(config : MapConfig) : void

setupMap({lng: -73.938289, lat: 40.88381, tileSize: 16})



export {}