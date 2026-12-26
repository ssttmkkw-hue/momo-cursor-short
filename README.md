# 桃音・空着的星期日

原创短篇视觉小说。接在《桃音・生活中的点滴》之后：三颗心锁已经亮起，桃音可以稳定留在人形。她圈起六月的第一个星期日，去海边集市过一个不带会员资料的休息日。

本仓库是独立尝试，不修改、也不依赖前作仓库的运行文件。桃音仍是元气、调皮、爱吐槽、有点自以为是的爱神；手机里是 Q 版伙伴，人形是甜美的成年女性。

## 怎么玩

1. 用浏览器直接打开 `index.html`。不需要安装依赖，也不需要本地服务器。
2. 标题画面点「开始」。点击对话框或按空格 / Enter 推进；打字过程中再点一次会立刻显示整句。
3. 故事里有三个选择点，通向三个结局：
   - 空着的格子
   - 焦糖还在
   - 不用倒数
4. 右上角可以开关自动播放、查看回想、存档、读档、静音和打开菜单。
5. 标题画面和结局画面都能查看结局收集。存档与收集记录写在浏览器的 `localStorage` 里。

建议使用较新的 Chrome、Edge、Firefox 或手机浏览器。电脑横屏和手机竖屏都可以玩。

## 文件结构

```
index.html              游戏入口
css/style.css           界面、对话框、竖屏适配
js/art.js               SVG 背景、立绘与 Q 版桃音
js/audio.js             WebAudio 背景音乐与点击音效
js/story.js             剧本数据与分支
js/engine.js            对话、选项、存档、回想、结局收集
docs/STORY.md           故事梗概、人物、场景与分支
docs/ITERATIONS.md      迭代记录
tools/check-story.js    检查标签跳转与结局可达性
```

## 自检

```bash
node --check js/art.js
node --check js/audio.js
node --check js/story.js
node --check js/engine.js
node tools/check-story.js
```

美术与声音都在本地用 SVG、CSS 和 WebAudio 生成，没有外部图片、字体文件或网络请求。
