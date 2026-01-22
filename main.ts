for (let index = 0; index < 4; index++) {
    basic.showString("we will help you out")
}
basic.showLeds(`
    # . . . #
    . . # . .
    . # # # .
    . . # . .
    # . . . #
    `)
basic.showLeds(`
    . . # . .
    . . # . .
    # # # # #
    . . # . .
    . . # . .
    `)
music.play(music.stringPlayable("C5 A B G A F G E ", 100), music.PlaybackMode.UntilDone)
basic.showLeds(`
    # . . . #
    . . # . .
    . # # # .
    . . # . .
    # . . . .
    `)
basic.showLeds(`
    . . # . #
    . . # . .
    # # # # #
    . . # . .
    # . # . #
    `)
music.play(music.stringPlayable("C5 A B G A F G E ", 120), music.PlaybackMode.UntilDone)
basic.showLeds(`
    # . . . .
    . . # . .
    . # # # .
    . . # . .
    # . . . #
    `)
basic.showLeds(`
    # . # . #
    . . # . .
    # # # # #
    . . # . .
    # . # . .
    `)
music.play(music.stringPlayable("C5 A B G A F G E ", 120), music.PlaybackMode.UntilDone)
basic.forever(function () {
	
})
