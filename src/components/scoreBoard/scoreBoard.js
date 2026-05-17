import "./scoreBoard.css"

function ScoreBoard({ flagCounter, setReset, reset, timer, formatTime }) {

    return (<div className="row">
        <div className="col-4"><h3>🚩{flagCounter}</h3></div>
        <div className="col-4"> <div className="btn btn-danger resetbtn" onClick={() => { setReset(reset + 1) }}>Reset</div></div>
        <div className="col-4"><h3 className="timeH3">{formatTime(timer)}</h3></div>
    </div>);

}
export default ScoreBoard;