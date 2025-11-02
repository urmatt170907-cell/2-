// const button = document.guerySelector("#btn");
//
// button.addEventListener("click", (e) => {
//     console.log("clicked");
// })

// const buttons = document.querySelectorAll("button");
//
// for (button of buttons) {
//     button.addEventListener("click", (event) => {
//        document.body.style.backgroundColor = event.target.innerText
//    });
// }
//
// const buttonElem = document.querySelector("#increment#decrement");
//
// buttonElem.addEventListener("click", () => {
//     console.log("Clicked");
// });

                                // 1
// let count = 0;
//
// const valueElem = document.getElementById("value");
// const incrementBtn = document.getElementById("increment");
// const decrementBtn = document.getElementById("decrement");
// const resetBtn = document.getElementById("reset");
//
// incrementBtn.addEventListener("click", () => {
//     count++;
//     valueElem.textContent = count;
//     valueElem.style.color = "green";
// });
//
// decrementBtn.addEventListener("click", () => {
//     if (count > 0) {
//         count--;
//         valueElem.textContent = count;
//         valueElem.style.color = "red";
//     }
// });
//
// resetBtn.addEventListener("click", () => {
//     count = 0;
//     valueElem.textContent = count;
// });

//                                     2
// const box = document.getElementById('box');
// const coordsOverlay = document.getElementById('coordsOverlay');
// const relEl = document.getElementById('rel');
// const clientEl = document.getElementById('client');
// const pageEl = document.getElementById('page');
// const dot = document.getElementById('cursorDot');
//
// function onPointerMove(evt) {
//     const rect = box.getBoundingClientRect();
//
//     const x = evt.clientX - rect.left;
//     const y = evt.clientY - rect.top;
//
//     const clampedX = Math.max(0, Math.min(Math.round(x), Math.round(rect.width)));
//     const clampedY = Math.max(0, Math.min(Math.round(y), Math.round(rect.height)));
//
//     coordsOverlay.textContent = `x: ${clampedX} , y: ${clampedY}`;
//     relEl.textContent = `${clampedX}px, ${clampedY}px`;
//     clientEl.textContent = `${evt.clientX}px, ${evt.clientY}px`;
//     pageEl.textContent = `${evt.pageX}px, ${evt.pageY}px`;
//
//     dot.style.left = `${clampedX}px`;
//     dot.style.top = `${clampedY}px`;
//     dot.style.display = 'block';
// }
//
// function onPointerLeave() {
//     dot.style.display = 'none';
//     coordsOverlay.textContent = 'x: — , y: —';
//     relEl.textContent = '—';
//     clientEl.textContent = '—';
//     pageEl.textContent = '—';
// }
//
// box.addEventListener('pointermove', onPointerMove);
// box.addEventListener('pointerleave', onPointerLeave);
// box.addEventListener('pointercancel', onPointerLeave);
// box.addEventListener('pointerdown', (e) => {
//     // чтобы тач сработал плавно — захватим указатель
//     box.setPointerCapture(e.pointerId);
// });
// box.addEventListener('pointerup', (e) => {
//     try { box.releasePointerCapture(e.pointerId); } catch (err) {}
// });



const input = document.getElementById('colorInput');
const swatch = document.getElementById('swatch');
const msg = document.getElementById('msg');


function isValidCssColor(value) {
    if (!value) return false;
    const v = value.trim();
    const tester = document.createElement('div');
    tester.style.backgroundColor = '';
    tester.style.backgroundColor = v;
    return tester.style.backgroundColor !== '';
}

input.addEventListener('input', (e) => {
    const val = e.target.value;

    if (isValidCssColor(val)) {
        document.body.style.backgroundColor = val.trim();
        swatch.style.backgroundColor = val.trim();
        msg.textContent = `Цвет применён: "${val.trim()}"`;
    } else {
        if (val.trim() === '') {
            document.body.style.backgroundColor = 'white';
            swatch.style.backgroundColor = '#fff';
            msg.textContent = 'Фон белый (введите корректный цвет)';
        } else {
            document.body.style.backgroundColor = 'white';
            swatch.style.backgroundColor = '#fff';
            msg.textContent = `Неверный цвет: "${val.trim()}" — фон остаётся белым`;
        }
    }
});

input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        input.blur();
    }
});