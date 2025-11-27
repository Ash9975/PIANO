var main = document.querySelector('#main')
const keyMap = [
    {
        keyChar: 'KeyA',
        audio: 'audio/a24.mp3'
    },
    {
        keyChar: 'KeyS',
        audio: 'audio/s29.mp3'
    },
    {
        keyChar: 'KeyD',
        audio: 'audio/d36.mp3'
    },
    {
        keyChar: 'KeyF',
        audio: 'audio/f41.mp3'
    },
    {
        keyChar: 'KeyG',
        audio: 'audio/g48.mp3'
    },
    {
        keyChar: 'KeyH',
        audio: 'audio/h53.mp3'
    },
    {
        keyChar: 'KeyJ',
        audio: 'audio/j60.mp3'
    },
    {
        keyChar: 'KeyK',
        audio: 'audio/k64.mp3'
    },
    {
        keyChar: 'KeyL',
        audio: 'audio/l.mp3'
    },
    {
        keyChar: 'KeyI',
        audio: 'audio/i65.mp3'
    },
    {
        keyChar: 'KeyO',
        audio: 'audio/o72.mp3'
    },
    {
        keyChar: 'KeyP',
        audio: 'audio/p77.mp3'
    },
    {
        keyChar: 'KeyQ',
        audio: 'audio/q79.mp3'
    },
    {
        keyChar: 'KeyW',
        audio: 'audio/w84.mp3'
    },
    {
        keyChar: 'KeyE',
        audio: 'audio/e96.mp3'
    }

];

document.body.addEventListener('keydown', function (dets) {
    const key = document.querySelector(`.white-key[data-key="${dets.code}"], .black-key[data-key="${dets.code}"]`)
    if (key) {
        key.classList.add("active");
    };
    keyMap.forEach(items => {

        if (dets.code == items.keyChar) {
            var aud = new Audio(items.audio)
            aud.play()
        }
    });

});

document.body.addEventListener('keyup', function (dets) {
    const key = document.querySelector(`.white-key[data-key="${dets.code}"], .black-key[data-key="${dets.code}"]`)
    if (key) {
        key.classList.remove("active");
    }
});
