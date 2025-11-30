import { useDispatch, useSelector } from "react-redux";
import { setDisplay } from "../store/displaySlice.js";
import { set1, set2, keyTriggers } from "../data/soundData.js";
import { useEffect } from "react";
import './DrumMachine.css';



function DrumPad({ id, keyTrigger, sound, setDisplay }) {
    
    const playSound = () => {
        const audio = document.getElementById(keyTrigger);
        audio.currentTime = 0;
        audio.play();
        setDisplay(id);
    };

    return (
        <button className="drum-pad bg-dark text-white" id={id} onClick={playSound}>
            {keyTrigger}
            <audio className="clip" id={keyTrigger} src={sound}></audio>
        </button>
    );
}

function DrumMachine() {
    const dispatch = useDispatch();
    const display = useSelector(state => state.display);
    const soundSet = useSelector(state => state.soundSet.soundState);

    const handleSetDisplay = (text) => {
        dispatch(setDisplay(text));
    };

    const playSoundByKey = (key) => {
        const set = soundSet === "1" ? set1 : set2;
        const index = keyTriggers.indexOf(key.toUpperCase());
        if (index !== -1) {
            const soundObj = set[index];
            const audio = document.getElementById(key.toUpperCase());
            if (audio) {
                audio.currentTime = 0;
                audio.play();
                handleSetDisplay(soundObj.id);
            }
        }
    };

    useEffect(() => {
        const handleKeyDown = (event) => {
            playSoundByKey(event.key);
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [soundSet]);

    return (
       <div id ="drum-machine">
            <div id="buttons-container">
                {(soundSet === "1" ? set1 : set2).map((soundObj, index) => (
                    <DrumPad
                        key={soundObj.id}
                        id={soundObj.id}
                        keyTrigger={keyTriggers[index]}
                        sound={soundObj.sound}
                        setDisplay={handleSetDisplay}
                    />
                ))}
            </div>
            <div id="display-container">
                <div id="display" className="bg-dark text-white p-3 rounded">
                    {display || "Play a sound"}
                </div>
                 <button
                    id="switch-sound-set"
                    className="btn btn-primary w-100"
                    onClick={() => dispatch({ type: "soundSet/setSoundSet" })}
                >Switch Sound Set</button>
            </div>
       </div>
    );
}

export default DrumMachine;
