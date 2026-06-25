// A very basic mapping using ONLY alphabets (a-z)
let basicMap = {
    'a': 'C3', 'b': 'C#3', 'c': 'D3', 'd': 'D#3', 'e': 'E3', 
    'f': 'F3', 'g': 'F#3', 'h': 'G3', 'i': 'G#3', 'j': 'A3', 
    'k': 'A#3', 'l': 'B3', 'm': 'C4', 'n': 'C#4', 'o': 'D4', 
    'p': 'D#4', 'q': 'E4', 'r': 'F4', 's': 'F#4', 't': 'G4', 
    'u': 'G#4', 'v': 'A4', 'w': 'A#4', 'x': 'B4', 'y': 'C5', 
    'z': 'C3' 
};

// Basic function to get the correct audio file (sharp to flat)
function getAudioFileName(note) {
    if (note == 'C#3') { return 'Db3'; }
    if (note == 'D#3') { return 'Eb3'; }
    if (note == 'F#3') { return 'Gb3'; }
    if (note == 'G#3') { return 'Ab3'; }
    if (note == 'A#3') { return 'Bb3'; }
    if (note == 'C#4') { return 'Db4'; }
    if (note == 'D#4') { return 'Eb4'; }
    if (note == 'F#4') { return 'Gb4'; }
    if (note == 'G#4') { return 'Ab4'; }
    if (note == 'A#4') { return 'Bb4'; }
    return note;
}

// Basic function to check if it is a black key
function isBlackKey(note) {
    if (note == 'C#3' || note == 'D#3' || note == 'F#3' || note == 'G#3' || note == 'A#3' ||
        note == 'C#4' || note == 'D#4' || note == 'F#4' || note == 'G#4' || note == 'A#4') {
        return true;
    }
    return false;
}

// Keydown event
document.addEventListener('keydown', (e) => {
    let key = e.key.toLowerCase();
    let note = basicMap[key];
    
    if (note != undefined) {
        console.log("key pressed", key);
        
        let fileName = getAudioFileName(note);
        let a = new Audio("./audio/" + fileName + ".mp3");
        
        a.play().then(() => {
            console.log('sound played!');
        });
        
        // Find the key on the screen and press it down
        let spans = document.getElementsByTagName("span");
        for (let i = 0; i < spans.length; i++) {
            if (spans[i].innerHTML == note) {
                let keyDiv = spans[i].parentElement;
                
                keyDiv.style.transform = "translateY(4px)";
                keyDiv.style.borderBottomWidth = "4px";
                
                if (isBlackKey(note) == false) {
                    keyDiv.style.backgroundColor = "#e8e8e0";
                }
            }
        }
    }
});

// Keyup event
document.addEventListener('keyup', (e) => {
    let key = e.key.toLowerCase();
    let note = basicMap[key];
    
    if (note != undefined) {
        // Find the key on the screen and release it
        let spans = document.getElementsByTagName("span");
        for (let i = 0; i < spans.length; i++) {
            if (spans[i].innerHTML == note) {
                let keyDiv = spans[i].parentElement;
                
                // Empty string removes the inline style, going back to your default CSS
                keyDiv.style.transform = "";
                keyDiv.style.borderBottomWidth = "";
                
                if (isBlackKey(note) == false) {
                    keyDiv.style.backgroundColor = "";
                }
            }
        }
    }
});


