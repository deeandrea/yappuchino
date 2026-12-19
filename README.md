<div align="center">
 
<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=FFC0CB,FFB6C1,D8B4E2&height=260&section=header&text=yappuchino&fontSize=80&fontColor=765665&fontAlignY=38&desc=a%20coquette%20caf%C3%A9%20for%20your%20discord%20server&descAlignY=60&descSize=22&descAlign=50&animation=twinkling" alt="yappuchino banner">
 
˚₊‧꒰ა ☆ ໒꒱ ‧₊˚
 
### ୨୧ &nbsp; yappuchino &nbsp; ୨୧
 
*a little discord bot who fixes your broken embeds*
*and yaps with you when you ask her to* ♡
 
<br>
 
<a href="https://nodejs.org/en/download/">
  <img src="https://img.shields.io/badge/Node.js-18.x+-FFB6C1?style=for-the-badge&logo=nodedotjs&logoColor=white&labelColor=765665" alt="Node.js">
</a>
<a href="https://discord.js.org/">
  <img src="https://img.shields.io/badge/Discord.js-v14+-FFC0CB?style=for-the-badge&logo=discord&logoColor=white&labelColor=765665" alt="Discord.js">
</a>
<a href="https://www.mongodb.com/">
  <img src="https://img.shields.io/badge/Database-MongoDB-D8B4E2?style=for-the-badge&logo=mongodb&logoColor=white&labelColor=765665" alt="MongoDB">
</a>
 
<br><br>
 
୨୧ ━━━━━━━━ ♡ ━━━━━━━━ ୨୧
 
</div>
 
<br>
 
> 🎀 **welcome to the café!**
> discord doesn't always embed tiktok and twitter links properly, so yappuchino plays barista: she watches the chat, swaps broken links for ones that work, and tidies up the original. she can also chat using google gemini, and she keeps her memories in mongodb, so a restart never makes her forget you ♡
 
<br>
 
<div align="center">
 
