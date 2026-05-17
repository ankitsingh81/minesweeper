import { useEffect, useState } from "react";
import "./mainBoard.css"
import cellsCalculation, { blankReveals } from "../calculation.js";
import ScoreBoard from "../scoreBoard/scoreBoard";
import ResultModal from "../resultModal/resultModal"

function MainBoard() {
    const [cells, setCells] = useState(null);
    const [reset, setReset] = useState(0);
    const [timer, setTimer] = useState(0);
    const [timerId, setTimerId] = useState(0);
    const [timerFlag, setTimerFlag] = useState(true);
    const [flagCounter, setFlagCounter] = useState(10);
    const [revealedCounter, setRevealedCounter] = useState(54);

    useEffect(() => {
        setCells(cellsCalculation());
        closeTimer();
        setTimer(0);
        setTimerFlag(true)
        setRevealedCounter(54)
        setFlagCounter(10)

    }, [reset]);

    useEffect(() => {
        if (revealedCounter == 0) {
            closeTimer();
            resultModal();
        }

    }, [revealedCounter]);

    const startTimer = () => {
        setTimerId(setInterval(() => {
            setTimer((previous) => previous + 1);
        }, 1000))
    }
    const closeTimer = () => {
        clearInterval(timerId);
    }

    const formatTime = (timeInSeconds) => {
        const pad = (num) => (num < 10 ? `0${num}` : num);
        const hours = Math.floor(timeInSeconds / 3600);
        const minutes = Math.floor((timeInSeconds % 3600) / 60);
        const seconds = timeInSeconds % 60;
        return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
    };


    const resultModal = () => {
        clearInterval(timerId);
        document.getElementById('modalbtn').click();
    }


    const leftClickHandle = (e, i, j) => {
        if (timerFlag && !(cells[i][j].value === "X")) {
            setTimerFlag(false);
            startTimer();
        }

        let newobj = JSON.parse(JSON.stringify(cells))

        if (cells[i][j].value === "X" && !cells[i][j].flag) {
            newobj.map((ele) => ele.map((obj) => {
                if (obj.value === "X") {
                    obj.revealed = true;
                }
            }))

            setCells(newobj);
            setTimeout(() => { resultModal() }, 500);
        }
        else if (!cells[i][j].flag && !newobj[i][j].revealed) {
            newobj[i][j].revealed = true;
            if (revealedCounter > 0) {
                setRevealedCounter(revealedCounter - 1)
            }
            setCells(newobj);
        }
        if (cells[i][j].value === 0 && !cells[i][j].revealed) {
            let arr = blankReveals(revealedCounter, cells, i, j)
            setCells(arr[0]);
            setRevealedCounter(arr[1] - 1);
        }
    }

    const rightClickHandle = (e, i, j) => {
        e.preventDefault();

        if (timerFlag) {
            setTimerFlag(false);
            startTimer();
        }

        let newobj = JSON.parse(JSON.stringify(cells));

        if (!newobj[i][j].flag && !newobj[i][j].revealed) {
            newobj[i][j].flag = true;
            setCells(newobj);
            setFlagCounter(flagCounter - 1);
        }
        else if (newobj[i][j].flag && !newobj[i][j].revealed) {
            newobj[i][j].flag = false;
            setFlagCounter(flagCounter + 1);
            setCells(newobj);
        }
    }

    const styleFun = (obj) => obj.revealed ? (obj.value === "X") ? "col-1 block revealed minesColor" : "col-1 block revealed" : obj.flag ? "col-1 block box2 flagColor" : "col-1 block box2";
    const valueFun = (obj) => obj.revealed ? (obj.value === 0 ? "" : obj.value === "X" ? "💥" : obj.value) : obj.flag ? "🚩" : "";

    return <>
        <div className="container MainContainer">
            <div className="container gamecontainer">
                <ScoreBoard flagCounter={flagCounter} setReset={setReset} reset={reset} formatTime={formatTime} timer={timer} />
                {!cells ? <h1>Loading</h1> : cells.map((ele, i) => {
                    return (<div key={i} className="row justify-content-evenly blocksRow">
                        {ele.map((obj, j) => {
                            return (<div key={j} className={styleFun(obj)}
                                onContextMenu={(e) => { rightClickHandle(e, obj.x, obj.y) }}
                                onClick={(e) => { leftClickHandle(e, obj.x, obj.y) }}>
                                {valueFun(obj)}
                            </div>)
                        })}

                    </div>)
                })}
            </div>
        </div>

        {/* _______________________________modal______________________________ */}
        <ResultModal revealedCounter={revealedCounter} formatTime={formatTime} timer={timer} setReset={setReset} reset={reset} />
    </>
}

export default MainBoard;