/* Fictional demo posts paired with licensed Pexels photography. */
const additionalPhotoCredits=[
{id:23490376,author:'Jonathan Meza',use:'深灰西装与条纹衬衫'},
{id:8460439,author:'Joon Tae Kim',use:'白衬衫与西装外套'},
{id:12841969,author:'Adhen Wijaya Kusuma',use:'白衬衫与碎花半裙'},
{id:26063371,author:'Anthony Lian',use:'米色Polo日常穿搭'},
{id:25473714,author:'Phan Cuong',use:'薄荷绿针织与半裙'},
{id:7368063,author:'Tran Nhu Tuan',use:'棕色西装与黑色内搭'},
{id:4482792,author:'Sherwin Tuibuen',use:'红色T恤与格纹半裙'},
{id:19601323,author:'Tran Nhu Tuan',use:'黑色西装与领带'},
{id:11292960,author:'Broxx Asia',use:'格纹外套与牛仔裤'},
{id:7752457,author:'Arina Krasnikova',use:'白衬衫叠穿'},
{id:8066145,author:'Anna Tarazevich',use:'黑色简约服装与卷发'},
{id:16370540,author:'Wasin Pirom',use:'正式西装与领带'},
{id:6049193,author:'Rye Bon',use:'浅色卫衣与百褶裙'},
{id:25712592,author:'Theodore Nguyen',use:'橙色T恤休闲穿搭'},
{id:8244888,author:'Mikhail Nilov',use:'重要场合妆容与白色礼服'},
{id:18012147,author:'Bảo Minh',use:'短袖白衬衫与深色裤装'}
];
const extraCommunityPosts=[
{id:'p9',photo:23490376,title:'第一份工作的通勤，从一件灰色西装开始',author:'阿宁的衣橱',tag:'通勤穿搭',likes:182,ratio:'3 / 4',city:true,text:'深灰西装里搭一件浅色条纹衬衫，轮廓干净，也给日常留一点轻松感。\n\n我会先用已有的基础款搭一周，再决定要不要补单品。穿得舒服、容易打理，比一次买齐更重要。'},
{id:'p10',photo:8460439,title:'白衬衫不只属于会议室，周末也能这样穿',author:'泽川日记',tag:'男生穿搭',likes:138,ratio:'4 / 5',city:false,text:'把白衬衫和浅色裤装放在一起，外套随手搭在肩上，感觉就没那么拘谨了。\n\n同一件基础款，整理好衣领和衣摆，就能在工作日与周末之间切换。'},
{id:'p11',photo:12841969,title:'喜欢温柔日常：白上衣＋碎花半裙',author:'小雨慢慢穿',tag:'风格探索',likes:267,ratio:'3 / 4',city:false,text:'上衣保持简单，把细节留给碎花半裙。这套更适合散步、约会或朋友小聚。\n\n如果平时很少穿花纹，可以先让花纹只出现在一件单品上，其他颜色从裙子里选。'},
{id:'p12',photo:26063371,title:'米色Polo＋斜挎包，简单但不无聊',author:'林屿',tag:'男生穿搭',likes:96,ratio:'4 / 5',city:true,text:'喜欢低饱和色，也想穿得轻松一点。米色Polo搭配深色斜挎包，就有了日常需要的层次。\n\n上班路上、周末出门都可以复用，不必每天从头纠结。'},
{id:'p13',photo:25473714,title:'生日想穿薄荷绿，给自己一点小小仪式感',author:'青柠今天开心',tag:'色彩灵感',likes:321,ratio:'3 / 4',city:false,text:'同色系针织和半裙，再配一只白色包。喜欢颜色，也可以从深浅相近的一组开始。\n\n重要的日子不一定要大幅改变自己，选一个喜欢的颜色，就很有纪念感。'},
{id:'p14',photo:7368063,title:'不想穿得太严肃，试试棕色西装配黑内搭',author:'言午搭配簿',tag:'商务形象',likes:154,ratio:'3 / 4',city:true,text:'棕色外套配黑色内搭，把重点留给版型和整洁感。正式程度根据场合调整，不必每次都穿成一套。\n\n出门前检查肩线、袖口和衣服平整度，能让准备更高效。'},
{id:'p15',photo:4482792,title:'我的周末偏好：红T恤、格纹裙和帆布包',author:'圆圆去散步',tag:'色彩灵感',likes:209,ratio:'4 / 5',city:true,text:'想给日常加一点颜色时，先从一件鲜明的T恤开始。格纹裙和帆布包让整套更有生活感。\n\n不需要每件都成为重点，选一个想表达的颜色，其余单品为它留一点空间。'},
{id:'p16',photo:19601323,title:'中性西装也可以很像自己，不用急着定义风格',author:'木木不设限',tag:'风格探索',likes:386,ratio:'3 / 4',city:true,text:'白衬衫、黑领带和宽松西装，都是可以自由组合的元素。喜欢利落的线条，就先从这些熟悉的单品开始。\n\n穿搭偏好可以慢慢变化，不需要被一个固定标签限制。'},
{id:'p17',photo:11292960,title:'西装外套＋牛仔裤，找到正式和休闲的中间点',author:'阿哲的基础款',tag:'男生穿搭',likes:173,ratio:'3 / 4',city:false,text:'用格纹外套增加层次，牛仔裤和帆布鞋保留轻松感。适合想穿得有精神，又不需要全套正装的日子。\n\n先检查衣橱里有没有类似组合，再决定是否添置新衣。'},
{id:'p18',photo:7752457,title:'白衬衫换一种处理方式，就是另一种心情',author:'微风穿搭练习',tag:'风格探索',likes:121,ratio:'4 / 5',city:false,text:'开襟、叠穿、整理衣摆，同一件白衬衫可以有不同表达。选择让自己自在的方式，比照搬整套更容易坚持。\n\n风格探索从一个细节开始就好。'},
{id:'p19',photo:8066145,title:'想要简约一点：黑色、短发和干净的线条',author:'小鹿留白',tag:'风格探索',likes:148,ratio:'3 / 4',city:true,text:'颜色减少之后，可以把注意力放在面料、轮廓和发型上。黑色不一定沉闷，也可以很安静。\n\n我喜欢把搭配做得简单些，留给自己更多行动空间。'},
{id:'p20',photo:16370540,title:'正式会议前，把形象准备压缩成一张清单',author:'远行的工作日',tag:'商务形象',likes:87,ratio:'3 / 4',city:true,text:'西装、衬衫、领带先确认颜色是否协调；再检查领口、衣服平整和鞋面整洁。\n\n把常用组合提前存下来，下次商务会面就能少花一点决策时间。'},
{id:'p21',photo:6049193,title:'卫衣＋百褶裙，把轻松和一点酷感放在一起',author:'周五不加班',tag:'风格探索',likes:231,ratio:'3 / 4',city:false,text:'浅色卫衣和百褶裙，再加一双深色靴子。上半身柔和，下半身更有力量感。\n\n不想每天只穿一种风格，可以先在熟悉的基础款里加一个不同的元素。'},
{id:'p22',photo:25712592,title:'男生也能穿亮色，今天给橙色一个机会',author:'阿程出门了',tag:'男生穿搭',likes:104,ratio:'3 / 4',city:true,text:'一件橙色T恤搭配深色裤装，把颜色控制在少数几种。日常休闲想改变一点，未必需要复杂的层次。\n\n选自己愿意常穿的颜色，才更容易把新风格带进生活。'},
{id:'p23',photo:8244888,title:'重要时刻的妆容，想要自然又有精神',author:'晴天的准备清单',tag:'妆容仪容',likes:196,ratio:'3 / 4',city:false,text:'浅色服装可以搭配柔和的棕色眼妆和自然唇色，让整套更协调。\n\n重要场合前，我更喜欢先试一遍自己熟悉的妆容，预留时间整理发型和衣物。'},
{id:'p24',photo:18012147,title:'短袖白衬衫和深色裤子，周末不用想太多',author:'大树慢生活',tag:'男生穿搭',likes:76,ratio:'3 / 4',city:false,text:'天气舒服的时候，一件白衬衫配深色裤子，就能轻松出门。配饰保持少量，重点放在穿着是否自在。\n\n有几套稳定的日常组合，选衣服就可以更省时间。'}
];
const styleExamples=[
{label:'自然清爽',photo:12841969,preference:'中性简约'},
{label:'都市利落',photo:7368063,preference:'都市商务'},
{label:'温柔日常',photo:25473714,preference:'温柔优雅'},
{label:'中性简约',photo:19601323,preference:'中性简约'},
{label:'松弛自在',photo:26063371,preference:'自然松弛'},
{label:'复古街头',photo:6049193,preference:'复古街头'},
{label:'大胆一点',photo:13176685,preference:'风格探索'},
{label:'运动休闲',photo:3965576,preference:'运动休闲'}
];
