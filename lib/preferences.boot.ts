export const LANG_KEY = "koktem-lang";
export const A11Y_KEY = "koktem-a11y";

/**
 * Выполняется в <head> до первой отрисовки: применяет настройки доступности,
 * а при сохранённом русском языке придерживает показ, чтобы не мелькнул казахский текст.
 */
export const bootScript = `(function(){var h=document.documentElement;try{
if(localStorage.getItem("${LANG_KEY}")==="ru"){h.lang="ru";h.dataset.pending="";setTimeout(function(){delete h.dataset.pending},2500)}
var a=JSON.parse(localStorage.getItem("${A11Y_KEY}")||"null");if(a){
if([125,150,200].indexOf(a.text)>-1){h.style.setProperty("--ts",a.text/100);h.dataset.text=a.text}
if(/^(bw|wb|blue)$/.test(a.scheme))h.dataset.scheme=a.scheme;
if(a.line===1||a.line===2)h.dataset.line=a.line;if(a.letter===1||a.letter===2)h.dataset.letter=a.letter;
if(/^(gray|hidden)$/.test(a.images))h.dataset.images=a.images;if(a.motion===false)h.dataset.motion="off"}}catch(e){}})()`;
