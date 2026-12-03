
function renderTextElement(text, classname) {
    var elements = text.split(" ").map((t, ind) => (
        <div className={classname + "-" + ind} key={ind}>{t}</div>
    ))
    return elements;
}

export {
    renderTextElement
};