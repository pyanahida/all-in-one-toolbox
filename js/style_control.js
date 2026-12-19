export function ctrl() {

function resize(x) {
    x.style.height = 'auto';
    x.style.height = x.scrollHeight + 'px';
}

document.querySelectorAll('textarea.ipt').forEach(ta => {
    ta.addEventListener('input', () => { resize(ta); });
    resize(ta);
});

}