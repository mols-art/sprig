
/* 
@title: Bug in a Maze
@description: A simple game about a bug creature stuck in a maze.
@author: mols-art
@tags: []
@addedOn: 2026-07-14
*/

    const player = "p"
    const wall = "w"
    const coin = "c"
    const finishLine = "f"
    const key = "k"
    const lock = "l"

    let total_coins = 0

setLegend(
	[ player, bitmap`
................
................
................
................
................
................
................
......LLL.......
......3L3.LL....
....LLLLLLL.....
....L.L1L.......
......LLL.......
......LLL.......
......L.L.......
.....LL.LL......
................` ],
  [ wall, bitmap`
D44444444444444D
4444D44444444444
D4DDDDDDDD4DDDD4
DDD4DDDDDDDDDDDD
DDDDDDD4DDDDDDDD
DDDDDDDDDDDDDDDD
DDDDDDDDDDDDDDDD
DDDDDDDDDDDDDDDD
DDDDDDDDDDDDDDDD
DDDDDDDDDDDDDDDD
DDDDDDDDDDDDDDDD
DDDDDDDDDDDDDDDD
DDDDDDDDDDDDDDDD
DDDDDDDDDDDDDDDD
DDDDDDDDDDDDDDDD
DDDDDDDDDDDDDDDD`],
  [coin, bitmap`
................
................
................
................
................
................
................
.......66.......
......6666......
.....666666.....
.....666666.....
.....666666.....
.....666666.....
......6666......
.......66.......
................`],
  [finishLine, bitmap`
................
..CCCCCCCCCCCCC.
..CCCCCCCCCCCCC.
..CCCCCCCCCCCCC.
..CCCCCCCCCCCCC.
..CCCCCCCCCCCCC.
..CCCCCCCCCCCCC.
..CCCCCCCCCCFFF.
..CCCCCCCCCCF6F.
..CCCCCCCCCCFFF.
..CCCCCCCCCCCCC.
..CCCCCCCCCCCCC.
..CCCCCCCCCCCCC.
..CCCCCCCCCCCCC.
..CCCCCCCCCCCCC.
..CCCCCCCCCCCCC.`],
  [key, bitmap`
................
................
................
................
................
.....66666......
.....66.66......
.....66.66......
.....66666......
.......6........
.......6........
.......666......
.......6........
.......6........
.......666......
................`],
  [lock, bitmap`
................
................
................
...LLLLLLLLL....
...L.......L....
...L.......L....
...L.......L....
...LL......L....
...LLLLLLLLL....
...LLLLLLLLL....
...LLLL1LLLL....
...LLLL11LLL....
...LLLL1LLLL....
...LLLL1LLLL....
...LLLLLLLLL....
...LLLLLLLLL....`]
)

setSolids([player, wall])

let level = 0
const levels = [
	map`
wwwwwwwwwwwwwww
w..........wc.w
w.wwwwc....w..w
w.ww..wwwwcw...
w..wc...cww..w.
ww.www.www..ww.
.....w.c...ww..
.www.wwwwww...w
.wcw..........w
.w.wwwwww.www.w
pw......w.wc..w
ww........w.wfw`, map`
.........wwwf..
.....cww...wwwl
.wwwwww.w.wccw.
..w....cw.ww.w.
.wk..wwww..w.w.
.www......cw.w.
.wcw.wwwwwww.w.
.w.w...wwww....
.w.www......ww.
pw.....wwwwwwc.`, map`
.wwwww...w...............
.w.....w.w.wwwwww.wwwwwwc
.w...ww..w......w......w.
..cwww..wcwwwww.wwwwww.w.
.www...ww.....w.w....w.w.
...w.wwwwwwww.w.w.ww.w.w.
..cw.w..w.....w...w.cw.w.
.www.w.......ww..ww.ww.w.
.w...w.wwwww.wc..w...w.w.
.wc..w.wc....wwwww.w.wkw.
.ww....wwwww.ww...cw..w..
.cw.ww.....w.ww.wwwwwwww.
www.www....w.ww....wc.fw.
....wcwwww.w..wwww.w.www.
pwwww......w.......w..l..`,
  map`
.........w...........w.wc
.........w.wwwwww..ccw.w.
..wwwwww.w.......wwwww.w.
..w...ww.w..wwww...w...w.
wlw.w.ww.w..w..www.w.....
wcw.wcww.w..w..........w.
wfw..w...wk.w.www.wwww.w.
www..w.w.wwww.w.ww...w.w.
.ww..w.w......w.wcw.cw.w.
.www.w.w.www....w.w.ww.w.
...w.w.w.w.www..w.w....w.
.wcw.wcw.w..ww..w.w.ww.w.
.www.www.w..cw..w.w..ww..
.........w.www..w.ww.wcc.
pwwwwwwwww......w....wcww`
]

setMap(levels[level])

setPushables({
	[ player ]: []
})

onInput("s", () => {
	getFirst(player).y += 1
})
onInput("a", () => {
	getFirst(player).x -= 1
})
onInput("d", () => {
	getFirst(player).x += 1
})
onInput("w", () => {
	getFirst(player).y -= 1
})
onInput("j", () => {
	setMap(levels[level])
});

afterInput(() => {
    const touchingFinish = tilesWith(finishLine, player).length > 0
    const touchingKey = tilesWith(key, player).length > 0
    const touchingCoin = tilesWith(coin, player)

    if (touchingFinish) {
    if (level + 1 < levels.length) {
        level++
        setMap(levels[level])
        return
    } else {
        // end screen or restart
        addText("You win!", { y: 4, color: color`6`})
        addText("Total coins: " + total_coins, { y: 6, color: color`6` })
        return
    }
}
    if (touchingKey) {
      getFirst(lock).remove();
      getFirst(key).remove();
}
   if (touchingCoin.length > 0) {
    touchingCoin.forEach(tile => {
        const x = tile[0].x
        const y = tile[0].y

        clearTile(x, y)
        addSprite(x, y, player)
    })

    total_coins += touchingCoin.length
}

})

