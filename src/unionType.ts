function padLeft(value: string, padding: any) {
    if (typeof padding === "number") {
        return Array(padding + 1).join(" ") + value
    }
    if (typeof padding === "string") {
        return padding + value
    }
    throw new Error('에러 발생')
}

console.log(padLeft("Hello World", 4))
console.log(padLeft("Hello World", "Hello TypeScript "))

interface Bird {
    fly(): void
    layEggs(): void
}

interface Fish {
    swim(): void
    layEggs(): void
}

declare function getSmallPet(): Fish | Bird // 둘 중 하나의 타입으로 반환

// let pet = getSmallPet() // 아직 구현이 정의되지 않았으므로 여기서 에러 발생
// pet.layEggs() // Fish와 Bird 모두 layEggs가 있으므로 사용 가능

//=========================================================

type NetworkLoadingState = {
    state: "loading"
}

type NetworkFailedState = {
    state: "failed"
    code: number
}

type NetworkSuccessState = {
    state: "success"
    response: {
        title: string
        duration: number
        summary: string
    }
}

type NetworkState = NetworkLoadingState | NetworkFailedState | NetworkSuccessState

function networkStatus(state: NetworkState): string {

    switch (state.state) {
        case "loading":
            return "Downloading..."
        case "failed": // 여기서는 NetworkState가 NetworkFailedState임을 추론할수 있기 때문에 code의 사용이 가능함
            return `Error ${state.code} downloading`
        case "success": // 여기서도 NetworkSuccessState를 추론할 수 있기 때문에 내부의 response를 사용 가능함
            return `Download ${state.response.title} - ${state.response.summary}`
    }

}

interface ErrorHandling {
    success: boolean
    error?: {message: string}
}

interface ArtworkData {
    artworks: {title: string} []
}

interface ArtistsData {
    artists: { name: string } [];
}

type ArtworkResponse = ArtworkData & ErrorHandling // 두 타입의 멤버 모두 가질수 있음
type ArtistsResponse = ArtistsData & ErrorHandling

const handleArtistResponse = (response: ArtistsResponse) => {
    if (response.error) {
        console.error(response.error.message)
        return;
    }

    console.log(response.artists)
}

class Person {
    constructor(public name: string) {
    }
}

interface Loggable {
    log(name: string): void
}

class ConsoleLog implements Loggable {
    log(name: string): void {
        console.log(`Hello, i'm ${name}`)
    }
}

function extend<First extends {}, Second extends {}>(
    first: First,
    second: Second
) : First & Second {

    const result : Partial<First & Second> = {}
    for (const prop in first) {
        if (first.hasOwnProperty(prop)) {
            (result as First)[prop] = first[prop]
        }
    }
    for (const prop in second) {
        if (second.hasOwnProperty(prop)) {
            (result as Second)[prop] = second[prop];
        }
    }
    return result as First & Second
}

const jim = extend(new Person("Jim"), ConsoleLog.prototype)
jim.log(jim.name);


export {}