[🌸 now serving](#features) ・ [☕ the menu](#command-menu) ・ [🎀 opening the café](#setup) ・ [🔑 house rules](#permissions) ・ [🫧 ask the barista](#troubleshooting)
 
˚₊‧꒰ა ☆ ໒꒱ ‧₊˚
 
</div>
 
<a name="features"></a>
## ꒰ა 🌸 now serving ໒꒱
 
💌 **fixed links, fresh from the counter**
post a `twitter.com`, `x.com`, `tiktok.com` or `facebook.com` (`fb.watch`) link and she swaps it for one that actually embeds (`fxtwitter`, `fxtiktok` or `facebed`). she deletes the original so the channel stays tidy, and she tells everyone who sent it ♡
 
🧠 **a barista who remembers your order**
she runs on gemini 1.5 flash, and the last 40 messages in each channel live in mongodb. restart the bot and she still knows what you were talking about ₊˚⊹
 
📺 **anime & manga recommendations**
type `{Jujutsu Kaisen}` for anime or `<Chainsaw Man>` for manga and she'll bring back the cover art and a little description from anilist 🍓
 
🎮 **guess the anime**
run `bp.guessanime` and she picks one of the 150 most popular anime on anilist, then shows its synopsis with the title blanked out. the first person to guess it wins, and hints unlock as the round goes on ✨
 
🛡️ **calm even at rush hour**
locks and cooldowns around the ai replies mean a lively group chat won't make her stall or crash (˶ˆᗜˆ˵)
 
<div align="center">୨୧ ♡ ୨୧</div>
 
<a name="command-menu"></a>
## ꒰ა ☕ the menu ໒꒱
 
### 💬 chat & cuddles
 
| command | what it does |
| :--- | :--- |
| `bp.enablechat` | invites yappuchino to chat in this channel 💬 |
| `bp.disablechat` | shushes the ai here and clears the channel's local memory 🤫 |
| `bp.hug <@user>` | gives someone a big warm hug 🫂 |
| `bp.pat <@user>` | gives someone soft headpats ✋🌸 |
| `bp.avatar` | shows someone's profile picture in full size 🖼️ |
 
### 🔎 search & fun
 
| trigger | what it does |
| :--- | :--- |
| `{Anime Title}` | searches anilist for an anime 🌟 |
| `<Manga Title>` | searches anilist for a manga 📖 |
| `bp.guessanime` | guess a popular anime from its synopsis and hints (`skip` to give up) 🎮 |
| `@yappuchino <msg>` | answers like a magic 8-ball when ai chat is off 🎱 |
 
### 🧹 behind the counter (moderation & dev)
 
| command | what it does |
| :--- | :--- |
| `bp.cwean <num>` | bulk deletes messages (needs `Manage Messages`) 🧹 |
| `bp.stats` | shows ping, uptime and memory usage (dev only) 📊 |
| `bp.restart` | shuts the bot process down (dev only) 🔌 |
 
<div align="center">˚₊‧꒰ა ☆ ໒꒱ ‧₊˚</div>
 
<a name="setup"></a>
## ꒰ა 🎀 opening the café ໒꒱
 
### 🧺 ingredients
- 🌿 node.js 18 or newer
- 🍃 a mongodb atlas account (a local mongodb works too)
- ✨ a gemini api key from google ai studio
 
### 💻 install
```bash
git clone https://github.com/deeandrea/yappuchino.git
cd yappuchino
npm install express dotenv discord.js @google/generative-ai mongodb
```
 
### 🗝️ configure
make a `.env` file in the project root:
```env
DISCORD_TOKEN=your_bot_token
GEMINI_API_KEY=your_gemini_key
MONGO_URI=your_mongodb_connection_string
PORT=3000
```
 
### ☕ open the doors
```bash
node index.js
```
 
and that's it, the café is open! ₊˚⊹ ♡
 
<div align="center">୨୧ ♡ ୨୧</div>
 
<a name="permissions"></a>
## ꒰ა 🔑 house rules ໒꒱
 
> ⚠️ turn on the **Message Content Intent** in the discord developer portal (it's a privileged one). she can't read anything without it!
 
she also needs these permissions:
 
| permission | why |
| :--- | :--- |
| 🧹 `Manage Messages` | to delete the original links |
| 🔗 `Embed Links` | so her fixed links show up |
| 📜 `Read Message History` | so she can see the chat |
| 💖 `Add Reactions` | for reacting to messages |
 
<div align="center">˚₊‧꒰ა ☆ ໒꒱ ‧₊˚</div>
 
<a name="troubleshooting"></a>
## ꒰ა 🫧 ask the barista ໒꒱
 
<details>
<summary><b>🫧 the ai isn't replying in my channel</b></summary>
 
<br>
 
run <code>bp.enablechat</code> there first! she only chats in channels where she's been invited ♡
</details>
 
<details>
<summary><b>🫧 she fixes links but doesn't delete the original</b></summary>
 
<br>
 
she needs the <code>Manage Messages</code> permission in that specific channel. check the channel's permission overrides as well as her role!
</details>
 
<details>
<summary><b>🫧 she's online but ignores commands</b></summary>
 
<br>
 
open the discord developer portal, go to the "Bot" tab, and make sure <b>Message Content Intent</b> is switched on.
</details>
 
<details>
<summary><b>🫧 i see <code>UND_ERR_CONNECT_TIMEOUT</code> in the console</b></summary>
 
<br>
 
that just means the discord or anilist api was slow to answer, usually a tiny network hiccup. she catches the error and keeps going, so you can ignore it unless it happens constantly (っ´ω`)ﾉ
</details>
 
<br>
 
<div align="center">
 
୨୧ ━━━━━━━━ ♡ ━━━━━━━━ ୨୧
 
## ꒰ა 🍰 tip jar & contributing ໒꒱
 
pull requests for bug fixes or new features are always welcome!
let's make discord a cuter place together ♡
 
<br>
 
<a href="https://ko-fi.com/wenwen" target="_blank"><img src="https://img.shields.io/badge/Buy_Me_a_Cappuchino-%E2%98%95-FFB6C1?style=for-the-badge&logo=ko-fi&logoColor=white&labelColor=765665" alt="Buy Me a Cappuchino"></a>
 
<br><br>
 
<sub>today's palette</sub>
<br>
<img src="https://img.shields.io/badge/-%20%20%20%20%20%20-FFB6C1?style=flat-square" alt="#FFB6C1"><img src="https://img.shields.io/badge/-%20%20%20%20%20%20-FFC0CB?style=flat-square" alt="#FFC0CB"><img src="https://img.shields.io/badge/-%20%20%20%20%20%20-FFF5F7?style=flat-square" alt="#FFF5F7"><img src="https://img.shields.io/badge/-%20%20%20%20%20%20-D8B4E2?style=flat-square" alt="#D8B4E2"><img src="https://img.shields.io/badge/-%20%20%20%20%20%20-765665?style=flat-square" alt="#765665">
 
<br>
 
<sub>made with 💖 by <a href="https://github.com/deeandrea">wenwen</a></sub>
 
<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=FFF5F7,FFC0CB,FFB6C1,D8B4E2&height=120&section=footer" alt="">
 
</div>
 