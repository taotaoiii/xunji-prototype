/* Transparent prototype rules: self-report and preference, not image measurements. */
const assessmentData={
skinQuestions:[
{id:'tight',title:'洁面后、不涂护肤品时，脸部通常是什么感觉？',hint:'回想最近两周的日常感受，不需要专门停用护理。',options:['比较舒适','偶尔有紧绷感','经常紧绷不适']},
{id:'tOil',title:'到下午，额头、鼻子一带通常怎样？',hint:'这里指T区，按你平常看到的状态选择。',options:['很少明显出油','有一些油光','经常有明显油光']},
{id:'cheekOil',title:'同一时间，两颊的出油情况如何？',hint:'和上一题放在一起，有助于理解不同区域的差异。',options:['很少出油','有少量油光','经常明显出油']},
{id:'flaking',title:'最近两周，是否注意到干燥起皮？',hint:'只记录现象，不需要判断原因。',options:['没有或很少','偶尔出现','经常出现']},
{id:'dryWeather',title:'在干燥环境或换季时，紧绷感有什么变化？',hint:'按日常经验回答即可。',options:['变化不明显','偶尔更明显','经常更明显']},
{id:'sting',title:'使用日常护肤品后，是否容易刺痛或不舒服？',hint:'不同产品可能有不同反应，这里记录整体感受。',options:['很少出现','偶尔出现','经常出现']},
{id:'red',title:'日常是否会注意到脸部泛红？',hint:'光线、运动和环境都会影响观察，不清楚可以选不确定。',options:['很少注意到','偶尔注意到','经常注意到']},
{id:'change',title:'天气或护理步骤变化时，是否容易出现不适？',hint:'例如发痒、紧绷或刺痛等主观感受。',options:['通常比较稳定','偶尔会不舒服','经常会不舒服']},
{id:'pores',title:'照镜子时，毛孔是你在意的部分吗？',hint:'这不是毛孔测量，只记录你的关注程度。',options:['不太在意','部分区域比较在意','多个区域比较在意']},
{id:'texture',title:'你对皮肤表面细腻程度的感受如何？',hint:'按平时的视觉与触感选择，不必放大拍摄。',options:['整体比较平滑','局部有粗糙感','经常感觉不够平滑']},
{id:'uniform',title:'肤色均匀程度是你在意的部分吗？',hint:'按自然光下的日常观察回答即可。',options:['不太在意','有些区域比较在意','多个区域比较在意']},
{id:'concern',title:'目前有没有持续困扰你的皮肤状况？',hint:'这道题用于决定是否先提示寻求专业帮助。',options:['没有持续困扰','偶尔有小问题','持续泛红脱皮或反复明显不适']}
],
colorQuestions:[
{id:'warmth',title:'这两组颜色，哪组更接近你的日常试色感受或偏好？',hint:'如有条件，可把相近颜色放在脸旁对照。屏幕对比仅供偏好探索。',a:{name:'暖感配色',desc:'奶油、蜜桃、暖棕',colors:['#f2dfbe','#dea887','#9c7252']},b:{name:'冷感配色',desc:'雾粉、蓝灰、冷棕',colors:['#dcc9d7','#9cacc0','#74677a']}},
{id:'value',title:'浅色和深色，你通常更喜欢哪种表达？',hint:'选择容易穿进日常的一组，不需要追求标准答案。',a:{name:'轻浅明亮',desc:'浅色占比较多',colors:['#efebe0','#c9ddd5','#d9d4e3']},b:{name:'深色沉静',desc:'深色占比较多',colors:['#344c43','#51454b','#314254']}},
{id:'chroma',title:'柔和与鲜明，你更愿意尝试哪组？',hint:'彩度选择反映穿搭意愿，不能替代个人色彩测量。',a:{name:'柔和低饱和',desc:'灰绿、雾蓝、柔粉',colors:['#a8bba7','#acbbc6','#c9aaa9']},b:{name:'鲜明高饱和',desc:'明绿、亮蓝、珊瑚',colors:['#27885e','#316cc1','#df695e']}},
{id:'contrast',title:'相邻色与强对比，哪种更像你？',hint:'比较整套搭配的感觉，也可以选不确定。',a:{name:'柔和相邻色',desc:'深浅变化较小',colors:['#cfdbc9','#b6c9b0','#9db79a']},b:{name:'清晰强对比',desc:'明暗变化更大',colors:['#f5efe2','#203d35','#f5efe2']}},
{id:'scene',title:'你最想把这份配色用在哪个场景？',hint:'这会影响报告中的行动建议。',choices:['日常通勤','商务会面','约会社交','生日纪念']}
],
palettes:{spring:['#e9c699','#f1d7ac','#dc9a79','#edb69d','#bdca92','#a8c6a6','#9fceca','#d5c984','#ccae6d','#917653'],summer:['#d8b5c3','#c9b6d3','#b5bdcf','#a9c4d0','#bad2d2','#b3c6b6','#d7cad7','#bca7b6','#8e9fab','#7e8d9f'],autumn:['#b4855e','#c69b68','#d4b58b','#b7b47c','#93976d','#76856c','#b17c69','#b89780','#786c55','#5e6d5b'],winter:['#263e55','#465a82','#6b577a','#934a65','#c06782','#397c76','#24634f','#d2dce7','#f0ecdf','#2c303a'],neutral:['#e8e4d7','#c4c5b3','#a8bbaa','#819c8e','#586f61','#c5b3a4','#cbbabd','#b6c1cc','#8a929b','#4c5c5b']},
version:'xunji-reference-rules-1.0',
skinSources:[['AAD · 基础护理与肤质','https://www.aad.org/public/everyday-care/skin-care-basics/care/skin-care-budget'],['AAD · 油性皮肤日常护理','https://www.aad.org/public/everyday-care/skin-care-basics/dry/oily-skin'],['AAD · 新产品局部试用','https://www.aad.org/public/everyday-care/skin-care-secrets/prevent-skin-problems/test-skin-care-products']]
};
