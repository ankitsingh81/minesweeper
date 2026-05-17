function ResultModal({cellCounter,formatTime,timer,setReset,reset}) {
    return <>
        <div id="modalbtn" data-bs-toggle="modal" data-bs-target="#staticBackdrop"></div>
        <div className="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
            <div className="modal-dialog">
                <div className="modal-content p-4">
                    <div className="justify-content-center m-auto">
                        <div className="emoji text-center">{(cellCounter == 0) ? "😍" : "😣"}</div>
                        <h1 className="modal-title fs-5 youwon" id="staticBackdropLabel">{(cellCounter == 0) ? "You Won" : "Better Luck Next Time!"}</h1>
                    </div>
                    <div className="modal-body d-flex justify-content-center">
                        <span className="timeTitle"> Time </span> <span className="wonTime">{formatTime(timer)}</span>
                    </div>
                    <div className="modal-footer justify-content-center">
                        <button type="button" onClick={() => { setReset(reset + 1) }} className="btn btn-warning fw-bold " data-bs-dismiss="modal">Play Again </button>
                    </div>
                </div>
            </div>          
        </div>
    </>

        
}
export default ResultModal;