# 🍅 Tomato Timer

A tiny tomato that sits on your desktop and studies with you. It's a pomodoro timer and a little desktop companion in one.
<img width="514" height="389" alt="image" src="https://github.com/user-attachments/assets/3537562b-9db9-4b6b-9558-ba1bf9ea9690" />


## What it does

- **Focus and break timer** (25 / 5 / 15 minutes by default, and you can change them)
- **A tomato with moods:** it blinks, gets sad when you pause, and celebrates when you finish
- **Harvest basket:** collect a tomato for every focus session you complete
- **Study hours** by month and all time, saved on your computer
- **Music:** play your own songs, or soft rain if you have none
- **Stays on top** of your other windows
- **Resizable** from 50% to 200%

## Controls

| Action | How |
| --- | --- |
| Move | Drag the tomato |
| Bigger / smaller | **+** / **−** buttons, or Ctrl + / Ctrl − |
| Normal size | Ctrl 0 |
| Settings and study hours | **⚙ More** |
| Close | **✕** |

## Run it from the code

You need [Node.js](https://nodejs.org).

```
npm install
npm start
```

## Build a Windows .exe

```
npx electron-builder@latest --win portable
```

The file appears in the `dist` folder.

Built with Electron.
