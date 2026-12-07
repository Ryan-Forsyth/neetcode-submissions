class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     * Brute Force: O(n) + O(m) + O(n*m)
     */
    isValidSudoku(board: string[][]): boolean {
        const rowByValueMap: Map<string,boolean> = new Map()
        const colByValueMap: Map<string,boolean> = new Map()
        const squareByValueMap: Map<string, boolean> = new Map()

        for(let i=0;i<board.length;i++) {
            for(let j=0; j<board[i].length;j++){
                const value = board[i][j]
                if(value == ".")
                    continue
                const rowKey = `${value}_${i}`
                const colKey = `${value}_${j}`
                const squareKey = `${value}_${this.getSquareKey(i,j)}`
                
                if(rowByValueMap.get(rowKey) ?? false)
                    return false
                if(colByValueMap.get(colKey) ?? false)
                    return false
                if(squareByValueMap.get(squareKey) ?? false)
                    return false
                
                rowByValueMap.set(rowKey, true)
                colByValueMap.set(colKey, true)
                squareByValueMap.set(squareKey,true)

            }
        }
        return true
    }

    getSquareKey(row: number, col: number): string {
        return `${Math.trunc(row / 3)}_${Math.trunc(col / 3)}`
    }
}
