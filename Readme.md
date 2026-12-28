# plugUnplugReminder Node Package

## Installation

This package provides an Executable Command

So You will have to install this package globally to be able to use this Package.

```bash
npm install -g plugunplugreminder
```

**or**

To Execute Immediately

```sh
npx plugunplugreminder
```

### How to Use

Install this Globally then run this command and let it run in the Background and it will let you know to **Plug** or **Unplug** your Device

```sh
pur
```

### If you want to it run when your Device Boots follow the following steps

- Create a `pur.sh` file paste this code inside

```
#!/bin/bash

# Run the plugUnplugReminder command
pur
```

- Now paste the `pur.sh` file in the startup folder

For Windows

- Make Sure Git Bash is installed or any other Terminal which can execute Bash Code
- Make sure when you open the `pur.sh` file it **executes** instead of being opened in a text editor
- To execute the **sh** file when clicked use the `Open With` option and open with `Bash.exe` then select **always**
- Now add the **Startup Folder** path in Environment Variables

So now every time you start your windows laptop this will work.

#### Save yourself the hassle above and use [Pure Battery Add On](https://apps.microsoft.com/detail/9n3hdtncf6z8?hl=en-US&gl=US) by Medha Chaitanya

_I don't have a Mac Device so I can't help you_

### Features

- Monitors battery level and charging status in every Minute.
- Sends notifications when the battery level is below 20% and not charging, or above 80% while charging.
- Provides visual feedback in the console with clear and colorful messages.

### Development

The source code is written in TypeScript under `src/` and compiled to `dist/`.

```bash
npm install
npm run typecheck
npm run build
```

Entry point: `src/index.ts` (built output: `dist/index.js`).

### License

This project is licensed under the MIT License

---

Made by Sooraj Gupta

- Email: soorajgupta00@gmail.com
- GitHub: [s54a](https://github.com/s54a)

---

### Credits for PNG Icons Used

<a target="_blank" href="https://icons8.com/icon/12025/disconnected">Unplug</a> icon by <a target="_blank" href="https://icons8.com">Icons8</a>
<a target="_blank" href="https://icons8.com/icon/12088/electrical">Electrical</a> icon by <a target="_blank" href="https://icons8.com">Icons8</a>
