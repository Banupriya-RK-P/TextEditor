const bold_icon = document.querySelector("#bold_icon")
const italic_icon= document.querySelector("#italic_icon")
const underline_icon = document.querySelector("#underline_icon")
const text_icon = document.querySelector("#text_icon")
const find_text = document.querySelector("#find_text")
const search_icon = document.querySelector(".search_icon")
const textarea_holder = document.querySelector("#textarea_holder")

function applyFormat(tag) {
    const selection = window.getSelection()
    if(!selection.rangeCount)return

    const range = selection.getRangeAt(0)

    if(range.collapsed)return

    const selected_content = range.extractContents()

    const element = document.createElement(tag)

    element.appendChild(selected_content)

    range.insertNode(element)

    selection.removeAllRanges()
}
bold_icon.addEventListener("click",()=>applyFormat("b"))
italic_icon.addEventListener("click",()=>applyFormat("i"))
underline_icon.addEventListener("click",()=>applyFormat("u"))

text_icon.addEventListener("click",function(){
    const selection = window.getSelection()
    if(!selection.rangeCount)return

    const range = selection.getRangeAt(0)

    if(range.collapsed)return

    const selected_content = range.toString() 
    let changedText;
    if(selected_content===selected_content.toLowerCase())
    {
        changedText = selected_content.toUpperCase()
    }
    else{
        changedText = selected_content.toLowerCase()
    }
    range.deleteContents()

    range.insertNode(document.createTextNode(changedText))

    selection.removeAllRanges()
})

// Remove all highlights (SAFE WAY)
function removeHighlights() {
    const highlights = textarea_holder.querySelectorAll("span.highlight");

    highlights.forEach(span => {
        const parent = span.parentNode;

        // Replace span with plain text
        parent.replaceChild(document.createTextNode(span.textContent), span);

        // Merge text nodes (important)
        parent.normalize();
    });
}


// FIND BUTTON
find_text.addEventListener("click", () => {

    const search_text = search_icon.value.trim();

    // Step 1: remove old highlights
    removeHighlights();

    // Step 2: if empty → stop
    if (search_text === "") return;

    const walker = document.createTreeWalker(
        textarea_holder,
        NodeFilter.SHOW_TEXT,
        null,
        false
    );

    const regex = new RegExp(search_text, "gi");

    let node;

    while (node = walker.nextNode()) {

        if (node.nodeValue.match(regex)) {

            const span = document.createElement("span");
            span.className = "highlight";

            const matchedText = node.nodeValue.replace(
                regex,
                match => `<span class="highlight">${match}</span>`
            );

            const temp = document.createElement("div");
            temp.innerHTML = matchedText;

            node.replaceWith(...temp.childNodes);
        }
    }
});


// AUTO REMOVE when input is cleared
search_icon.addEventListener("input", () => {
    if (search_icon.value.trim() === "") {
        removeHighlights();
    }
});

