export default () => {
    let r = 8;
    let c = 8;

    let cells = [];

    for (let i = 0; i < r; i++) {
        let subCol = [];
        for (let j = 0; j < c; j++) {
            subCol.push({
                value: 0,
                revealed: false,
                flagged: false,
                x: i,
                y: j,
            });
        }
        cells.push(subCol);
    }
    // --------------------------------------------------

    let mines = 10;
    let minesCount = 0;
    while (minesCount < mines) {
        let x = Math.floor(Math.random() * 8);
        let y = Math.floor(Math.random() * 8);
        if (cells[x][y].value === 0) {
            cells[x][y].value = "X";
            minesCount++;
        }
    }
    // ----------------------------------------------
    for (let i = 0; i < cells.length; i++) {
        for (let j = 0; j < cells[i].length; j++) {

            if (cells[i][j].value === "X") {

                if ((i - 1 >= 0 && j - 1 >= 0) && cells[i - 1][j - 1].value !== "X") {
                    cells[i - 1][j - 1].value = cells[i - 1][j - 1].value + 1;

                }

                if ((i - 1 >= 0) && cells[i - 1][j].value !== "X") {
                    cells[i - 1][j].value = cells[i - 1][j].value + 1;

                }

                if ((i - 1 >= 0 && j + 1 < cells[j].length) && cells[i - 1][j + 1].value !== "X") {
                    cells[i - 1][j + 1].value = cells[i - 1][j + 1].value + 1;

                }

                // -----------------------------------------------------
                if ((j - 1 >= 0) && cells[i][j - 1].value !== "X") {
                    cells[i][j - 1].value = cells[i][j - 1].value + 1;

                }
                if ((j + 1 < cells[j].length) && cells[i][j + 1].value !== "X") {
                    cells[i][j + 1].value = cells[i][j + 1].value + 1;

                }

                // -------------------------------------------------
                if (((i + 1 < cells[i].length) && (j - 1 >= 0)) && cells[i + 1][j - 1].value !== "X") {
                    cells[i + 1][j - 1].value = cells[i + 1][j - 1].value + 1;

                }
                if ((i + 1 < cells[i].length) && cells[i + 1][j].value !== "X") {
                    cells[i + 1][j].value = cells[i + 1][j].value + 1;

                }
                if (((i + 1 < cells[i].length) && (j + 1 < cells[j].length)) && cells[i + 1][j + 1].value !== "X") {
                    cells[i + 1][j + 1].value = cells[i + 1][j + 1].value + 1;

                }
            }
        }
    }
    // ----------------- for Console printing-----------------------------

    for (let i = 0; i < cells.length; i++) {
        let str = "";
        for (let j = 0; j < cells[i].length; j++) {
            str += cells[i][j].value + "  ";
        }
        console.log(str)
        console.log("-----------------------------------------")
    }

    return cells;
}

// -------------------------------reveals------------------------------

