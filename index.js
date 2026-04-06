const mineflayer = require('mineflayer')

function createBot() {
  const bot = mineflayer.createBot({
    host: 'teamTLG.aternos.me',
    port: 54063,
    username: 'itz_not_bot',
    version: false
  })

  bot.on('spawn', () => {
    console.log('Bot joined ✅')

    // Say message after joining
    setTimeout(() => {
      bot.chat('My bot created by "itachi uchiha"')
    }, 3000)

    // Jump every 5 seconds
    setInterval(() => {
      bot.setControlState('jump', true)
      setTimeout(() => bot.setControlState('jump', false), 500)
    }, 5000)

    // Crouch every 8 seconds
    setInterval(() => {
      bot.setControlState('sneak', true)
      setTimeout(() => bot.setControlState('sneak', false), 2000)
    }, 8000)
  })

  bot.on('end', () => {
    console.log("Disconnected! Reconnecting in 5 seconds...")
    setTimeout(createBot, 5000)
  })

  bot.on('error', err => console.log(err))
}

createBot()
