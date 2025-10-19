"use strict"

function getElementWidth(content, padding, border) { 
    const contentWidth = parseFloat(content);
    const paddingWidth = parseFloat(padding);
    const borderWidth = parseFloat(border);

    const tottalWidth = contentWidth + (paddingWidth * 2) + (borderWidth * 2);
    return tottalWidth;
} 

console.log(getElementWidth("50px", "8px", "4px"));
console.log(getElementWidth("60px", "12px", "8.5px"));
console.log(getElementWidth("200px", "0px", "0px"));