export const blankReveals = (revealedCounter, newCell, x, y) => {
    newCell[x][y].revealed = true;

    //  (0,0)-----------------------------------------------
    if ((x - 1 >= 0 && y - 1 >= 0) && (newCell[x - 1][y - 1].value > 0) && !(newCell[x - 1][y - 1].revealed)) {
        newCell[x - 1][y - 1].revealed = true;
        revealedCounter--;

    }
    else if ((x - 1 >= 0 && y - 1 >= 0) && (newCell[x - 1][y - 1].value === 0) && !(newCell[x - 1][y - 1].revealed)) {
        newCell[x - 1][y - 1].revealed = true;
        revealedCounter--;
        let arr = blankReveals(revealedCounter, newCell, x - 1, y - 1);
        newCell = arr[0];
        revealedCounter = arr[1];
    }

    // //  (0,1)-----------------------------------------------

    if ((x - 1 >= 0) && (newCell[x - 1][y].value > 0) && !(newCell[x - 1][y].revealed)) {
        newCell[x - 1][y].revealed = true;
        revealedCounter--;
    }
    else if ((x - 1 >= 0) && (newCell[x - 1][y].value == 0) && !(newCell[x - 1][y].revealed)) {
        newCell[x - 1][y].revealed = true;
        revealedCounter--;
        let arr = blankReveals(revealedCounter, newCell, x - 1, y);
        newCell = arr[0];
        revealedCounter = arr[1];
    }

    // //  (0,2)-----------------------------------------------

    if ((x - 1 >= 0 && y + 1 < 8) && (newCell[x - 1][y + 1].value > 0) && !(newCell[x - 1][y + 1].revealed)) {
        newCell[x - 1][y + 1].revealed = true;
        revealedCounter--;
    }
    else if ((x - 1 >= 0 && y + 1 < 8) && (newCell[x - 1][y + 1].value == 0) && !(newCell[x - 1][y + 1].revealed)) {
        newCell[x - 1][y + 1].revealed = true;
        revealedCounter--;
        let arr = blankReveals(revealedCounter, newCell, x - 1, y + 1);
        newCell = arr[0];
        revealedCounter = arr[1];
    }

    // //  (1,0)-----------------------------------------------
    if ((y - 1 >= 0) && (newCell[x][y - 1].value > 0) && !(newCell[x][y - 1].revealed)) {
        newCell[x][y - 1].revealed = true;
        revealedCounter--;
    }
    else if ((y - 1 >= 0) && (newCell[x][y - 1].value == 0) && !(newCell[x][y - 1].revealed)) {
        newCell[x][y - 1].revealed = true;
        revealedCounter--;
        let arr = blankReveals(revealedCounter, newCell, x, y - 1);
        newCell = arr[0];
        revealedCounter = arr[1];
    }
    // //  (1,2)-----------------------------------------------
    if ((y + 1 < 8) && (newCell[x][y + 1].value > 0) && !(newCell[x][y + 1].revealed)) {

        newCell[x][y + 1].revealed = true;
        revealedCounter--;
    }
    else if ((y + 1 < 8) && (newCell[x][y + 1].value == 0) && !(newCell[x][y + 1].revealed)) {

        newCell[x][y + 1].revealed = true;
        revealedCounter--;
        let arr = blankReveals(revealedCounter, newCell, x, y + 1);
        newCell = arr[0];
        revealedCounter = arr[1];
    }
    // //  (2,0)-----------------------------------------------
    if ((x + 1 < 8 && y - 1 >= 0) && (newCell[x + 1][y - 1].value > 0) && !(newCell[x + 1][y - 1].revealed)) {

        newCell[x + 1][y - 1].revealed = true;
        revealedCounter--;
    }
    else if ((x + 1 < 8 && y - 1 >= 0) && (newCell[x + 1][y - 1].value == 0) && !(newCell[x + 1][y - 1].revealed)) {

        newCell[x + 1][y - 1].revealed = true;
        revealedCounter--;
        let arr = blankReveals(revealedCounter, newCell, x + 1, y - 1);
        newCell = arr[0];
        revealedCounter = arr[1];
    }

    // //  (2,1)-----------------------------------------------

    if ((x + 1 < 8) && (newCell[x + 1][y].value > 0) && !(newCell[x + 1][y].revealed)) {

        newCell[x + 1][y].revealed = true;
        revealedCounter--;
    }
    else if ((x + 1 < 8 && y - 1 >= 0) && (newCell[x + 1][y].value == 0) && !(newCell[x + 1][y].revealed)) {

        newCell[x + 1][y].revealed = true;
        revealedCounter--;
        let arr = blankReveals(revealedCounter, newCell, x + 1, y);
        newCell = arr[0];
        revealedCounter = arr[1];
    }

    // //  (2,2)-----------------------------------------------

    if ((x + 1 < 8 && y + 1 < 8) && (newCell[x + 1][y + 1].value > 0) && !(newCell[x + 1][y + 1].revealed)) {

        newCell[x + 1][y + 1].revealed = true;
        revealedCounter--;
    }
    else if ((x + 1 < 8 && y + 1 < 8) && (newCell[x + 1][y + 1].value == 0) && !(newCell[x + 1][y + 1].revealed)) {

        newCell[x + 1][y + 1].revealed = true;
        revealedCounter--;
        let arr = blankReveals(revealedCounter, newCell, x + 1, y + 1);
        newCell = arr[0];
        revealedCounter = arr[1];
    }

    return [newCell, revealedCounter];

}
// --------------------------------------------------------------------


