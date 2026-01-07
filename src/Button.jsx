function doSomething(){
    console.log("btn is clicked");
};

export default function Button() {
    return <button onClick={doSomething}>click me</button>
}