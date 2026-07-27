# Dice Map

讓玩家變成骰子~ （僅支援 RPG Maker MV）

> RM EVENT 2026 summer 的衍生素材

## 取得核心圖檔
圖檔不是我做的，所以我不太方便放上這個倉庫。  
不過你可以照這個步驟取得檔案：
- 請先加入 [RM Discord 社群](https://discord.gg/TTw74Np)
- 然後找到 [這則訊息](https://discord.com/channels/676614598287294485/1522462980816769155/1530980440222076938)
- 感謝原作者的無私分享 <3
    ||||
    |----|----|----|
    |<img src="./assets/author.png" style="width: 50px">|意粉@慢七小時的國度|@evinhokeychainboy|


## 直接下載
[Release](https://github.com/LianSheng197/rmmv-plugin-dice-core-mvp/releases)

## 或者你想編譯原始碼
此專案有限定 node.js 與 npm 版本，這很大程度只是表示作者我的環境而已。  
如果你的環境版本不一樣，可以到 [package.json](./package.json) 刪除裏面的 `engines` 屬性。  

不過我不能保證過舊的環境可以有相同的編譯結果，請小心使用。

```sh
# 安裝環境
npm ci

# 建置發行版
npm run build

# 建置開發版
npm run build:dev
```
