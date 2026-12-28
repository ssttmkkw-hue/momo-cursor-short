(function (root) {
  "use strict";

  var STORY = {
    title: "桃音・空着的星期日",
    start: "start",
    endings: {
      ending_empty: {
        id: "ending_empty",
        title: "空着的格子",
        hint: "黄昏时提起台历上还空着的日子。"
      },
      ending_caramel: {
        id: "ending_caramel",
        title: "焦糖还在",
        hint: "黄昏时问她，下次还想去哪里。"
      },
      ending_photo: {
        id: "ending_photo",
        title: "不用倒数",
        hint: "黄昏时先问她，今天过得怎么样。"
      },
      ending_stay: {
        id: "ending_stay",
        title: "哪儿都不去",
        hint: "把三个结局都收进台历以后，黄昏时还有一句可以选。",
        hidden: true
      }
    },
    labels: {
      start: [
        { bg: "room_morning", bgm: "daily", char: "momo", expr: "proud", wet: false },
        { text: "六月的第一个星期日。窗帘缝里的光比五月更亮，台历被放在我看得见的地方。" },
        { name: "桃音", expr: "proud", text: "老板！起床啦！太阳都晒到台历上了！" },
        { name: "我", text: "今天休息。五月你还说，可以晚一点，早上睡懒觉。" },
        { name: "桃音", expr: "flustered", text: "那是计划！计划可以改。布丁不会等懒觉的。" },
        { name: "桃音", expr: "pout", text: "休息日也要起床呀。不然集市的布丁会被别人买走的。" },
        { name: "我", text: "你现在连人类的危机感都学会了。" },
        { name: "桃音", expr: "proud", text: "本爱神一直都很有危机感。只是以前碰不到布丁。" },
        { text: "她把那本小台历举到我面前。星期日被圈了一颗不太圆的太阳，旁边还空着好多格。", sfx: "page" },
        { name: "桃音", expr: "smile", text: "说好了。今天不带会员资料，也不许中途回消息问工作。" },
        { name: "我", text: "那要是有人打电话？" },
        { name: "桃音", expr: "think", text: "……紧急的可以接。普通的，让他们明天再喜欢一次。" },
        { name: "我", text: "爱神的职业道德呢？" },
        { name: "桃音", expr: "tease", text: "职业道德就是让老板休息。你以前皱着眉的样子，我可记得很清楚。" },
        { name: "桃音", expr: "proud", text: "而且今天的行程我都排好了。电车、集市、布丁。你只要负责跟上正式爱神。" },
        { text: "她说完，又低头看了一眼那些空白。笔尖悬在星期日旁边，像是想写两个字，最后只把笔帽扣紧。" },
        { name: "我", text: "刚才想写什么？" },
        { name: "桃音", expr: "flustered", text: "没什么！考察计划。计划还没写完，不许偷看。" },
        { name: "我", text: "计划可以晚一点写。五月你自己说的。" },
        { name: "桃音", expr: "pout", text: "那是睡觉可以晚一点。出门的顺序要先排好。布丁不会等懒觉。" },
        { name: "桃音", expr: "shy", text: "今天……就当爱神的实地考察。观察普通人怎么过休息日。" },
        { name: "我", text: "观察报告要交给谁？" },
        { name: "桃音", expr: "flustered", text: "交给我自己！你少问。" },
        { name: "桃音", expr: "pout", text: "还有，走累了就坐一会儿。不用非把集市从头逛到尾。这句我五月就说过，今天再复习一遍。" },
        { name: "我", text: "记得。" },
        { name: "桃音", expr: "laugh", text: "哼哼。那出发！" },
        { jump: "station" }
      ],

      station: [
        { bg: "station", char: "momo", expr: "smile", bgm: "daily" },
        { text: "电车站比市区安静。海风还没到，先到的是广播里慢半拍的提示音。旁边有人把冰咖啡换到另一只手，又低头去看时刻表。" },
        { name: "桃音", expr: "surprised", text: "票好小。以前我只能趴在你手上盯着看。" },
        { name: "我", text: "票给你，你自己拿。" },
        { name: "桃音", expr: "proud", text: "哼哼。正式爱神，检票这种事当然自己来。" },
        { text: "她把两张票捏得很整齐，像在保管什么重要文件。检票的时候却把我的那张也递了出去。" },
        { name: "我", text: "那张是我的。" },
        { name: "桃音", expr: "flustered", text: "我知道！我只是……确认一下机器认不认识爱神。" },
        { name: "我", text: "机器只认票。" },
        { name: "桃音", expr: "pout", text: "人类的机器真没礼貌。" },
        { text: "车厢里人不多。她站在过道里，把两张票和台历一起抱着，像还没决定要把今天放在哪个座位上。" },
        { name: "桃音", expr: "think", text: "老板，座位你来看。靠窗能先看见海。靠过道……比较不容易被我问东问西。" },
        {
          choice: [
            { text: "靠窗坐吧。", jump: "station_window" },
            { text: "你想坐哪就坐哪。", jump: "station_listen" },
            { text: "先去买两瓶水。", jump: "station_water" }
          ]
        }
      ],

      station_window: [
        { flag: { seat: "window" } },
        { bg: "station", char: "momo", expr: "smile" },
        { name: "我", text: "靠窗坐吧。你不是想先看见海。" },
        { name: "桃音", expr: "proud", text: "哼哼。搭档观察力还行。" },
        { text: "她靠窗坐下，把台历放在膝盖上，却没有再翻开。窗外的电线一格一格往后退。" },
        { jump: "station_ride" }
      ],

      station_listen: [
        { flag: { seat: "listen" } },
        { bg: "station", char: "momo", expr: "surprised" },
        { name: "我", text: "你想坐哪就坐哪。" },
        { name: "桃音", expr: "surprised", text: "座位也交给我？" },
        { name: "我", text: "座位而已。" },
        { name: "桃音", expr: "proud", text: "那就靠窗。海要先被我们看见。" },
        { text: "她拍了拍窗边的座位，自己先坐下，又把旁边的位置空出来，回头确认我有没有跟上。" },
        { jump: "station_ride" }
      ],

      station_water: [
        { flag: { seat: "water" } },
        { bg: "station", char: "momo", expr: "pout" },
        { name: "我", text: "先去买两瓶水。海边风大，别等渴了再找。" },
        { name: "桃音", expr: "pout", text: "你怎么比我还像带队的。" },
        { name: "我", text: "你早上说走累了就坐。水也算准备。" },
        { name: "桃音", expr: "think", text: "……那我要有点甜的。不是布丁，是水。考察需要补充水分。" },
        { text: "她把两瓶水抱在怀里，这才靠窗坐下，像把今天的物资清点完毕。台历压在水瓶旁边，没有被翻开。" },
        { jump: "station_ride" }
      ],

      station_ride: [
        { bg: "station", char: "momo", expr: "gentle" },
        { name: "桃音", expr: "gentle", text: "老板，到了以后要是风太大，你就说。我可以把心锁发夹借你……不对，那个只有一个。" },
        { name: "我", text: "你自己戴着就好。" },
        { name: "桃音", expr: "smile", text: "那你负责把我被吹乱的呆毛按回去。搭档的工作。" },
        { name: "我", text: "这工作以前可没有。" },
        { name: "桃音", expr: "tease", text: "现在有了。加薪没有，布丁可以商量。" },
        { when: { seat: "water" }, name: "桃音", expr: "proud", text: "还有，水要记得喝。本爱神批准你中途休息。" },
        { jump: "seaside_arrive" }
      ],

      seaside_arrive: [
        { bg: "seaside_arrive", char: "momo", expr: "excited", bgm: "market" },
        { text: "出了车站，海风一下子扑过来。远处的集市彩旗已经在晃，空气里先到的是盐味。", sfx: "wind" },
        { text: "有海鸟从车站屋顶掠过去。她抬头看了一眼，呆毛也跟着晃。", sfx: "gull" },
        { name: "桃音", expr: "excited", text: "海！真的是海！以前只能从照片里闻味道，现在风都吹到脸上了。" },
        { name: "我", text: "先站稳。帽子要是有，现在就该按住。" },
        { name: "桃音", expr: "proud", text: "本爱神没有帽子。有呆毛。呆毛比较难按。" },
        { text: "出口旁边有人在卖纸扇。她看了一眼，又把视线收回来，像在给今天的第一项考察排队。" },
        { name: "桃音", expr: "think", text: "老板，出站以后先做什么？看海，直接去集市，还是先找个避风的地方？" },
        {
          choice: [
            { text: "先看一眼海。", jump: "seaside_look" },
            { text: "直接去集市。", jump: "seaside_go" },
            { text: "先找个避风的地方。", jump: "seaside_shelter" }
          ]
        }
      ],

      seaside_look: [
        { flag: { arrive: "look" } },
        { bg: "seaside_arrive", char: "momo", expr: "look" },
        { name: "我", text: "先看一眼海。集市跑不掉。" },
        { name: "桃音", expr: "surprised", text: "布丁也跑不掉吗？" },
        { name: "我", text: "布丁另说。海先看。" },
        { text: "她站到能看见浪的地方，头发被吹起来，却没有立刻去按。看了一会儿，才小声说原来海比照片吵。" },
        { name: "桃音", expr: "gentle", text: "考察第一项：海是真的。可以写进报告。" },
        { jump: "seaside_fan" }
      ],

      seaside_go: [
        { flag: { arrive: "go" } },
        { bg: "seaside_arrive", char: "momo", expr: "excited" },
        { name: "我", text: "直接去集市。风这么大，站着也看不仔细。" },
        { name: "桃音", expr: "proud", text: "明智。考察要趁热，布丁也要趁还没被买走。" },
        { text: "她走得很快，台历差点被风掀开。她一把按住，又回头确认我有没有跟上。" },
        { name: "桃音", expr: "tease", text: "老板快点。正式爱神已经抵达现场了。" },
        { jump: "seaside_fan" }
      ],

      seaside_shelter: [
        { flag: { arrive: "shelter" } },
        { bg: "seaside_arrive", char: "momo", expr: "pout" },
        { name: "我", text: "先找个避风的地方。头发都要被吹成海藻了。" },
        { name: "桃音", expr: "pout", text: "才不是海藻。是被海风认证过的正式爱神。" },
        { text: "我们在车站侧面的屋檐下站了一会儿。她把台历抱紧，等风小一点，才重新把刘海拨回去。" },
        { name: "桃音", expr: "smile", text: "好了。现在可以出发。考察不能因为呆毛延期。" },
        { jump: "seaside_fan" }
      ],

      seaside_fan: [
        { bg: "seaside_arrive", char: "momo", expr: "think", bgm: "market" },
        { text: "出口旁边支着一个纸扇摊。风一过来，扇面上画歪的海浪就跟着晃。摊主把扇子一把把排开，像在等被吹乱头发的人。" },
        { name: "扇摊", text: "海边风大。要不要带一把？走热了也能扇。" },
        { name: "桃音", expr: "look", text: "纸扇……以前只能看别人扇。现在我也可以自己拿着。" },
        { name: "我", text: "要不要买一把？" },
        {
          choice: [
            { text: "买一把纸扇。", jump: "seaside_fan_buy" },
            { text: "先不买。", jump: "seaside_fan_skip" },
            { text: "你想买就买。", jump: "seaside_fan_ask" }
          ]
        }
      ],

      seaside_fan_buy: [
        { flag: { fan: "buy" } },
        { bg: "seaside_arrive", char: "momo", expr: "smile" },
        { name: "我", text: "买一把。风这么大，头发也需要一点帮手。" },
        { name: "桃音", expr: "proud", text: "哼哼。风这么大还想得到扇子，搭档今天还行。" },
        { text: "她把纸扇展开又合上，扇骨轻轻响了一下。风再过来时，她先把台历按住，再用扇面挡了一下刘海。", sfx: "fan" },
        { name: "桃音", expr: "gentle", text: "有用。呆毛暂时没有被吹成海藻。" },
        { jump: "seaside_card" }
      ],

      seaside_fan_skip: [
        { flag: { fan: "skip" } },
        { bg: "seaside_arrive", char: "momo", expr: "pout" },
        { name: "我", text: "先不买。集市里也许还有。" },
        { name: "桃音", expr: "pout", text: "哼。那呆毛就继续接受海风认证。" },
        { name: "我", text: "认证完再逛，也来得及。" },
        { name: "桃音", expr: "tease", text: "行。正式爱神不怕风。只是头发会先投降。" },
        { jump: "seaside_card" }
      ],

      seaside_fan_ask: [
        { flag: { fan: "buy" } },
        { bg: "seaside_arrive", char: "momo", expr: "surprised" },
        { name: "我", text: "你想买就买。扇子你自己挑。" },
        { name: "桃音", expr: "surprised", text: "扇子也让我挑？那我可要选浪画得最歪的。" },
        { name: "我", text: "一把扇子而已。" },
        { name: "桃音", expr: "proud", text: "买。考察需要防风装备。浪画歪的那把，我要了。" },
        { text: "她把硬币一枚枚排好，接过纸扇以后先对着海扇了两下，又把扇面转过来给我看那几道歪歪的浪。", sfx: "fan" },
        { name: "桃音", expr: "smile", text: "你看，浪画得也不圆。跟我台历上的太阳是亲戚。" },
        { jump: "seaside_card" }
      ],

      seaside_card: [
        { bg: "seaside_arrive", char: "momo", expr: "think", bgm: "market" },
        { text: "纸扇摊旁边支着一个小架子。明信片被夹子夹着，画面是歪歪的海，角上还有一颗不太圆的太阳。" },
        { name: "明信片摊", text: "要不要带一张？空白的也可以，回去再写。" },
        { name: "桃音", expr: "look", text: "空白的……跟台历一样。可以先不写。" },
        { name: "我", text: "要不要买一张？" },
        {
          choice: [
            { text: "买一张明信片。", jump: "seaside_card_buy" },
            { text: "先不买。", jump: "seaside_card_skip" },
            { text: "你想买就买。", jump: "seaside_card_ask" }
          ]
        }
      ],

      seaside_card_buy: [
        { flag: { card: "buy" } },
        { bg: "seaside_arrive", char: "momo", expr: "smile" },
        { name: "我", text: "买一张。空白的也行，回去再看要不要写。" },
        { name: "桃音", expr: "smile", text: "空白的也行。字可以晚点再决定，先把海带回去。" },
        { text: "她把明信片夹进台历，拍了拍封面，像把今天先收进一页还没写字的纸里。", sfx: "stamp" },
        { name: "桃音", expr: "gentle", text: "今天先不写。想写的时候再写。" },
        { jump: "market" }
      ],

      seaside_card_skip: [
        { flag: { card: "skip" } },
        { bg: "seaside_arrive", char: "momo", expr: "pout" },
        { name: "我", text: "先不买。台历已经够用了。" },
        { name: "桃音", expr: "pout", text: "哼。那空白就继续留在台历上。" },
        { name: "我", text: "留着也没关系。" },
        { name: "桃音", expr: "tease", text: "行。不靠明信片，也能记住今天。" },
        { jump: "market" }
      ],

      seaside_card_ask: [
        { flag: { card: "buy" } },
        { bg: "seaside_arrive", char: "momo", expr: "surprised" },
        { name: "我", text: "你想买就买。明信片你自己挑。" },
        { name: "桃音", expr: "surprised", text: "明信片也让我挑？那我要空白最多的那张。" },
        { name: "我", text: "一张纸而已。" },
        { name: "桃音", expr: "proud", text: "空白最多，才像今天的台历。字可以晚点再决定。" },
        { text: "她把硬币排成一小列，接过明信片以后先对着海比了比，又把它夹进台历。", sfx: "stamp" },
        { name: "桃音", expr: "smile", text: "夹好了。今天先不写，海已经在上面了。" },
        { jump: "market" }
      ],

      market: [
        { bg: "market", char: "momo", expr: "excited", bgm: "market" },
        { text: "海边集市比想象中热闹。烤鱿鱼的味道、风铃声，还有被吹起来的彩旗，一起挤进午后。", sfx: "bell" },
        { name: "桃音", expr: "excited", text: "好多店！那个风车在转！那边还有卖贝壳的！" },
        { text: "一个小孩举着纸风车跑过去，差点撞上台历。她把本子往怀里一收，又立刻若无其事地抬头。旁边有人举着烤鱿鱼走过，香味把她的视线拐了一下。" },
        { name: "桃音", expr: "pout", text: "休息日的小孩也很有精神。考察对象之一。鱿鱼……先记下来，不许抢布丁的位置。" },
        { text: "风车摊的阿姨笑着要送她一只小的。她摆摆手，说今天考察要自己付钱，不能白拿样本。" },
        { name: "桃音", expr: "proud", text: "白拿的风车，报告里不好写。要买，就自己付钱。" },
        { when: { seat: "water" }, text: "她把水瓶拧开又拧上，确认盖子还在，才放心去看旁边的摊子。" },
        { when: { seat: "listen" }, name: "桃音", expr: "smile", text: "刚才在车上是我选的座位。到了海边，也可以继续这样吗？" },
        { when: { seat: "listen" }, name: "我", text: "可以。你想看哪边就看哪边。" },
        { when: { arrive: "look" }, name: "桃音", expr: "gentle", text: "刚才那一眼海，我还记得。现在可以去验收布丁了。" },
        { when: { arrive: "go" }, name: "桃音", expr: "proud", text: "出站就赶来了。现场还热乎着，正好考察。" },
        { when: { arrive: "shelter" }, name: "桃音", expr: "smile", text: "风小一点了。呆毛暂时投降，可以开始逛。" },
        { when: { fan: "buy" }, name: "桃音", expr: "proud", text: "纸扇还在。风再大，台历也有地方躲。" },
        { when: { fan: "skip" }, name: "桃音", expr: "pout", text: "没买扇子。风一过来，我就得先按头发。" },
        { when: { card: "buy" }, name: "桃音", expr: "smile", text: "明信片夹在台历里。今天先不写，空白也可以带着走。" },
        { when: { card: "skip" }, name: "桃音", expr: "think", text: "明信片没买。台历已经够用了，空白还是留给自己。" },
        { name: "我", text: "先决定从哪边开始？" },
        { name: "桃音", expr: "think", text: "实地考察要全面。可是全面之前，胃也要先安顿好。" },
        { name: "桃音", expr: "proud", text: "所以本爱神把决定权交给搭档。你选。" },
        {
          choice: [
            { text: "先去买布丁。", jump: "path_pudding" },
            { text: "先陪你逛一圈。", jump: "path_stroll" },
            { text: "先拍一张照片吧。", jump: "path_photo" }
          ]
        }
      ],

      path_pudding: [
        { flag: { first: "pudding" } },
        { bg: "market", char: "momo", expr: "excited" },
        { name: "桃音", expr: "excited", text: "明智！考察的第一原则：先确认当地甜点的实力。" },
        { text: "布丁摊支着一块小木牌，焦糖色写得很认真。她盯着最大的那一份，眼睛几乎在发光。" },
        { name: "摊主", text: "两位是一起来玩的吧？要不要情侣套餐？" },
        { name: "桃音", expr: "flustered", text: "情、情侣？" },
        { name: "我", text: "两份普通的就好。一份加焦糖。" },
        { name: "桃音", expr: "shy", text: "……老板你回答得好快。" },
        { name: "我", text: "你想要情侣套餐？" },
        { name: "桃音", expr: "pout", text: "我是说布丁的份量！套餐什么的，考察报告里才不会写！" },
        { text: "她接过布丁，先闻了闻，又很小心地挖了一勺。风把她的发尾吹起来，她顾不上，只顾着确认味道。" },
        { name: "桃音", expr: "gentle", text: "……好吃。比便利店的更软一点。" },
        { name: "我", text: "那还要不要再买一份晚上吃？" },
        { name: "桃音", expr: "proud", text: "要。爱神的考察需要对照组。" },
        { name: "摊主", text: "晚上那份我给你们留着。雨要是来了，就放在棚子底下。" },
        { name: "桃音", expr: "surprised", text: "会下雨吗？" },
        { name: "摊主", text: "海边嘛。说不准。" },
        { jump: "market_rest" }
      ],

      path_stroll: [
        { flag: { first: "stroll" } },
        { bg: "market", char: "momo", expr: "smile" },
        { name: "我", text: "先陪你逛一圈。布丁可以晚点再买。" },
        { name: "桃音", expr: "surprised", text: "你居然忍得住不先喂饱我？" },
        { name: "我", text: "你自己说要全面考察。" },
        { name: "桃音", expr: "proud", text: "哼，算你听讲。" },
        { text: "我们从卖风车的摊子走到卖旧书签的摊子。她每停一次，都要回头确认我还在不在。" },
        { name: "桃音", expr: "tease", text: "老板走路好慢。是不是昨晚又加班了？" },
        { name: "我", text: "是你在每个摊子前面都要鉴定三秒。" },
        { name: "桃音", expr: "pout", text: "鉴定是工作！……好吧，今天不是工作。那就是兴趣。" },
        { text: "她买了一枚小小的贝壳发夹，没有立刻戴上，只放进外套口袋，拍了拍，像把今天先收好一角。" },
        { name: "我", text: "不戴上？" },
        { name: "桃音", expr: "think", text: "风太大。等雨停了、头发干一点再戴。现在戴上，考察照片会变成海藻。" },
        { name: "桃音", expr: "gentle", text: "逛完再吃布丁，会觉得那一口更像奖励。" },
        { name: "我", text: "你倒是很会安排。" },
        { name: "桃音", expr: "smile", text: "那当然。休息日也是可以有节奏的。" },
        { name: "桃音", expr: "think", text: "不过节奏里最好还是有布丁。没有的话，我会申请重来。" },
        { jump: "market_rest" }
      ],

      path_photo: [
        { flag: { first: "photo" } },
        { bg: "market", char: "momo", expr: "shy" },
        { name: "我", text: "先拍一张照片吧。你上次说，不用倒数了。" },
        { name: "桃音", expr: "flustered", text: "你还记得啊。" },
        { name: "我", text: "你说得那么得意，想忘也难。" },
        { name: "桃音", expr: "pout", text: "那叫自信！不是得意！" },
        { text: "她站到彩旗下面，先整理刘海，又把心锁发夹按了按。海风不配合，呆毛还是翘着。" },
        { name: "桃音", expr: "think", text: "先用你的手机。我的还想留着，晚上自己存一张。要是拍出来像被风欺负了，可不许存档。" },
        { name: "我", text: "那就再拍。今天时间很多。" },
        { name: "桃音", expr: "gentle", text: "……嗯。时间很多。" },
        { text: "快门响的时候，她没有看镜头，先看了我一眼。照片里两个人都有点歪，却都在笑。", sfx: "shutter" },
        { name: "桃音", expr: "smile", text: "这次不用练习。你看，我说对了吧。" },
        { name: "我", text: "回去再看。先去买布丁，不然考察对象要抗议了。" },
        { name: "桃音", expr: "proud", text: "考察对象批准。" },
        { jump: "market_rest" }
      ],

      market_rest: [
        { bg: "market", char: "momo", expr: "think", bgm: "market" },
        { text: "集市中间有一张被晒得发白的长椅。旁边有人把烤鱿鱼搁在膝上，谁都没有催谁。" },
        { name: "桃音", expr: "think", text: "老板，五月说过走累了就坐一会儿。现在要不要坐？也可以继续往防波堤走。" },
        {
          choice: [
            { text: "先在长椅坐一会儿。", jump: "rest_sit" },
            { text: "继续往防波堤走。", jump: "rest_go" },
            { text: "你想坐就坐。", jump: "rest_ask" }
          ]
        }
      ],

      rest_sit: [
        { flag: { rest: "sit" } },
        { bg: "market", char: "momo", expr: "gentle" },
        { name: "我", text: "先坐一会儿。走累了就坐，五月说好的。" },
        { name: "桃音", expr: "surprised", text: "你居然记得比我还牢。" },
        { name: "我", text: "你早上又复习了一遍。" },
        { text: "她在长椅上坐下，把台历放在膝上，没有立刻翻开。风把彩旗吹得啪啪响，她却先把肩膀松下来。" },
        { name: "桃音", expr: "gentle", text: "原来休息日也可以先停一下。布丁不会因为我们坐一会儿就跑掉……大概。" },
        { name: "我", text: "大概？" },
        { name: "桃音", expr: "pout", text: "正式爱神也允许自己有一点点危机感。" },
        { jump: "market_lemon" }
      ],

      rest_go: [
        { flag: { rest: "go" } },
        { bg: "market", char: "momo", expr: "proud" },
        { name: "我", text: "继续往防波堤走。腿还不酸。" },
        { name: "桃音", expr: "proud", text: "明智。海在前面，坐可以晚点。" },
        { text: "她从长椅旁边走过去，还是回头看了一眼，像确认那张椅子会不会自己消失。" },
        { name: "桃音", expr: "tease", text: "椅子记下了。走累了再回来，也不算违约。" },
        { jump: "market_lemon" }
      ],

      rest_ask: [
        { flag: { rest: "sit" } },
        { bg: "market", char: "momo", expr: "surprised" },
        { name: "我", text: "你想坐就坐。今天的步子按你的来。" },
        { name: "桃音", expr: "surprised", text: "歇脚也让我决定？那我可要先把五月那句执行掉。" },
        { name: "我", text: "坐一会儿而已。" },
        { name: "桃音", expr: "proud", text: "先坐。计划里本来就有这一项。" },
        { text: "她拍了拍长椅，自己先坐下，又把旁边的位置空出来，回头确认我有没有跟上。" },
        { name: "桃音", expr: "smile", text: "你看，休息也可以先停一下。不是偷懒，是五月说好的。" },
        { jump: "market_lemon" }
      ],

      market_lemon: [
        { bg: "market", char: "momo", expr: "look", bgm: "market" },
        { text: "长椅旁边支着一个小摊。玻璃杯里的柠檬水被冰得发亮，旁边有人已经喝掉半杯，杯壁上还挂着水珠。" },
        { name: "柠檬水摊", text: "海边走热了吧？要不要来一杯？" },
        { name: "桃音", expr: "think", text: "闻起来是酸的，也是凉的。跟布丁不是一类。" },
        { when: { seat: "water" }, flag: { lemon: "look" } },
        { when: { seat: "water" }, name: "桃音", expr: "proud", text: "车上的水还在。今天先不买，柠檬水可以记下。" },
        { when: { seat: "water" }, name: "我", text: "记下也行。渴了再喝车上的。" },
        { unless: { seat: "water" }, flag: { lemon: "share" } },
        { unless: { seat: "water" }, name: "我", text: "买一杯。两个人分，别等渴了再找。" },
        { unless: { seat: "water" }, name: "桃音", expr: "surprised", text: "一杯也要一起喝？" },
        { unless: { seat: "water" }, name: "我", text: "好吃的东西要一起吃。好喝的也算。" },
        { unless: { seat: "water" }, text: "她接过杯子，先喝了一小口，酸得眼睛眯了一下，又把杯子转过来给我。", sfx: "sip" },
        { unless: { seat: "water" }, name: "桃音", expr: "pout", text: "好酸！……不过后面是甜的。这一口可以写进报告，不许笑。" },
        { unless: { seat: "water" }, name: "桃音", expr: "gentle", text: "分着喝，好像也没有比较少。奇怪。" },
        { jump: "market_pin" }
      ],

      market_pin: [
        { bg: "market", char: "momo", expr: "look", bgm: "market" },
        { text: "柠檬水摊再往前，风车摊的架子上插着一排小风车。海风一过来，它们就一起转，像把午后也转快了一点。", sfx: "pin" },
        { text: "早上那个差点撞上台历的小孩，又举着一只纸风车跑过去。这次她先把台历抱紧，才抬头看那一排转着的颜色。" },
        { name: "风车摊", text: "海边风大，风车转得欢。要不要带一只小的？" },
        { name: "桃音", expr: "think", text: "早上她要送我，我没拿。白拿的样本不好写。现在可以自己付钱。" },
        { name: "我", text: "要不要买一只？" },
        {
          choice: [
            { text: "买一只小风车。", jump: "pin_buy" },
            { text: "先不买。", jump: "pin_skip" },
            { text: "你想买就买。", jump: "pin_ask" }
          ]
        }
      ],

      pin_buy: [
        { flag: { pin: "buy" } },
        { bg: "market", char: "momo", expr: "smile" },
        { name: "我", text: "买一只。你不是说，正式爱神要自己付钱。" },
        { name: "桃音", expr: "proud", text: "哼哼。搭档记得还挺清楚。" },
        { text: "她把硬币排好，接过小风车以后先对着海举起来。风一过来，叶片转了两圈，她的呆毛也跟着晃。", sfx: "pin" },
        { name: "桃音", expr: "gentle", text: "转起来了。海风是真的，风车也是真的。" },
        { jump: "market_hat" }
      ],

      pin_skip: [
        { flag: { pin: "skip" } },
        { bg: "market", char: "momo", expr: "pout" },
        { name: "我", text: "先不买。摊上转着，也看得见。" },
        { name: "桃音", expr: "pout", text: "哼。那我就站在这儿看一会儿。风车转着，我也不用把它买走。" },
        { name: "我", text: "看完再走，也来得及。" },
        { name: "桃音", expr: "tease", text: "行。不靠风车，也能记住今天的风。" },
        { jump: "market_hat" }
      ],

      pin_ask: [
        { flag: { pin: "buy" } },
        { bg: "market", char: "momo", expr: "surprised" },
        { name: "我", text: "你想买就买。风车你自己挑。" },
        { name: "桃音", expr: "surprised", text: "风车也让我挑？那我要叶片颜色不太齐的。" },
        { name: "我", text: "一只风车而已。" },
        { name: "桃音", expr: "proud", text: "买。会转的那一只，叶片颜色不太齐的，我要了。" },
        { text: "她挑了一只粉的和黄的叶片不太对称的，对着海比了比，又举到我面前。", sfx: "pin" },
        { name: "桃音", expr: "smile", text: "你看，它自己会转。我不用催它。" },
        { jump: "market_hat" }
      ],

      market_hat: [
        { bg: "market", char: "momo", expr: "look", bgm: "market" },
        { text: "风车摊再往前，架子上挂着几顶草帽。海风一过来，帽檐就轻轻晃，像在等被吹乱头发的人。", sfx: "wind" },
        { name: "帽摊", text: "海边太阳毒。要不要带一顶？风大也能按住头发。" },
        { name: "桃音", expr: "think", text: "早上我还说没有帽子。现在可以自己买一顶。" },
        { name: "我", text: "要不要买一顶？" },
        {
          choice: [
            { text: "买一顶草帽。", jump: "hat_buy" },
            { text: "先不买。", jump: "hat_skip" },
            { text: "你想买就买。", jump: "hat_ask" }
          ]
        }
      ],

      hat_buy: [
        { flag: { hat: "buy" } },
        { bg: "market", char: "momo", expr: "smile" },
        { name: "我", text: "买一顶。风这么大，呆毛也需要一点帮手。" },
        { name: "桃音", expr: "proud", text: "哼哼。呆毛今天终于有上司了。" },
        { text: "她把草帽戴上，帽檐被风掀了一下。她按住，呆毛还是从帽沿旁边翘出来，心锁发夹也从帽檐旁边露出来。", sfx: "hat" },
        { name: "桃音", expr: "pout", text: "帽子有用。呆毛不听话，这不归帽子管。" },
        { jump: "market_cloth" }
      ],

      hat_skip: [
        { flag: { hat: "skip" } },
        { bg: "market", char: "momo", expr: "pout" },
        { name: "我", text: "先不买。头发乱一点，也还是你。" },
        { name: "桃音", expr: "pout", text: "哼。那我就用呆毛自己挡太阳。" },
        { name: "我", text: "挡完再逛，也来得及。" },
        { name: "桃音", expr: "tease", text: "行。没有帽子，也能把今天走完。" },
        { jump: "market_cloth" }
      ],

      hat_ask: [
        { flag: { hat: "buy" } },
        { bg: "market", char: "momo", expr: "surprised" },
        { name: "我", text: "你想买就买。帽子你自己挑。" },
        { name: "桃音", expr: "surprised", text: "帽子也让我挑？那我要帽檐最不听话的。" },
        { name: "我", text: "一顶帽子而已。" },
        { name: "桃音", expr: "proud", text: "买。防晒，也要按住刘海。" },
        { text: "她挑了一顶帽檐微微翘起的，戴上以后先对着海转了半圈，又把帽檐按给我看。", sfx: "hat" },
        { name: "桃音", expr: "smile", text: "你看，呆毛还是从旁边翘出来。帽子管不住的，就让它翘着。" },
        { jump: "market_cloth" }
      ],

      market_cloth: [
        { bg: "market", char: "momo", expr: "look", bgm: "market" },
        { text: "草帽摊旁边挂着几条手帕。海风一过来，布角就轻轻晃，像在等会被雨打湿的人。" },
        { name: "手帕摊", text: "海边说不准。要不要带一条？擦头发、盖本子都方便。" },
        { name: "桃音", expr: "think", text: "手帕……台历怕潮。头发湿了也可以先擦一下。" },
        { name: "我", text: "要不要买一条？" },
        {
          choice: [
            { text: "买一条手帕。", jump: "cloth_buy" },
            { text: "先不买。", jump: "cloth_skip" },
            { text: "你想买就买。", jump: "cloth_ask" }
          ]
        }
      ],

      cloth_buy: [
        { flag: { cloth: "buy" } },
        { bg: "market", char: "momo", expr: "smile" },
        { name: "我", text: "买一条。下雨的时候，台历也需要一点帮手。" },
        { name: "桃音", expr: "proud", text: "哼哼。搭档今天连雨都提前防上了。" },
        { text: "她把手帕叠好，别在裙侧，拍了拍，像把一件还没用上的准备先收好。", sfx: "cloth" },
        { name: "桃音", expr: "gentle", text: "先带着。用不上最好。用得上，也不慌。" },
        { jump: "market_chime" }
      ],

      cloth_skip: [
        { flag: { cloth: "skip" } },
        { bg: "market", char: "momo", expr: "pout" },
        { name: "我", text: "先不买。雨要是来了，再找地方躲。" },
        { name: "桃音", expr: "pout", text: "哼。那台历就继续靠我抱紧。" },
        { name: "我", text: "抱紧也行。躲雨也来得及。" },
        { name: "桃音", expr: "tease", text: "行。台历我抱紧一点。手帕可以下次再买。" },
        { jump: "market_chime" }
      ],

      cloth_ask: [
        { flag: { cloth: "buy" } },
        { bg: "market", char: "momo", expr: "surprised" },
        { name: "我", text: "你想买就买。手帕你自己挑。" },
        { name: "桃音", expr: "surprised", text: "手帕也让我挑？那我要角上绣歪了一点的。" },
        { name: "我", text: "一条手帕而已。" },
        { name: "桃音", expr: "proud", text: "买。雨要是来了，台历也有地方躲。角上绣得不太齐的那条，我要了。" },
        { text: "她挑了一条角上绣歪了一点的，对着海比了比，又叠好别在裙侧。", sfx: "cloth" },
        { name: "桃音", expr: "smile", text: "先别着。用得上的时候，这条就够了。" },
        { jump: "market_chime" }
      ],

      market_chime: [
        { bg: "market", char: "momo", expr: "look", bgm: "market" },
        { text: "手帕摊再往前，屋檐下挂着几串风铃。海风一过来，它们就轻轻响，像把进集市时听见的那一声又送回来。", sfx: "chime" },
        { name: "风铃摊", text: "海边风大，铃会自己响。要不要带一串小的？" },
        { name: "桃音", expr: "think", text: "刚才进门就听见了。现在可以停下来，自己听清楚。" },
        { name: "我", text: "要不要买一串？" },
        {
          choice: [
            { text: "买一串风铃。", jump: "chime_buy" },
            { text: "先不买。", jump: "chime_skip" },
            { text: "你想买就买。", jump: "chime_ask" }
          ]
        }
      ],

      chime_buy: [
        { flag: { chime: "buy" } },
        { bg: "market", char: "momo", expr: "smile" },
        { name: "我", text: "买一串。你不是进门就听见了。" },
        { name: "桃音", expr: "proud", text: "哼哼。搭档的耳朵今天还行。" },
        { text: "她把硬币排好，接过小风铃以后先举到耳边。风一过来，铃片轻轻碰了一下，她的呆毛也跟着晃。", sfx: "chime" },
        { name: "桃音", expr: "gentle", text: "响了。不是任务铃。是休息日自己会响的那种。" },
        { jump: "market_bag" }
      ],

      chime_skip: [
        { flag: { chime: "skip" } },
        { bg: "market", char: "momo", expr: "pout" },
        { name: "我", text: "先不买。摊上响着，也听得见。" },
        { name: "桃音", expr: "pout", text: "哼。那我就站在这儿听一会儿。听见过，也算数。" },
        { name: "我", text: "听完再走，也来得及。" },
        { name: "桃音", expr: "tease", text: "行。不靠风铃，也能记住今天的风。" },
        { jump: "market_bag" }
      ],

      chime_ask: [
        { flag: { chime: "buy" } },
        { bg: "market", char: "momo", expr: "surprised" },
        { name: "我", text: "你想买就买。风铃你自己挑。" },
        { name: "桃音", expr: "surprised", text: "风铃也让我挑？那我要铃片长短不一样的。" },
        { name: "我", text: "一串风铃而已。" },
        { name: "桃音", expr: "proud", text: "买。休息日也需要会响的东西。铃片长短不太一样的那串，我要了。" },
        { text: "她挑了一串铃片长短不太一样的，对着海晃了晃，又举到我面前。", sfx: "chime" },
        { name: "桃音", expr: "smile", text: "你听，它自己会响。不是任务铃。" },
        { jump: "market_bag" }
      ],

      market_bag: [
        { bg: "market", char: "momo", expr: "look", bgm: "market" },
        { text: "风铃摊再往前，架子上挂着几只布袋。海风一过来，袋口就轻轻晃，像在等手里已经拿满的人。" },
        { name: "布袋摊", text: "东西多了吧？要不要带一只？台历、扇子都能装。" },
        { name: "桃音", expr: "think", text: "布袋……可以自己付钱。台历也可以有个伴。" },
        { when: { fan: "buy" }, name: "桃音", expr: "pout", text: "纸扇还拿在手里。再买下去，正式爱神要变成置物架了。" },
        { unless: { fan: "buy" }, when: { pin: "buy" }, name: "桃音", expr: "pout", text: "风车还举着。再买下去，手里就没有空位了。" },
        { name: "我", text: "要不要买一只？" },
        {
          choice: [
            { text: "买一只布袋。", jump: "bag_buy" },
            { text: "先不买。", jump: "bag_skip" },
            { text: "你想买就买。", jump: "bag_ask" }
          ]
        }
      ],

      bag_buy: [
        { flag: { bag: "buy" } },
        { bg: "market", char: "momo", expr: "smile" },
        { name: "我", text: "买一只。今天的东西，有个地方装比较好。" },
        { name: "桃音", expr: "proud", text: "哼哼。搭档今天连口袋都替我操心了。" },
        { text: "她把布袋挎上，拍了拍袋口。能装的都有了去处，台历却还抱在怀里。", sfx: "bag" },
        { name: "桃音", expr: "gentle", text: "台历不进袋子。它要看得见空白。" },
        { jump: "market_mark" }
      ],

      bag_skip: [
        { flag: { bag: "skip" } },
        { bg: "market", char: "momo", expr: "pout" },
        { name: "我", text: "先不买。还能拿得动。" },
        { name: "桃音", expr: "pout", text: "哼。那我就继续当人形置物架。" },
        { name: "我", text: "拿得动就行。走累了还可以坐。" },
        { name: "桃音", expr: "tease", text: "行。没有布袋，也能把今天拎回去。" },
        { jump: "market_mark" }
      ],

      bag_ask: [
        { flag: { bag: "buy" } },
        { bg: "market", char: "momo", expr: "surprised" },
        { name: "我", text: "你想买就买。袋子你自己挑。" },
        { name: "桃音", expr: "surprised", text: "袋子也让我挑？那我要袋口微微歪着的。" },
        { name: "我", text: "一只布袋而已。" },
        { name: "桃音", expr: "proud", text: "买。休息日的东西，也需要一个能装下的地方。带子缝得不太齐的那只，我要了。" },
        { text: "她挑了一只袋口微微歪着的，挎上以后先对着海比了比，又把袋口按给我看。", sfx: "bag" },
        { name: "桃音", expr: "smile", text: "装得下就行。今天的东西，有地方回去了。" },
        { name: "桃音", expr: "gentle", text: "台历还是自己抱着。空白要看得见。" },
        { jump: "market_mark" }
      ],

      market_mark: [
        { bg: "market", char: "momo", expr: "look", bgm: "market" },
        { text: "布袋摊旁边摆着一排书签。有的画着不太圆的海，有的只垂着一条细细的穗子。旁边有人把买好的书签夹进旧书，又慢慢走开。", sfx: "page" },
        { name: "书签摊", text: "台历、本子都能夹。要不要带一枚？空白页也可以先夹住。" },
        { name: "桃音", expr: "think", text: "书签……空白也可以先夹住。不是为了马上写满。" },
        { when: { first: "stroll" }, name: "桃音", expr: "smile", text: "下午逛的时候看见过旧书签。现在可以停下来，自己挑。" },
        { when: { card: "buy" }, name: "桃音", expr: "gentle", text: "明信片已经夹在台历里了。再夹一枚书签，也不会把空白挤走。" },
        { name: "我", text: "要不要买一枚？" },
        {
          choice: [
            { text: "买一枚书签。", jump: "mark_buy" },
            { text: "先不买。", jump: "mark_skip" },
            { text: "你想买就买。", jump: "mark_ask" }
          ]
        }
      ],

      mark_buy: [
        { flag: { mark: "buy" } },
        { bg: "market", char: "momo", expr: "smile" },
        { name: "我", text: "买一枚。空白页也需要一个记号。" },
        { name: "桃音", expr: "proud", text: "哼哼。搭档今天连空白都替我留了位置。" },
        { text: "她把书签夹进台历，穗子从页边垂下来。封面按了按，空白还露在外面。", sfx: "mark" },
        { name: "桃音", expr: "gentle", text: "先夹着。想翻到哪一页，再翻。" },
        { jump: "market_stone" }
      ],

      mark_skip: [
        { flag: { mark: "skip" } },
        { bg: "market", char: "momo", expr: "pout" },
        { name: "我", text: "先不买。台历自己也能翻。" },
        { name: "桃音", expr: "pout", text: "哼。那空白就继续空着，不用记号。" },
        { name: "我", text: "空着也行。想看的时候再翻。" },
        { name: "桃音", expr: "tease", text: "行。没有书签，也能记住今天停在哪一页。" },
        { jump: "market_stone" }
      ],

      mark_ask: [
        { flag: { mark: "buy" } },
        { bg: "market", char: "momo", expr: "surprised" },
        { name: "我", text: "你想买就买。书签你自己挑。" },
        { name: "桃音", expr: "surprised", text: "书签也让我挑？那我要能夹住空白、又不会把页角压皱的。" },
        { name: "我", text: "一枚书签而已。" },
        { name: "桃音", expr: "proud", text: "买。空白可以先夹住，字还是晚点再写。" },
        { text: "她挑了一枚穗子细细的，夹进台历以后把封面按了按，确认空白还露在外面。", sfx: "mark" },
        { name: "桃音", expr: "smile", text: "夹住了。今天先不写。想翻的时候再翻。" },
        { jump: "market_stone" }
      ],

      market_stone: [
        { bg: "breakwater", char: "momo", expr: "look", bgm: "market" },
        { text: "集市尽头，潮水退过的地方留下几颗小石子。有的圆，有的缺了一角。旁边有人蹲下去看了一眼，又空手站起来。" },
        { name: "桃音", expr: "think", text: "石子不用付钱。捡不捡，也可以自己决定。" },
        { when: { mark: "buy" }, name: "桃音", expr: "smile", text: "书签已经夹住空白了。石子不是记号，只是海边的一小块。" },
        { name: "我", text: "要不要捡一颗？" },
        {
          choice: [
            { text: "捡一颗小石子。", jump: "stone_keep" },
            { text: "先不捡。", jump: "stone_skip" },
            { text: "你想捡就捡。", jump: "stone_ask" }
          ]
        }
      ],

      stone_keep: [
        { flag: { stone: "keep" } },
        { bg: "breakwater", char: "momo", expr: "smile" },
        { name: "我", text: "捡一颗。不用写进必须完成的项目。" },
        { name: "桃音", expr: "surprised", text: "石子也要带回去？" },
        { text: "她蹲下去，挑了一颗缺了一角的，在掌心里转了转。潮水刚退，石面还凉。", sfx: "pebble" },
        { name: "桃音", expr: "gentle", text: "圆的太多。这颗比较像今天。" },
        { when: { bag: "buy" }, name: "桃音", expr: "proud", text: "不进袋子。袋子装买来的。这颗放口袋就好。" },
        { text: "她把石子放进外套口袋，拍了拍，像把海边先收好一小块。" },
        { jump: "breakwater" }
      ],

      stone_skip: [
        { flag: { stone: "skip" } },
        { bg: "breakwater", char: "momo", expr: "pout" },
        { name: "我", text: "先不捡。海边的石子，看见过也算。" },
        { name: "桃音", expr: "pout", text: "哼。那我就看一眼。退潮留下的，不一定都要带走。" },
        { name: "我", text: "看完再走，也来得及。" },
        { name: "桃音", expr: "tease", text: "行。不靠石子，也能记住今天退潮的地方。" },
        { jump: "breakwater" }
      ],

      stone_ask: [
        { flag: { stone: "keep" } },
        { bg: "breakwater", char: "momo", expr: "surprised" },
        { name: "我", text: "你想捡就捡。石子你自己挑。" },
        { name: "桃音", expr: "surprised", text: "石子也让我挑？那我要最不像纪念品的那颗。" },
        { name: "我", text: "一颗石子而已。" },
        { name: "桃音", expr: "proud", text: "捡。缺了一角的那颗，我要了。圆的留给别人。" },
        { text: "她把那颗石子擦了擦，对着海比了比，又放进外套口袋。", sfx: "pebble" },
        { name: "桃音", expr: "smile", text: "凉的。不是任务。就是想带着走。" },
        { jump: "breakwater" }
      ],

      breakwater: [
        { bg: "breakwater", char: "momo", expr: "look", bgm: "market" },
        { text: "再往前一点，就是防波堤。浪拍在石头上，比刚才更近。", sfx: "wind" },
        { name: "桃音", expr: "excited", text: "好近！浪都动手了。海比照片吵，也比照片湿。" },
        { when: { first: "pudding" }, name: "桃音", expr: "gentle", text: "下午那份布丁还在胃里。现在看海，正好消化那一口。" },
        { when: { first: "stroll" }, text: "她按了按外套口袋，确认贝壳发夹还在，才把视线放回堤边的小摊。" },
        { when: { first: "photo" }, name: "桃音", expr: "smile", text: "刚才那张照片里有风。这里的风更大，先不拍，免得又歪。" },
        { when: { rest: "sit" }, name: "桃音", expr: "gentle", text: "刚才在长椅上坐过了。现在看浪，腿也不那么吵。" },
        { when: { lemon: "share" }, name: "桃音", expr: "smile", text: "刚才那杯柠檬水还在嘴里。酸完以后，海风都没那么咸了。" },
        { when: { bag: "buy" }, name: "桃音", expr: "proud", text: "布袋挎上了。手里空出来，看浪比较方便。" },
        { when: { mark: "buy" }, name: "桃音", expr: "smile", text: "书签还夹在台历里。空白还在，记号也在。" },
        { when: { stone: "keep" }, name: "桃音", expr: "gentle", text: "石子还在。凉的，像把退潮也带过来了一点。" },
        { text: "堤边支着一个贝壳摊。有一只被掏空的大海螺，摊主说贴在耳边能听见海。" },
        { name: "桃音", expr: "think", text: "老板，先看浪，还是先听贝壳？也可以让我选。" },
        {
          choice: [
            { text: "先去防波堤看看。", jump: "walk_look" },
            { text: "先听一听贝壳。", jump: "walk_shell" },
            { text: "你想先做什么？", jump: "walk_ask" }
          ]
        }
      ],

      walk_look: [
        { flag: { walk: "look" } },
        { bg: "breakwater", char: "momo", expr: "look" },
        { name: "我", text: "先去防波堤看看。贝壳跑不掉。" },
        { name: "桃音", expr: "surprised", text: "浪也不会跑掉吗？" },
        { name: "我", text: "浪会走。所以先看这一下。" },
        { text: "她站到能看见浪根的地方，头发被吹起来。看了一会儿，才小声说原来海会一下一下地过来。" },
        { name: "桃音", expr: "gentle", text: "记下了。海不是一张图，是会过来的。" },
        { jump: "rain" }
      ],

      walk_shell: [
        { flag: { walk: "shell" } },
        { bg: "breakwater", char: "momo", expr: "think" },
        { name: "我", text: "先听一听贝壳。你不是说以前只能看。" },
        { name: "桃音", expr: "surprised", text: "连海螺也要自己听？" },
        { text: "她把海螺贴到耳边，呆毛跟着风晃。听了一会儿，眼睛亮了一下，又立刻装成很专业的样子。" },
        { name: "桃音", expr: "proud", text: "听见了。呼——呼——。像有人把海装进壳里。" },
        { name: "我", text: "那是海，还是风？" },
        { name: "桃音", expr: "tease", text: "都算。听见了就合格。壳我先不买，今天口袋已经够忙了。" },
        { jump: "rain" }
      ],

      walk_ask: [
        { flag: { walk: "ask" } },
        { bg: "breakwater", char: "momo", expr: "surprised" },
        { name: "我", text: "你想先做什么。堤上的事先按你的来。" },
        { name: "桃音", expr: "surprised", text: "防波堤也让我选？那我可要先听壳里的海。" },
        { name: "我", text: "看浪还是听壳，都只是一会儿。" },
        { name: "桃音", expr: "proud", text: "那我先听贝壳。海可以看，壳里的海要自己确认。" },
        { text: "她把海螺贴到耳边，听完以后把壳放回摊上，又回头看了一眼浪。" },
        { name: "桃音", expr: "smile", text: "听见了。外面的海比较吵，壳里的比较乖。两种都记下。" },
        { jump: "rain" }
      ],

      rain: [
        { bg: "rain", char: "momo", expr: "surprised", bgm: "rain", wet: true },
        { text: "我们还在防波堤附近。云一下子压低。雨点先是试探，随后密得像有人把整片海倒过来。" },
        { name: "桃音", expr: "surprised", text: "糟糕，我明明查过天气的。" },
        { name: "我", text: "海边的天气变得快。先找地方躲。" },
        { name: "桃音", expr: "flustered", text: "计划被打乱了……实地考察也会遇到这种事吗？" },
        { name: "我", text: "会。普通人过休息日，本来就不会每一步都顺利。" },
        { text: "她把台历抱进怀里，生怕那颗小太阳被雨打湿。发梢已经湿了一点，她却先问我冷不冷。" },
        { when: { seat: "water" }, name: "桃音", expr: "proud", text: "水还在。考察物资没有阵亡。你要不要先喝一口？" },
        { when: { seat: "water" }, name: "我", text: "你先喝。头发都湿了。" },
        { when: { first: "stroll" }, text: "她按了按外套口袋，确认那枚贝壳发夹还在，才松了一口气。" },
        { when: { bag: "buy" }, name: "桃音", expr: "think", text: "布袋还在。先把能收的都放进去，台历还是自己抱着。" },
        { when: { bag: "buy" }, text: "她把袋口按紧。能收的都收进去了，台历还抱在怀里。", sfx: "bag" },
        { when: { fan: "buy" }, unless: { bag: "buy" }, name: "桃音", expr: "think", text: "纸扇挡不住这么大的雨。先收起来，别让扇面也湿透。" },
        { when: { fan: "buy" }, unless: { bag: "buy" }, text: "她把纸扇合上，塞进外套里侧，像把一件刚买的小东西先护住。" },
        { when: { pin: "buy" }, unless: { bag: "buy" }, name: "桃音", expr: "think", text: "风车淋雨会软。先收起来，别让叶片也湿透。" },
        { when: { pin: "buy" }, unless: { bag: "buy" }, text: "她把小风车按进外套口袋，叶片还想再转一下，终于停住了。" },
        { when: { hat: "buy" }, name: "桃音", expr: "think", text: "帽子挡得住一点雨，挡不住这么大的。先按紧，别让它飞走。" },
        { when: { hat: "buy" }, text: "她把帽檐往下按了按。草帽很快湿了一圈，帽檐往下坠，水珠从边上滴下来。她却先问台历有没有进水。" },
        { when: { cloth: "buy" }, name: "桃音", expr: "think", text: "手帕还在。先盖住台历，头发可以晚点再管。" },
        { when: { cloth: "buy" }, text: "她从裙侧取下手帕，展开盖在台历封面上。布很快湿了一角，她却先确认纸页没有进水。", sfx: "cloth" },
        { when: { chime: "buy" }, unless: { bag: "buy" }, name: "桃音", expr: "think", text: "风铃淋雨会乱响。先收起来，别让铃片也湿透。" },
        { when: { chime: "buy" }, unless: { bag: "buy" }, text: "她把小风铃按进外套里侧。铃片还想再碰一下，终于停住了。" },
        { when: { hat: "buy", cloth: "buy" }, name: "桃音", expr: "gentle", text: "帽子按住了，台历也盖住了。雨再大，今天也不用先认输。" },
        { when: { card: "buy" }, name: "桃音", expr: "think", text: "明信片还夹在台历里。纸怕潮，先抱紧一点。" },
        { when: { mark: "buy" }, name: "桃音", expr: "think", text: "书签还夹着。先按住，别让穗子被雨打湿。" },
        { when: { mark: "buy" }, text: "她把台历抱紧，穗子贴在封面上，没有被风掀起来。" },
        { when: { stone: "keep" }, name: "桃音", expr: "think", text: "石子还在。雨打不坏它，先确认口袋还在。" },
        { name: "桃音", expr: "think", text: "那现在怎么办？书店在左边，屋檐在右边。" },
        {
          choice: [
            { text: "那就改去书店。", jump: "path_bookstore" },
            { text: "就在屋檐下等雨停。", jump: "path_eaves" },
            { text: "你想去哪就去哪。", jump: "path_listen" }
          ]
        }
      ],

      path_bookstore: [
        { flag: { second: "bookstore" } },
        { bg: "bookstore", char: "momo", expr: "smile", bgm: "rain", wet: true },
        { name: "我", text: "改去书店。至少能把台历摊开。" },
        { name: "桃音", expr: "smile", text: "好。雨天的书店听起来就很适合写考察笔记。" },
        { text: "旧书店里有纸和木头的气味。门口的风铃被雨打得轻轻响。柜台后的店主抬了抬头。", sfx: "bell" },
        { name: "店主", text: "雨天进来躲雨的人不少。那边有椅子，书可以慢慢看。" },
        { text: "又有人收了伞进来，鞋底在门口垫子上蹭了蹭，把伞插进桶里。店主只抬了抬下巴，示意里面还有空位。" },
        { name: "店主", text: "伞放那边就行。书页怕潮，人也一样。" },
        { name: "桃音", expr: "gentle", text: "谢谢。我们不会把书弄湿的。" },
        { text: "她把湿掉的发尾拢到耳后，在旅行随笔那一架前停住。" },
        { name: "桃音", expr: "look", text: "原来人类会把去过的地方写成这样。不是攻略，只是记得那天的风。" },
        { name: "我", text: "你也可以写。台历背面还有空。" },
        { name: "桃音", expr: "shy", text: "我的字不好看。" },
        { name: "我", text: "太阳都画歪了，现在才害羞？" },
        { name: "桃音", expr: "pout", text: "那是风格！" },
        { when: { first: "pudding" }, text: "她还是借了店里的铅笔，在台历角落写下一行很小的字：下雨。书店。布丁还没吃完。", sfx: "page" },
        { unless: { first: "pudding" }, text: "她还是借了店里的铅笔，在台历角落写下一行很小的字：下雨。书店。布丁还没吃到。", sfx: "page" },
        { name: "店主", text: "写进去就好。雨停了再走也行，椅子不收钱。" },
        { name: "桃音", expr: "smile", text: "这样就不是被雨毁掉的一天了。是多出来的一页。" },
        { jump: "after_rain" }
      ],

      path_eaves: [
        { flag: { second: "eaves" } },
        { bg: "eaves", char: "momo", expr: "gentle", bgm: "rain", wet: true },
        { name: "我", text: "就在这儿等一会儿。雨看起来不会太久。" },
        { name: "桃音", expr: "think", text: "你怎么知道？" },
        { name: "我", text: "不知道。猜的。" },
        { name: "桃音", expr: "tease", text: "老板的天气预报，可信度一般。" },
        { text: "屋檐不宽。我们并肩站着，雨丝斜进来，她把外套袖口借我挡了一下台历，自己的肩膀却湿了。旁边也有人躲雨，把便利店袋子举过头顶，谁都没有催谁。" },
        { name: "我", text: "你先顾自己。" },
        { name: "桃音", expr: "pout", text: "台历今天请假，不能淋雨。" },
        { name: "桃音", expr: "gentle", text: "……原来计划被打乱，也可以就这样站着。以前我会着急，觉得浪费了时间。" },
        { name: "我", text: "现在呢？" },
        { name: "桃音", expr: "shy", text: "现在没有倒数了。浪费一会儿，好像也没关系。" },
        { text: "雨声把集市的叫卖隔远。她忽然笑了一下，说自己听见远处有人在卖烤玉米，像夏天终于赶到。" },
        { jump: "after_rain" }
      ],

      path_listen: [
        { flag: { second: "listen" } },
        { bg: "eaves", char: "momo", expr: "surprised", bgm: "rain", wet: true },
        { name: "我", text: "你想去哪就去哪。雨里的事先按你的来。" },
        { name: "桃音", expr: "surprised", text: "交给我？" },
        { name: "我", text: "你不是爱神吗。这种小事总该会。" },
        { name: "桃音", expr: "proud", text: "哼，这种激将法对我有用。" },
        { text: "她看了看左边的书店，又看了看右边的屋檐，最后拉了拉我的袖口，停在屋檐下。" },
        { name: "桃音", expr: "gentle", text: "先在这里。我想听一会儿雨。书店可以下次再去。" },
        { name: "我", text: "考察报告怎么写？" },
        { name: "桃音", expr: "smile", text: "写：搭档没有催。这一点很好。" },
        { text: "她把湿掉的刘海拨开，眼睛亮亮的。雨还在下，她却像已经把今天重新安排妥当。不远处也有人挤在另一段屋檐下，把外套披在孩子肩上。" },
        { name: "桃音", expr: "shy", text: "谢谢你问我。以前很多事情，都是期限替我决定的。" },
        { jump: "after_rain" }
      ],

      after_rain: [
        { bg: "dusk", char: "momo", expr: "smile", bgm: "dusk", wet: true },
        { text: "雨停的时候，云缝里漏出一点晚光。集市的灯还没全亮，石板路上留着浅浅的水洼。" },
        { text: "远处还有一道很淡的虹。她指了一下，又把手收回来，像怕自己把这一下说成计划外的项目。" },
        { name: "桃音", expr: "gentle", text: "这个可以不写进报告。我看见了，就够了。" },
        { name: "桃音", expr: "surprised", text: "雨也真的停了。你猜得还挺准。" },
        { when: { second: "eaves" }, text: "屋檐外，烤玉米的香味终于近了。她刚才听见的那一声，原来不是错觉。" },
        { when: { second: "listen" }, text: "雨停以后，烤玉米的香味从防波堤那头飘过来。她刚才说想听一会儿雨，现在轮到肚子发表意见。" },
        { unless: { second: "eaves" }, when: { second: "bookstore" }, text: "书店门口的风铃还在轻轻响。雨后的集市重新热闹起来，烤玉米的香味也跟着回来了。" },
        { text: "石板路上有一洼还没干的水。晚光落进去，能看见两个人被拉得有点歪的影子。", sfx: "drip" },
        { name: "桃音", expr: "look", text: "老板，先看一眼水洼，还是先去玉米摊那边？你要是问我，我也可以自己选。" },
        {
          choice: [
            { text: "先看一眼水洼。", jump: "puddle_look" },
            { text: "先去玉米摊那边。", jump: "puddle_go" },
            { text: "你想看就看。", jump: "puddle_ask" }
          ]
        }
      ],

      puddle_look: [
        { flag: { puddle: "look" } },
        { bg: "dusk", char: "momo", expr: "look", bgm: "dusk", wet: true },
        { name: "我", text: "先看一眼水洼。玉米跑不掉。" },
        { name: "桃音", expr: "surprised", text: "倒影也不会跑掉吗？" },
        { name: "我", text: "会晃。所以先看这一下。" },
        { text: "她蹲低一点，看水洼里两个人都有点歪。风一过来，影子就碎了，她却没有立刻站起来。" },
        { name: "桃音", expr: "gentle", text: "原来休息日也可以照镜子。不用摆姿势，也不用倒数。" },
        { jump: "after_boat" }
      ],

      puddle_go: [
        { flag: { puddle: "go" } },
        { bg: "dusk", char: "momo", expr: "proud", bgm: "dusk", wet: true },
        { name: "我", text: "先去玉米摊那边。水洼等会儿还在。" },
        { name: "桃音", expr: "proud", text: "明智。热的要趁热，倒影可以晚点。" },
        { text: "她从水洼旁边绕过去，还是低头看了一眼，像确认那洼水会不会自己消失。" },
        { name: "桃音", expr: "tease", text: "记下了。雨停以后，地上也会留一点晚光。" },
        { jump: "after_boat" }
      ],

      puddle_ask: [
        { flag: { puddle: "ask" } },
        { bg: "dusk", char: "momo", expr: "surprised", bgm: "dusk", wet: true },
        { name: "我", text: "你想看就看。雨停以后的事先按你的来。" },
        { name: "桃音", expr: "surprised", text: "水洼也让我选？那我可要先验收倒影。" },
        { name: "我", text: "看一眼而已。" },
        { name: "桃音", expr: "proud", text: "先看。今天不是必须考察。就是想看。" },
        { text: "她蹲下去，看了一会儿，又把台历抱紧，免得纸角碰到水。" },
        { name: "桃音", expr: "smile", text: "看见了。两个人都在。这样就好。" },
        { jump: "after_boat" }
      ],

      after_boat: [
        { bg: "dusk", char: "momo", expr: "look", bgm: "dusk", wet: true },
        { text: "水洼边上漂着一只折纸小船。纸角已经软了，船头还朝着海的方向。旁边有人看了一眼，没有伸手。" },
        { name: "桃音", expr: "think", text: "纸船不用付钱。捡不捡，也可以自己决定。" },
        { when: { stone: "keep" }, name: "桃音", expr: "smile", text: "石子已经在口袋里了。纸船不是纪念品，只是雨停以后还浮着的一小只。" },
        { name: "我", text: "要不要捡起来？" },
        {
          choice: [
            { text: "捡起纸船。", jump: "boat_keep" },
            { text: "让它继续漂着。", jump: "boat_skip" },
            { text: "你想捡就捡。", jump: "boat_ask" }
          ]
        }
      ],

      boat_keep: [
        { flag: { boat: "keep" } },
        { bg: "dusk", char: "momo", expr: "smile", bgm: "dusk", wet: true },
        { name: "我", text: "捡起来。纸湿了，也可以先收着。" },
        { name: "桃音", expr: "surprised", text: "纸船也要带回去？" },
        { text: "她蹲下去，把那只小船捞起来。纸角滴了一滴水，船头还是歪的。", sfx: "boat" },
        { name: "桃音", expr: "gentle", text: "船头歪着。跟我台历上的太阳是亲戚。" },
        { when: { bag: "buy" }, name: "桃音", expr: "proud", text: "不进袋子。袋子装买来的。这只先放口袋，等纸干一点。" },
        { text: "她把纸船托在掌心，等水滴完，才轻轻放进外套口袋。" },
        { jump: "after_squid" }
      ],

      boat_skip: [
        { flag: { boat: "skip" } },
        { bg: "dusk", char: "momo", expr: "pout", bgm: "dusk", wet: true },
        { name: "我", text: "让它继续漂着。纸船又不是必须带回去的。" },
        { name: "桃音", expr: "pout", text: "哼。那我就看一眼。它自己会漂，我不用催它。" },
        { name: "我", text: "看完再走，也来得及。" },
        { name: "桃音", expr: "tease", text: "行。不靠纸船，也能记住雨停以后的水洼。" },
        { jump: "after_squid" }
      ],

      boat_ask: [
        { flag: { boat: "keep" } },
        { bg: "dusk", char: "momo", expr: "surprised", bgm: "dusk", wet: true },
        { name: "我", text: "你想捡就捡。纸船你自己决定。" },
        { name: "桃音", expr: "surprised", text: "纸船也让我选？那我可要先确认它还浮得住。" },
        { name: "我", text: "一只纸船而已。" },
        { name: "桃音", expr: "proud", text: "捡。它已经漂够了。再泡下去，纸就要认输了。" },
        { text: "她把小船托起来，对着海比了比，又放进外套口袋。", sfx: "boat" },
        { name: "桃音", expr: "smile", text: "湿的。不是任务。就是不想让它一直泡在水里。" },
        { jump: "after_squid" }
      ],

      after_squid: [
        { bg: "dusk", char: "momo", expr: "think", bgm: "dusk", wet: true },
        { text: "玉米摊旁边又支起一个小摊。铁网上的鱿鱼还在轻轻响，纸袋边被油浸出一小块深色。", sfx: "squid" },
        { name: "鱿鱼摊", text: "雨停了。要不要来一串？刚烤好。" },
        { name: "桃音", expr: "think", text: "下午我记下了。现在胃还要给布丁留位置。" },
        { when: { boat: "keep" }, name: "桃音", expr: "smile", text: "纸船已经收好了。鱿鱼不是纪念品，是热的。" },
        { name: "我", text: "鱿鱼要现在买，还是先记下？" },
        {
          choice: [
            { text: "先买一串烤鱿鱼。", jump: "squid_eat" },
            { text: "先记下，晚点再说。", jump: "squid_later" },
            { text: "你想吃就买。", jump: "squid_ask" }
          ]
        }
      ],

      squid_eat: [
        { flag: { squid: "eat" } },
        { bg: "dusk", char: "momo", expr: "surprised", bgm: "dusk", wet: true },
        { name: "我", text: "先买一串。布丁还是排在前面。" },
        { name: "桃音", expr: "surprised", text: "下午记下的，现在就要验收？" },
        { name: "我", text: "你自己说不许抢布丁的位置。现在布丁还没轮到，可以先吃一口咸的。" },
        { name: "桃音", expr: "proud", text: "……有道理。那本爱神批准，只许吃一串。" },
        { text: "鱿鱼还烫。她吹了两下，先咬了一小口，又把签子转过来，让我也吃到烤得最香的那一面。", sfx: "squid" },
        { name: "桃音", expr: "gentle", text: "好吃。咸的，有一点焦。跟布丁不是一类，所以不算抢戏。" },
        { name: "鱿鱼摊", text: "两位慢慢吃。雨停了，海边才像休息日。" },
        { jump: "after_corn" }
      ],

      squid_later: [
        { flag: { squid: "later" } },
        { bg: "dusk", char: "momo", expr: "think", bgm: "dusk", wet: true },
        { name: "我", text: "那就先记下。想吃的时候再来。" },
        { name: "桃音", expr: "proud", text: "记下了。烤鱿鱼，玉米摊旁边。" },
        { name: "桃音", expr: "think", text: "今天不一定非要吃到。下午闻见过，这一口也可以先留着。" },
        { jump: "after_corn" }
      ],

      squid_ask: [
        { flag: { squid: "eat" } },
        { bg: "dusk", char: "momo", expr: "surprised", bgm: "dusk", wet: true },
        { name: "我", text: "你想吃就买。咸的也可以一起吃。" },
        { name: "桃音", expr: "surprised", text: "鱿鱼也让我决定？那我可要趁热验收。" },
        { name: "我", text: "一串鱿鱼而已。" },
        { name: "桃音", expr: "proud", text: "先买。下午记下的，现在正好补上。" },
        { text: "她把硬币排好，接过鱿鱼以后先闻了闻，又把签子递到我这边。", sfx: "squid" },
        { name: "桃音", expr: "smile", text: "一起吃。咸的也可以分，布丁还是排在前面。" },
        { jump: "after_corn" }
      ],

      after_corn: [
        { bg: "dusk", char: "momo", expr: "think", bgm: "dusk", wet: true },
        { text: "防波堤边支着一个小摊，玉米刷着酱，热气把雨后的潮气顶开了一点。" },
        { name: "玉米摊", text: "雨停了就来一根？刚刷好。" },
        { name: "桃音", expr: "think", text: "闻起来很好……可是晚上那份布丁还没吃到。今天的胃要排个顺序。" },
        { when: { squid: "eat" }, name: "桃音", expr: "pout", text: "鱿鱼刚吃过。玉米也可以，只是不许把布丁挤到最后面。" },
        { when: { squid: "later" }, name: "桃音", expr: "think", text: "鱿鱼还记着。玉米要是买了，两样咸的也不用一起验收。" },
        { name: "我", text: "玉米要现在买，还是先记下？" },
        {
          choice: [
            { text: "先买一根烤玉米。", jump: "after_corn_eat" },
            { text: "先记下，晚点再说。", jump: "after_corn_later" },
            { text: "你想吃就买。", jump: "after_corn_ask" }
          ]
        }
      ],

      after_corn_eat: [
        { flag: { corn: "eat" } },
        { bg: "dusk", char: "momo", expr: "surprised", bgm: "dusk", wet: true },
        { name: "我", text: "先买一根烤玉米。布丁可以接着吃。" },
        { name: "桃音", expr: "surprised", text: "主菜还没上，先上副菜？" },
        { name: "我", text: "雨刚停，热的比较好。" },
        { name: "桃音", expr: "proud", text: "……有道理。那本爱神批准，热的先验收。" },
        { text: "玉米还烫。她吹了两下，先咬了一小口，又把签子转过来，让我也吃到刷酱的那一面。" },
        { name: "桃音", expr: "gentle", text: "好吃。咸的，热的。雨刚停，这一口正好把潮气压下去。" },
        { name: "玉米摊", text: "两位慢慢吃。雨停了，海边才像休息日。" },
        { jump: "after_lantern" }
      ],

      after_corn_later: [
        { flag: { corn: "later" } },
        { bg: "dusk", char: "momo", expr: "think", bgm: "dusk", wet: true },
        { name: "我", text: "那就先记下。想吃的时候再来。" },
        { name: "桃音", expr: "proud", text: "记下了。烤玉米，防波堤左边。" },
        { name: "桃音", expr: "think", text: "热的可以晚点再验收。布丁还排在前面。" },
        { jump: "after_lantern" }
      ],

      after_corn_ask: [
        { flag: { corn: "eat" } },
        { bg: "dusk", char: "momo", expr: "surprised", bgm: "dusk", wet: true },
        { name: "我", text: "你想吃就买。副菜也可以一起吃。" },
        { name: "桃音", expr: "surprised", text: "玉米也让我决定？那我可要趁热验收。" },
        { name: "我", text: "一根玉米而已。" },
        { name: "桃音", expr: "proud", text: "先买。热的要趁热验收。" },
        { text: "她把硬币排好，接过玉米以后先闻了闻，又把签子递到我这边。" },
        { name: "桃音", expr: "smile", text: "一起吃。热的要趁热，甜的还在后面。" },
        { jump: "after_lantern" }
      ],

      after_lantern: [
        { bg: "dusk", char: "momo", expr: "look", bgm: "dusk", wet: true },
        { text: "防波堤边又亮起一排小纸灯。雨停以后，摊主把灯一盏盏点上，纸面被晚光照成浅浅的橙。", sfx: "lantern" },
        { name: "纸灯摊", text: "雨停了。要不要带一盏小的？夜里看着，也不烫手。" },
        { name: "桃音", expr: "think", text: "灯……刚才还是雨，现在一盏一盏亮起来了。" },
        { when: { corn: "eat" }, name: "桃音", expr: "smile", text: "玉米刚吃过。灯不是吃的，可以先看一眼。" },
        { when: { boat: "keep" }, name: "桃音", expr: "gentle", text: "纸船已经收好了。灯不是纪念品，是雨停以后自己亮起来的。" },
        { name: "我", text: "要不要买一盏？" },
        {
          choice: [
            { text: "买一盏小纸灯。", jump: "lantern_buy" },
            { text: "先不买。", jump: "lantern_skip" },
            { text: "你想买就买。", jump: "lantern_ask" }
          ]
        }
      ],

      lantern_buy: [
        { flag: { lantern: "buy" } },
        { bg: "dusk", char: "momo", expr: "smile", bgm: "dusk", wet: true },
        { name: "我", text: "买一盏。雨停以后，灯也可以带回去。" },
        { name: "桃音", expr: "proud", text: "哼哼。搭档今天连晚光都想打包。" },
        { text: "她把硬币排好，接过小纸灯以后先对着海举起来。灯芯只亮着一小点，她的呆毛也跟着晃。", sfx: "lantern" },
        { name: "桃音", expr: "gentle", text: "亮了。不是任务灯。是休息日自己会亮的那种。" },
        { when: { bag: "buy" }, name: "桃音", expr: "think", text: "不进袋子。纸灯怕挤。先提着，台历还是自己抱着。" },
        { jump: "after_rest" }
      ],

      lantern_skip: [
        { flag: { lantern: "skip" } },
        { bg: "dusk", char: "momo", expr: "pout", bgm: "dusk", wet: true },
        { name: "我", text: "先不买。摊上亮着，也看得见。" },
        { name: "桃音", expr: "pout", text: "哼。那我就站在这儿看一会儿。灯自己会亮，我不用把它买走。" },
        { name: "我", text: "看完再走，也来得及。" },
        { name: "桃音", expr: "tease", text: "行。不靠纸灯，也能记住雨停以后的晚光。" },
        { jump: "after_rest" }
      ],

      lantern_ask: [
        { flag: { lantern: "buy" } },
        { bg: "dusk", char: "momo", expr: "surprised", bgm: "dusk", wet: true },
        { name: "我", text: "你想买就买。纸灯你自己挑。" },
        { name: "桃音", expr: "surprised", text: "纸灯也让我挑？那我要纸面画得不太圆的。" },
        { name: "我", text: "一盏灯而已。" },
        { name: "桃音", expr: "proud", text: "买。会亮的那一盏，纸面画得不太圆的，我要了。" },
        { text: "她挑了一盏纸面画着歪歪太阳的，对着海比了比，又举到我面前。", sfx: "lantern" },
        { name: "桃音", expr: "smile", text: "你看，它自己会亮。我不用催它。" },
        { jump: "after_rest" }
      ],

      after_rest: [
        { bg: "dusk", char: "momo", expr: "smile", bgm: "dusk", wet: true },
        { name: "我", text: "雨停以后，先做什么？" },
        { when: { first: "pudding" }, name: "桃音", expr: "think", text: "头发还在滴水。下午那份吃过了，晚上那一份还没拿到。防波堤那边好像能坐。" },
        { unless: { first: "pudding" }, name: "桃音", expr: "think", text: "头发还在滴水。布丁还一口都没吃到。防波堤那边好像能坐。" },
        { when: { first: "stroll" }, text: "她又按了按外套口袋。贝壳发夹还在，只是现在头发还湿着，她没有拿出来。" },
        { name: "桃音", expr: "proud", text: "这次还是你选。我负责验收。" },
        {
          choice: [
            { text: "先去把晚上的布丁买了。", jump: "after_buy" },
            { text: "先在防波堤坐一会儿。", jump: "after_sit" },
            { text: "先把湿头发擦一擦。", jump: "after_dry" }
          ]
        }
      ],

      after_buy: [
        { flag: { third: "buy" } },
        { bg: "market", char: "momo", expr: "excited", wet: true },
        { when: { first: "pudding" }, name: "摊主", text: "留着的那份还在。焦糖没化，放心。" },
        { unless: { first: "pudding" }, name: "摊主", text: "雨停了？正好，最大份还剩一个。要加焦糖吗？" },
        { name: "桃音", expr: "excited", text: "要！最大的，加焦糖！" },
        { name: "我", text: "两个人分。" },
        { name: "桃音", expr: "pout", text: "我知道。好吃的东西要一起吃。这条规矩不用你提醒。" },
        { text: "她把布丁盒抱稳，像抱着一份刚刚失而复得的考察成果。" },
        { jump: "dusk" }
      ],

      after_sit: [
        { flag: { third: "sit" } },
        { bg: "dusk", char: "momo", expr: "look", wet: true },
        { name: "我", text: "先坐一会儿。走了一下午，正好歇脚。" },
        { name: "桃音", expr: "gentle", text: "嗯。五月说好的，走累了就坐。" },
        { text: "防波堤的石头还带着一点潮气。她坐下以后没有立刻说话，只把湿掉的发尾拨到一边，看海慢慢亮起来。" },
        { name: "桃音", expr: "look", text: "原来什么都不做，也可以把休息日过完一段。" },
        { name: "我", text: "布丁等会儿再买。" },
        { name: "桃音", expr: "smile", text: "好。让它再等我一会儿。反正今天时间很多。" },
        { jump: "dusk" }
      ],

      after_dry: [
        { flag: { third: "dry" } },
        { bg: "dusk", char: "momo", expr: "shy", wet: true },
        { name: "我", text: "先把头发擦一擦。再滴下去，台历也要遭殃。" },
        { name: "桃音", expr: "flustered", text: "我自己来！" },
        { when: { cloth: "buy" }, text: "她掏出自己买的那条手帕，擦得很认真，呆毛却越擦越不服帖。最后还是把脑袋偏过来一点。", sfx: "cloth" },
        { unless: { cloth: "buy" }, text: "她接过我递过去的手帕，擦得很认真，呆毛却越擦越不服帖。最后还是把脑袋偏过来一点。" },
        { name: "桃音", expr: "pout", text: "……呆毛你按一下。搭档的工作，早上说过的。" },
        { name: "我", text: "按好了。" },
        { name: "桃音", expr: "shy", text: "嗯。谢谢。这件事不许写进考察报告。" },
        { wet: false },
        { jump: "dusk" }
      ],

      dusk: [
        { bg: "dusk", char: "momo", expr: "gentle", bgm: "dusk", wet: false },
        { text: "天色转成黄昏。集市的灯一盏盏亮起来，海面像被谁涂了一层薄薄的金。头发上的雨气也淡了，只剩一点潮。" },
        { name: "桃音", expr: "smile", text: "还好赶上了。我还以为今天要狼狈收场。" },
        { name: "我", text: "狼狈也可以写进报告。" },
        { name: "桃音", expr: "tease", text: "那你负责当反面教材。" },
        { when: { third: "buy" }, text: "我们在防波堤边坐下。晚上那份焦糖布丁已经在她手里，她把勺子递给我，自己先捧着盒子。发梢还带着一点潮。" },
        { when: { third: "sit" }, text: "我们又在防波堤边坐下。她这才去把晚上那份焦糖布丁买来，把勺子递给我，自己先捧着盒子。" },
        { when: { third: "dry" }, text: "头发不再滴水。我们在防波堤边坐下，她买来晚上那份焦糖布丁，把勺子递给我。" },
        { when: { first: "stroll" }, flag: { clip: "on" } },
        { when: { first: "stroll" }, text: "晚风小了些。她摸了摸已经不太滴水的发尾，这才把口袋里的东西拿出来。" },
        { when: { first: "stroll" }, name: "桃音", expr: "smile", text: "风小一点了。下午那枚贝壳发夹，现在可以戴上。" },
        { when: { first: "stroll" }, text: "她把发夹别在心锁旁边，对着水洼看了一眼，又假装只是在整理刘海。" },
        { when: { mark: "buy" }, name: "桃音", expr: "gentle", text: "书签也干了。黄昏风小，穗子不再晃，空白还夹在原来那一页。" },
        { when: { stone: "keep" }, name: "桃音", expr: "smile", text: "石子也干了。黄昏风小，可以先放在长椅边上，带回去。" },
        { when: { boat: "keep" }, name: "桃音", expr: "gentle", text: "纸船也干了一点。黄昏风小，可以先放在长椅边上，带回去。" },
        { when: { boat: "skip" }, name: "桃音", expr: "look", text: "那只纸船还在水洼里。让它自己漂着，也行。" },
        { when: { squid: "eat" }, name: "桃音", expr: "proud", text: "鱿鱼也验收过了。咸的那一栏，可以先写半行。" },
        { when: { squid: "later" }, name: "桃音", expr: "think", text: "鱿鱼还记在心里。今天没吃到，也不用马上补上。" },
        { when: { lantern: "buy" }, name: "桃音", expr: "gentle", text: "纸灯也亮着。黄昏风小，可以先挂在长椅边上。" },
        { when: { lantern: "skip" }, name: "桃音", expr: "look", text: "摊上的灯还亮着。不买，也可以先看一会儿。" },
        { when: { card: "buy" }, text: "她把明信片从台历里抽出来，笔尖停在空白上，最后只把那张纸重新夹回去。" },
        { when: { card: "buy" }, name: "桃音", expr: "shy", text: "今天先不写。想写的时候再写。空白留着，也不着急。" },
        { when: { mark: "buy" }, text: "她把书签抽出来一点，又夹回原来那一页。笔没有拿出来。" },
        { when: { mark: "buy" }, name: "桃音", expr: "shy", text: "记号先留着。不是为了马上填满。" },
        { unless: { first: "pudding" }, name: "桃音", expr: "excited", text: "终于吃到了。下午一直忍着，现在这一口要加倍验收。" },
        { unless: { third: "buy" }, when: { first: "pudding" }, name: "桃音", expr: "proud", text: "对照组来了。下午那份是考察，这份是验收。" },
        { when: { corn: "eat" }, name: "桃音", expr: "proud", text: "玉米也验收过了。咸的和甜的可以排在同一天，报告里要分开写。" },
        { when: { second: "bookstore" }, name: "桃音", expr: "gentle", text: "台历角落那行字还在。下雨。书店。现在可以补一句：雨停了。" },
        { when: { second: "listen" }, name: "桃音", expr: "shy", text: "谢谢你下午问我。那一会儿雨，我还记得。" },
        { when: { second: "eaves" }, name: "桃音", expr: "look", text: "屋檐下那一会儿，原来也可以算进休息日。" },
        { when: { rest: "sit" }, name: "桃音", expr: "gentle", text: "集市那张长椅，我也记下了。走累了就坐，今天做到了。" },
        { when: { puddle: "look" }, name: "桃音", expr: "look", text: "刚才那洼水还在。倒影已经淡了，我看见了，就够了。" },
        { when: { puddle: "ask" }, name: "桃音", expr: "smile", text: "水洼是我选的。两个人都在，我记下了。" },
        { name: "桃音", expr: "look", text: "刚才那道虹已经淡了。我看见了，就够了。" },
        { name: "桃音", expr: "proud", text: "好吃的东西要一起吃。这条规矩，从第一次人形那天就有了。" },
        { name: "我", text: "记得。" },
        { name: "桃音", expr: "soft", text: "老板，今天过得……" },
        { text: "她把后半句咽回去，改成看海。台历被她放在膝盖上，空白的格子对着晚风。" },
        { when: { pin: "buy", bag: "buy" }, text: "她从布袋里把小风车拿出来，插在长椅边上。晚风小了，叶片只慢慢转了一下。" },
        { when: { pin: "buy" }, unless: { bag: "buy" }, text: "口袋里的小风车被她拿出来，插在长椅边上。晚风小了，叶片只慢慢转了一下。" },
        { when: { chime: "buy" }, text: "她把小风铃挂在长椅边上。晚风小了，铃片只轻轻碰了一下。", sfx: "chime" },
        { when: { bag: "buy" }, text: "她把布袋放在长椅边上。袋口还带着一点潮，里面的东西却都还在。" },
        { when: { stone: "keep" }, text: "她把那颗缺了一角的石子放在长椅边上。晚光照上去，石面只亮了一下。" },
        { when: { boat: "keep" }, text: "她把那只纸船放在长椅边上。船头还是歪的，晚风只把它轻轻推了一下。" },
        { when: { squid: "eat" }, text: "她把吃完的鱿鱼签搁在长椅边上。纸袋已经空了，签子还带着一点焦香。" },
        { when: { lantern: "buy" }, text: "她把那盏小纸灯挂在长椅边上。灯芯只亮着一小点，晚风没有把它吹灭。", sfx: "lantern" },
        {
          choice: [
            { text: "今天过得怎么样？", jump: "ending_photo" },
            { text: "下次还想去哪里？", jump: "ending_caramel" },
            { text: "台历上，还空着好多格。", jump: "ending_empty" },
            { text: "今天就到这里。空白也可以带回去。", jump: "ending_stay", requireEndings: 3 }
          ]
        }
      ],

      ending_empty: [
        { ending: "ending_empty" },
        { bg: "dusk", char: "momo", expr: "shy", bgm: "ending" },
        { name: "我", text: "台历上，还空着好多格。" },
        { name: "桃音", expr: "surprised", text: "你也注意到了。" },
        { name: "我", text: "你每天都把它放在我看得见的地方。" },
        { name: "桃音", expr: "gentle", text: "以前我总觉得，日子要填满才算没有浪费。任务、期限、必须完成的心愿，一格都不能空。" },
        { name: "我", text: "现在呢？" },
        { name: "桃音", expr: "shy", text: "现在……空着也没关系。只要旁边是你，空白就不会让人害怕。" },
        { text: "她没有把更重的那句话说出口。晚风替她把发尾吹起来，她只是把台历往我这边挪了挪。" },
        { name: "桃音", expr: "smile", text: "所以，先不要急着圈下一格。想去的时候再去。想休息的时候，就一起把空白留着。" },
        { name: "我", text: "好。" },
        { name: "桃音", expr: "proud", text: "回答得这么干脆，考察报告可以给你画个圈。" },
        { flag: { close: "empty" } },
        { jump: "platform" }
      ],

      ending_empty_home: [
        { bg: "train_evening", char: "momo", expr: "gentle", bgm: "train", wet: false },
        { text: "车窗里还映着两个人。她没有睡着，只是偶尔低头看那本还空着许多页的台历。" },
        { when: { ride: "window" }, name: "桃音", expr: "look", text: "刚才那些灯，我还想再看一会儿。" },
        { when: { ride: "quiet" }, name: "桃音", expr: "soft", text: "安静也很好。原来回程可以不用把话说满。" },
        { name: "桃音", expr: "gentle", text: "明天也一起吃饭吧。不是工作。" },
        { name: "我", text: "好。" },
        { bg: "room_night", char: "momo", expr: "smile", bgm: "ending" },
        { text: "夜里，台历回到桌上。星期日的太阳旁边多了一行小字：雨停了。格子还空着。这样就好。", sfx: "page" },
        { when: { first: "stroll" }, text: "贝壳发夹被她放在台历旁边，像把海边也带回来了一点。" },
        { when: { fan: "buy" }, text: "纸扇靠在台历旁边，扇面上那几道歪浪还在。" },
        { when: { pin: "buy" }, text: "小风车插在台历旁边。夜里没有海风，它却还像记得下午怎么转。" },
        { when: { hat: "buy" }, text: "草帽搁在台历旁边。帽檐还带着一点海边的潮。" },
        { when: { cloth: "buy" }, text: "手帕叠好，放在台历旁边。她说雨停以后，这条布也算把今天护过一回。" },
        { when: { chime: "buy" }, text: "小风铃挂在窗边。夜里没有海风，她还是伸手碰了一下，听它轻轻响。" },
        { when: { bag: "buy" }, text: "布袋搁在台历旁边。她说今天买的东西，夜里也可以先歇着。" },
        { when: { mark: "buy" }, text: "书签还夹在台历里。穗子垂在空白页边上，她没有把它抽走。" },
        { when: { stone: "keep" }, text: "那颗缺了一角的石子搁在台历旁边。她说夜里摸一下，还是凉的。" },
        { when: { boat: "keep" }, text: "那只纸船搁在台历旁边。船头还是歪的，她说夜里也不用把它折正。" },
        { when: { squid: "eat" }, text: "鱿鱼签搁在台历旁边。她说咸的那一口，夜里也可以留在今天。" },
        { when: { lantern: "buy" }, text: "小纸灯搁在台历旁边。灯芯已经灭了，她说纸上还留着一点晚光。" },
        { when: { card: "buy" }, text: "明信片夹在台历里，画面朝外。她说先不写字，海已经在上面了。" },
        { when: { rest: "sit" }, text: "她把台历翻到空白页，没有写字，只说今天在长椅上坐过，这一页也算数。" },
        { when: { lemon: "share" }, text: "柠檬水杯洗干净了，倒扣在台历旁边。她说酸过的那一口，也可以留在今天。" },
        { when: { puddle: "look" }, text: "她把台历翻开，没有写字，只说雨停以后，地上也有过一片晚光。" },
        { when: { puddle: "ask" }, text: "她把台历翻开，没有写字，只说水洼里两个人都在，这一页也算数。" },
        { when: { ride: "breakfast" }, name: "桃音", expr: "proud", text: "明天早上的布丁，我记下了。两份。" },
        { name: "桃音", expr: "shy", text: "老板，灯先别关。我想再看一会儿这些空白。" },
        { name: "我", text: "看吧。反正明天也不用早起营业。" },
        { name: "桃音", expr: "smile", text: "嗯。还有那么多日子，不必现在就安排好。" },
        { jump: "credits_empty" }
      ],

      ending_caramel: [
        { ending: "ending_caramel" },
        { bg: "dusk", char: "momo", expr: "excited", bgm: "ending" },
        { name: "我", text: "下次还想去哪里？" },
        { name: "桃音", expr: "excited", text: "书店、夜市、秋天的山……还有冬天要再借你的围巾！" },
        { name: "我", text: "又不是所有事情都非得排进这个月。" },
        { name: "桃音", expr: "pout", text: "我知道。所以我只先问最近的。" },
        { text: "她用勺子点了点布丁，焦糖晃了一下，像一颗还没决定落点的小太阳。" },
        { name: "桃音", expr: "gentle", text: "下次还要这个口味。你负责记住，我负责验收。" },
        { name: "我", text: "记下了。焦糖，最大份，两个人分。" },
        { name: "桃音", expr: "proud", text: "正确。爱神的约定，不许只写在空气里。" },
        { name: "桃音", expr: "shy", text: "还有……下次如果再下雨，也不要先道歉。今天这样，我已经很开心了。" },
        { flag: { close: "caramel" } },
        { jump: "platform" }
      ],

      ending_caramel_home: [
        { bg: "train_evening", char: "momo", expr: "smile", bgm: "train", wet: false },
        { text: "车窗里也有两个人。她把空掉的布丁盒抱在膝上，说明天要把它放在窗边，当作风干的纪念品。" },
        { when: { ride: "breakfast" }, name: "桃音", expr: "proud", text: "晚上是焦糖，早上还是布丁。休息日可以连着甜。" },
        { name: "桃音", expr: "tease", text: "老板，你刚才吃得比我还快。" },
        { name: "我", text: "你一直在说话，勺子当然比较慢。" },
        { name: "桃音", expr: "pout", text: "那是汇报考察成果！" },
        { bg: "room_night", char: "momo", expr: "gentle", bgm: "ending" },
        { text: "夜里桌上摆着两只杯子，和一只布丁碟。台历没有新的圈，只有一行字：焦糖还在。下次继续。" },
        { when: { first: "stroll" }, text: "贝壳发夹搁在杯子旁边，她说明天出门还可以戴。" },
        { when: { fan: "buy" }, text: "纸扇搁在窗边。她说下次去热的地方，还可以再打开。" },
        { when: { pin: "buy" }, text: "小风车搁在窗边。她说下次有风的地方，还可以再转。" },
        { when: { hat: "buy" }, text: "草帽搁在窗边。她说下次太阳毒的地方，还可以再戴。" },
        { when: { cloth: "buy" }, text: "手帕搁在窗边。她说明天下雨，还可以再带上。" },
        { when: { chime: "buy" }, text: "小风铃挂在窗边。她说下次有风的地方，还可以再听。" },
        { when: { bag: "buy" }, text: "布袋搁在窗边。她说下次东西多了，还可以再挎上。" },
        { when: { mark: "buy" }, text: "书签搁在杯子旁边。她说明天翻台历，还可以再夹上。" },
        { when: { stone: "keep" }, text: "石子搁在杯子旁边。她说明天摸一下，还能想起退潮的地方。" },
        { when: { boat: "keep" }, text: "纸船搁在杯子旁边。她说明天再看，船头还是歪的。" },
        { when: { squid: "eat" }, text: "鱿鱼签搁在杯子旁边。她说明天看见，还能想起雨停以后那一口。" },
        { when: { lantern: "buy" }, text: "小纸灯搁在杯子旁边。她说明天夜里，还可以再点一次。" },
        { when: { card: "buy" }, text: "明信片搁在杯子旁边。空白还在，她说明天也不急着填。" },
        { when: { puddle: "look" }, text: "她把空掉的布丁盒放下，说雨停以后地上那片晚光，也可以算进今天。" },
        { name: "桃音", expr: "smile", text: "好吃的东西要一起吃。这句话，以后也有效。" },
        { name: "我", text: "有效。" },
        { name: "桃音", expr: "gentle", text: "那就说好了。晚安，老板。" },
        { jump: "credits_caramel" }
      ],

      ending_photo: [
        { ending: "ending_photo" },
        { bg: "dusk", char: "momo", expr: "smile", bgm: "ending" },
        { name: "我", text: "今天过得怎么样？" },
        { when: { first: "pudding" }, name: "桃音", expr: "think", text: "嗯……下雨了，计划乱了，布丁还差点被风吹走。" },
        { unless: { first: "pudding" }, name: "桃音", expr: "think", text: "嗯……下雨了，计划乱了，布丁还差点没吃上。" },
        { name: "我", text: "听起来不像满分。" },
        { name: "桃音", expr: "proud", text: "可是你都在。所以是满分。" },
        { when: { first: "photo" }, text: "她先点开我的手机。屏幕上还留着午后那张被风吹歪的照片，两个人都有点歪，却都在笑。然后她把自己的手机举起来。" },
        { unless: { first: "photo" }, text: "她忽然举起自己的手机，对着黄昏比了比。午后没有拍成，她说那就现在补一张。" },
        { name: "桃音", expr: "gentle", text: "再拍一张吧。这次也不用倒数。这次用我的。" },
        { name: "我", text: "那我没准备好怎么办？" },
        { name: "桃音", expr: "smile", text: "没事。你现在好像，不用练习也会笑了。" },
        { text: "快门响过。她把照片放大，确认两个人的眼睛都还在，才满意地点头。", sfx: "shutter" },
        { name: "桃音", expr: "shy", text: "以前我只能请你拍，再请你发给我。现在我可以自己拿着手机，自己存。" },
        { name: "我", text: "存好了？" },
        { name: "桃音", expr: "proud", text: "存好了。还要洗一张，夹进台历。" },
        { flag: { close: "photo" } },
        { jump: "platform" }
      ],

      ending_photo_home: [
        { bg: "train_evening", char: "momo", expr: "gentle", bgm: "train", wet: false },
        { text: "车窗映出两个人的影子。她看着倒影，忽然小声说，原来一起回去也是一种约会的形状。" },
        { name: "我", text: "考察报告里会写约会吗？" },
        { name: "桃音", expr: "flustered", text: "写休息日！你听错了！" },
        { when: { ride: "window" }, name: "桃音", expr: "shy", text: "刚才看窗外的时候，倒影也在。可以算进同一张里。" },
        { bg: "room_night", char: "momo", expr: "smile", bgm: "ending" },
        { text: "夜里，台历里多了一张小小的合照。没有人喊三、二、一。两个人都在笑。" },
        { when: { first: "stroll" }, text: "发夹还别在照片旁边。她说，这样这一页就有海风。" },
        { when: { fan: "buy" }, text: "纸扇压在照片一角。她说，这样风就不会把这一页吹走。" },
        { when: { pin: "buy" }, text: "小风车靠在照片旁边。她说，这样这一页就还有海风。" },
        { when: { hat: "buy" }, text: "草帽压在照片一角。她说，这样风就不会把这一页吹走。" },
        { when: { cloth: "buy" }, text: "手帕压在照片另一角。她说，这样这一页就不怕潮。" },
        { when: { chime: "buy" }, text: "小风铃靠在照片旁边。她说，这样这一页就还有风声。" },
        { when: { bag: "buy" }, text: "布袋靠在照片旁边。她说，这样这一页就装得下今天。" },
        { when: { mark: "buy" }, text: "书签夹在照片旁边。她说，这样这一页就停在今天。" },
        { when: { stone: "keep" }, text: "石子压在照片一角。她说，这样这一页就还带着海边。" },
        { when: { boat: "keep" }, text: "纸船靠在照片旁边。她说，这样这一页就还带着雨停以后的水。" },
        { when: { squid: "eat" }, text: "鱿鱼签靠在照片旁边。她说，这样这一页就还有一点焦香。" },
        { when: { lantern: "buy" }, text: "小纸灯靠在照片旁边。她说，这样这一页就还有一点晚光。" },
        { when: { card: "buy" }, text: "明信片夹在照片旁边。她说，这样这一页就有两片海。" },
        { when: { puddle: "look" }, text: "她把合照按平，说水洼里那张歪歪的倒影，不用洗出来也记得。" },
        { name: "桃音", expr: "gentle", text: "下次拍照，还是不用倒数。" },
        { name: "我", text: "好。" },
        { name: "桃音", expr: "smile", text: "那就这么约定。老板，今天谢谢你陪我把这一格过完。" },
        { jump: "credits_photo" }
      ],

      ending_stay: [
        { ending: "ending_stay" },
        { bg: "dusk", char: "momo", expr: "surprised", bgm: "ending" },
        { name: "我", text: "今天就到这里。空白也可以带回去。" },
        { name: "桃音", expr: "surprised", text: "不问下次，也不问感想？" },
        { name: "我", text: "你要是想说，回去再说。今天已经过完了。" },
        { name: "桃音", expr: "look", text: "……也是哦。" },
        { text: "她把台历合上，没有再翻那些空格。海风把最后一点雨气吹散，防波堤上只剩下两个人坐着的声音。" },
        { name: "桃音", expr: "gentle", text: "有一天想安静吃饭。有一天想多走一条街。还有一天，谁都累了，也可以哪儿都不去。" },
        { name: "我", text: "今天算哪一种？" },
        { name: "桃音", expr: "smile", text: "今天算去过海边，也算把空白带回来了。两种可以同时成立。" },
        { name: "桃音", expr: "shy", text: "谢谢你没有把今天填满。我还不太会过这种日子，可是我想学。" },
        { flag: { close: "stay" } },
        { jump: "platform" }
      ],

      ending_stay_home: [
        { bg: "train_evening", char: "momo", expr: "gentle", bgm: "train", wet: false },
        { text: "车窗里的两个人都很安静。她眼睛还看着外面。台历放在膝上，没有新的字，也没有新的圈。" },
        { when: { ride: "quiet" }, name: "桃音", expr: "soft", text: "你看，回程也可以哪儿都不追问。" },
        { name: "桃音", expr: "gentle", text: "老板。下次如果哪儿都不去，也可以叫我。" },
        { name: "我", text: "好。" },
        { bg: "room_night", char: "momo", expr: "smile", bgm: "ending" },
        { text: "夜里，台历仍旧只圈着那一个星期日。灯亮着。两只杯子并排放着。空白还在，却不像需要被填上的作业。" },
        { when: { first: "stroll" }, text: "发夹放在台历上，没有再收进口袋。今天已经过完了。" },
        { when: { fan: "buy" }, text: "纸扇合着，放在台历旁边。今天的风已经停在这一页里。" },
        { when: { pin: "buy" }, text: "小风车停着，放在台历旁边。今天的风已经收进这一页。" },
        { when: { hat: "buy" }, text: "草帽放在台历旁边。今天的太阳已经停在这一页里。" },
        { when: { cloth: "buy" }, text: "手帕叠着，放在台历旁边。今天的雨已经停在这一页里。" },
        { when: { chime: "buy" }, text: "小风铃停着，挂在窗边。今天的风已经收进这一页。" },
        { when: { bag: "buy" }, text: "布袋放在台历旁边。今天买的东西，已经收进这一页。" },
        { when: { mark: "buy" }, text: "书签仍旧夹着。她没有翻到下一页，也没有把穗子抽走。" },
        { when: { stone: "keep" }, text: "石子仍旧搁着。她没有给它起名字，也没有把它收进抽屉。" },
        { when: { boat: "keep" }, text: "纸船仍旧搁着。她没有把它折正，也没有再放回水里。" },
        { when: { squid: "eat" }, text: "鱿鱼签仍旧搁着。她没有把它扔掉，也没有再去买第二串。" },
        { when: { lantern: "buy" }, text: "小纸灯仍旧搁着。她没有再点一次，也没有把它收进抽屉。" },
        { when: { card: "buy" }, text: "明信片仍旧空白。她把它压在台历上，没有再抽出笔。" },
        { when: { puddle: "look" }, text: "她没有再提水洼。灯还亮着，空白还在，看见过的倒影也不用补写。" },
        { name: "桃音", expr: "shy", text: "今天什么都没多写。可是这一页，我觉得是满的。" },
        { name: "我", text: "那就先这样。" },
        { name: "桃音", expr: "smile", text: "嗯。还有那么多日子。不必现在就安排好。" },
        { jump: "credits_stay" }
      ],

      platform: [
        { bg: "platform_evening", char: "momo", expr: "look", bgm: "dusk", wet: false },
        { text: "回程的月台上，海风小了一点。集市的灯还亮着，像不肯先下班。远处那班电车还要一会儿才到。" },
        { text: "旁边有人拎着纸袋，袋口露出一只小风车。另一头，收摊的人把空箱子叠起来，轮子碾过还没干的水洼。" },
        { name: "桃音", expr: "look", text: "再看一眼。考察结束前，要确认现场。" },
        { name: "我", text: "确认完了？" },
        { name: "桃音", expr: "smile", text: "海还在。布丁吃过了。搭档也还在。今天可以收工了。" },
        { when: { squid: "eat" }, name: "桃音", expr: "proud", text: "鱿鱼也吃过了。下午记下的那一口，今天补上了。" },
        { when: { squid: "later" }, name: "桃音", expr: "think", text: "烤鱿鱼还记在心里。今天没吃到，也不用马上补上。" },
        { when: { lantern: "buy" }, name: "桃音", expr: "smile", text: "纸灯也还在。灯芯灭了，纸还带着一点晚光。" },
        { when: { lantern: "skip" }, name: "桃音", expr: "look", text: "纸灯没买。月台上的灯也亮着，这样就好。" },
        { when: { corn: "eat" }, name: "桃音", expr: "proud", text: "玉米也吃过了。咸的那一栏，可以打勾。" },
        { when: { corn: "later" }, name: "桃音", expr: "think", text: "烤玉米还记在心里。今天没吃到，也不用马上补上。" },
        { when: { first: "stroll" }, name: "桃音", expr: "smile", text: "发夹还在。风没有把它吹走。" },
        { when: { bag: "buy" }, name: "桃音", expr: "proud", text: "布袋也还在。今天买的东西，都有地方回去。" },
        { when: { mark: "buy" }, name: "桃音", expr: "smile", text: "书签也还在。空白夹着，这样就好。" },
        { when: { stone: "keep" }, name: "桃音", expr: "gentle", text: "石子也还在。缺了一角，也还是今天的。" },
        { when: { boat: "keep" }, name: "桃音", expr: "smile", text: "纸船也还在。船头还是歪的，这样就好。" },
        { when: { boat: "skip" }, name: "桃音", expr: "look", text: "纸船还在水洼里。让它继续漂着，也算把今天送走了一点。" },
        { when: { card: "buy" }, name: "桃音", expr: "smile", text: "明信片还在。空白也还在。这样就好。" },
        { when: { walk: "look" }, name: "桃音", expr: "look", text: "堤上那一下浪，也算进今天了。" },
        { when: { walk: "shell" }, name: "桃音", expr: "think", text: "海螺没有买。听见过，也算把壳里的海记下了。" },
        { when: { walk: "ask" }, name: "桃音", expr: "smile", text: "防波堤是我选的。回程也可以记得这一点。" },
        { when: { rest: "sit" }, name: "桃音", expr: "smile", text: "长椅也坐过了。休息日的休息，今天做到了。" },
        { when: { lemon: "share" }, name: "桃音", expr: "smile", text: "柠檬水也喝过了。杯子可以带回去洗。" },
        { when: { puddle: "look" }, name: "桃音", expr: "look", text: "水洼里那一下倒影，也算进今天了。" },
        { when: { puddle: "ask" }, name: "桃音", expr: "smile", text: "水洼是我选的。两个人都在，回程也可以记得。" },
        { when: { close: "empty" }, name: "桃音", expr: "gentle", text: "台历还空着。这样就好。空白可以一起带回去。" },
        { when: { close: "caramel" }, name: "桃音", expr: "proud", text: "焦糖的约定已经记下了。下次还要这个口味。" },
        { when: { close: "photo" }, name: "桃音", expr: "shy", text: "照片在我这儿。这次不用你转发，我自己存的。" },
        { when: { close: "stay" }, name: "桃音", expr: "gentle", text: "今天没有再追问下次。月台也可以只是站一会儿。" },
        { name: "桃音", expr: "tease", text: "车来了要叫我。我要是先看着海发呆，你负责提醒正式爱神上车。" },
        { name: "我", text: "这工作以前也没有。" },
        { text: "广播终于响了。远处的车灯一点点近过来，月台上的人都往黄线后面退了半步。", sfx: "train" },
        { name: "桃音", expr: "laugh", text: "现在有了。走吧，老板。" },
        { jump: "train_choice" }
      ],

      train_choice: [
        { bg: "train_evening", char: "momo", expr: "look", bgm: "train", wet: false },
        { text: "车厢比来时更空。车窗把黄昏收成一块会动的画，远处的灯一盏一盏往后跑。" },
        { name: "桃音", expr: "look", text: "老板，回程也可以选。看窗外，还是先说话，或者就这样坐着。" },
        {
          choice: [
            { text: "一起看窗外。", jump: "train_window" },
            { text: "明天早上吃什么？", jump: "train_breakfast" },
            { text: "先安静坐一会儿。", jump: "train_quiet" }
          ]
        }
      ],

      train_window: [
        { flag: { ride: "window" } },
        { bg: "train_evening", char: "momo", expr: "look", bgm: "train", wet: false },
        { name: "我", text: "一起看窗外。海已经看不见了，灯还在。" },
        { name: "桃音", expr: "gentle", text: "灯在跑。今天却没有跑掉。还在我们身上。" },
        { when: { close: "empty" }, jump: "ending_empty_home" },
        { when: { close: "caramel" }, jump: "ending_caramel_home" },
        { when: { close: "photo" }, jump: "ending_photo_home" },
        { when: { close: "stay" }, jump: "ending_stay_home" }
      ],

      train_breakfast: [
        { flag: { ride: "breakfast" } },
        { bg: "train_evening", char: "momo", expr: "think", bgm: "train", wet: false },
        { name: "我", text: "明天早上吃什么？" },
        { name: "桃音", expr: "surprised", text: "布丁！……不对，早上吃布丁会不会太过分？" },
        { name: "我", text: "不会。你想吃就吃。" },
        { name: "桃音", expr: "proud", text: "那就两份，一起吃。不是任务，是想吃。" },
        { when: { close: "empty" }, jump: "ending_empty_home" },
        { when: { close: "caramel" }, jump: "ending_caramel_home" },
        { when: { close: "photo" }, jump: "ending_photo_home" },
        { when: { close: "stay" }, jump: "ending_stay_home" }
      ],

      train_quiet: [
        { flag: { ride: "quiet" } },
        { bg: "train_evening", char: "momo", expr: "soft", bgm: "train", wet: false },
        { name: "我", text: "先安静坐一会儿。今天已经走了很多路。" },
        { name: "桃音", expr: "gentle", text: "嗯。今天已经说了很多。空白也可以用在回程上。" },
        { text: "她把台历放在膝上，没有翻开。车轮的声音一下一下，像替两个人把没说完的话先收好。" },
        { when: { close: "empty" }, jump: "ending_empty_home" },
        { when: { close: "caramel" }, jump: "ending_caramel_home" },
        { when: { close: "photo" }, jump: "ending_photo_home" },
        { when: { close: "stay" }, jump: "ending_stay_home" }
      ],

      credits_empty: [
        { cg: "empty", char: "" },
        { text: "结局　空着的格子" },
        { text: "还有那么多日子，不必现在就安排好。" },
        { finish: true }
      ],
      credits_caramel: [
        { cg: "caramel", char: "" },
        { text: "结局　焦糖还在" },
        { text: "好吃的东西，还要一起吃。" },
        { finish: true }
      ],
      credits_photo: [
        { cg: "photo", char: "" },
        { text: "结局　不用倒数" },
        { text: "下次拍照，不用倒数啦。" },
        { finish: true }
      ],
      credits_stay: [
        { cg: "stay", char: "" },
        { text: "结局　哪儿都不去" },
        { text: "空白还在。这一页却是满的。" },
        { finish: true }
      ]
    }
  };

  root.MOMO_STORY = STORY;
})(typeof window !== "undefined" ? window : global);
