// 全国主要城市三甲医院及强势专科数据
// 数据来源：复旦医院排行榜2025 + 国家临床重点专科
const HOSPITAL_DATA = {
  "北京": [
    {name:"北京协和医院", level:"三甲", type:"综合医院", specialties:["内科","妇产科","神经科","耳鼻喉科","核医学"], rank:"A++++", fudan_rank:"全国第1"},
    {name:"中国人民解放军总医院(301)", level:"三甲", type:"综合医院", specialties:["外科","骨科","耳鼻喉科","泌尿外科","老年医学"], rank:"A++++", fudan_rank:"全国前10"},
    {name:"北京大学第一医院", level:"三甲", type:"综合医院", specialties:["肾脏内科","泌尿外科","心血管内科","妇产科"], rank:"A+++", fudan_rank:"全国前20"},
    {name:"北京安贞医院", level:"三甲", type:"心血管专科", specialties:["心血管内科","心脏大血管外科"], rank:"A+++", fudan_rank:"心血管全国前3"},
    {name:"北京天坛医院", level:"三甲", type:"神经外科专科", specialties:["神经外科","神经内科","神经影像"], rank:"A+++", fudan_rank:"神经科全国第1"},
    {name:"北京大学人民医院", level:"三甲", type:"综合医院", specialties:["骨科","血液科","心血管内科"], rank:"A+++", fudan_rank:"全国前30"},
    {name:"北京朝阳医院", level:"三甲", type:"综合医院", specialties:["呼吸科","急诊科","职业病科"], rank:"A++", fudan_rank:"呼吸科全国前5"},
    {name:"北京友谊医院", level:"三甲", type:"综合医院", specialties:["消化内科","普通外科"], rank:"A++", fudan_rank:""}
  ],
  "上海": [
    {name:"上海交通大学医学院附属瑞金医院", level:"三甲", type:"综合医院", specialties:["血液科","内分泌科","心血管内科","消化内科"], rank:"A++++", fudan_rank:"全国前5"},
    {name:"复旦大学附属中山医院", level:"三甲", type:"综合医院", specialties:["心血管内科","肝肿瘤外科","心脏大血管外科"], rank:"A++++", fudan_rank:"全国前5"},
    {name:"复旦大学附属华山医院", level:"三甲", type:"综合医院", specialties:["神经外科","神经内科","皮肤科","感染科"], rank:"A++++", fudan_rank:"全国前10"},
    {name:"上海交通大学医学院附属仁济医院", level:"三甲", type:"综合医院", specialties:["消化内科","风湿免疫科","泌尿外科"], rank:"A+++", fudan_rank:"全国前20"},
    {name:"海军军医大学第二附属医院(长征医院)", level:"三甲", type:"综合医院", specialties:["骨科","脊柱外科","神经外科"], rank:"A+++", fudan_rank:"骨科全国前5"},
    {name:"上海市第六人民医院", level:"三甲", type:"综合医院", specialties:["骨科","内分泌科"], rank:"A++", fudan_rank:"骨科全国前10"},
    {name:"上海交通大学医学院附属新华医院", level:"三甲", type:"综合医院", specialties:["儿科","发育行为儿科"], rank:"A++", fudan_rank:""}
  ],
  "广州": [
    {name:"中山大学附属第一医院", level:"三甲", type:"综合医院", specialties:["普通外科","神经内科","肾内科"], rank:"A++++", fudan_rank:"全国前15"},
    {name:"南方医科大学南方医院", level:"三甲", type:"综合医院", specialties:["消化内科","创伤骨科","神经内科"], rank:"A+++", fudan_rank:"全国前30"},
    {name:"广东省人民医院", level:"三甲", type:"心血管专科", specialties:["心血管内科","心脏大血管外科"], rank:"A+++", fudan_rank:"心血管全国前10"},
    {name:"广州医科大学附属第一医院", level:"三甲", type:"综合医院", specialties:["呼吸科","胸外科"], rank:"A+++", fudan_rank:"呼吸科全国第1"},
    {name:"中山大学附属第三医院", level:"三甲", type:"综合医院", specialties:["感染科","精神心理科","普通外科"], rank:"A++", fudan_rank:""},
    {name:"中山大学肿瘤防治中心", level:"三甲", type:"肿瘤专科", specialties:["肿瘤内科","肿瘤外科","放疗科"], rank:"A+++", fudan_rank:"肿瘤全国前5"},
    {name:"中山大学附属眼科医院", level:"三甲", type:"眼科专科", specialties:["眼科"], rank:"A+++", fudan_rank:"眼科全国第1"}
  ],
  "深圳": [
    {name:"深圳市人民医院", level:"三甲", type:"综合医院", specialties:["呼吸科","骨科","心血管内科"], rank:"A++", fudan_rank:""},
    {name:"北京大学深圳医院", level:"三甲", type:"综合医院", specialties:["生殖医学科","骨科","普通外科"], rank:"A++", fudan_rank:""},
    {name:"香港大学深圳医院", level:"三甲", type:"综合医院", specialties:["全科","肿瘤科","妇产科"], rank:"A+", fudan_rank:""},
    {name:"深圳市第二人民医院", level:"三甲", type:"综合医院", specialties:["血液科","神经外科"], rank:"A++", fudan_rank:""},
    {name:"南方医科大学深圳医院", level:"三甲", type:"综合医院", specialties:["消化内科","骨科"], rank:"A+", fudan_rank:""}
  ],
  "成都": [
    {name:"四川大学华西医院", level:"三甲", type:"综合医院", specialties:["放射科","病理科","麻醉科","神经外科","内分泌科"], rank:"A++++", fudan_rank:"全国第2"},
    {name:"四川省人民医院", level:"三甲", type:"综合医院", specialties:["心血管内科","老年医学","急诊科"], rank:"A+++", fudan_rank:"全国前50"},
    {name:"四川大学华西口腔医院", level:"三甲", type:"口腔专科", specialties:["口腔科","口腔颌面外科"], rank:"A++++", fudan_rank:"口腔全国第1"},
    {name:"成都中医药大学附属医院", level:"三甲", type:"中医院", specialties:["中医内科","针灸科","中医骨科"], rank:"A++", fudan_rank:""}
  ],
  "武汉": [
    {name:"华中科技大学同济医学院附属同济医院", level:"三甲", type:"综合医院", specialties:["妇产科","泌尿外科","心血管内科"], rank:"A++++", fudan_rank:"全国前10"},
    {name:"华中科技大学同济医学院附属协和医院", level:"三甲", type:"综合医院", specialties:["血液科","心血管内科","普通外科"], rank:"A++++", fudan_rank:"全国前15"},
    {name:"武汉大学人民医院", level:"三甲", type:"综合医院", specialties:["心血管内科","精神卫生科"], rank:"A+++", fudan_rank:""},
    {name:"武汉大学中南医院", level:"三甲", type:"综合医院", specialties:["肿瘤科","神经外科"], rank:"A++", fudan_rank:""}
  ],
  "南京": [
    {name:"江苏省人民医院(南京医科大学第一附属医院)", level:"三甲", type:"综合医院", specialties:["心血管内科","康复科","妇科"], rank:"A+++", fudan_rank:"全国前30"},
    {name:"南京鼓楼医院", level:"三甲", type:"综合医院", specialties:["骨科","风湿免疫科","消化内科"], rank:"A+++", fudan_rank:"全国前50"},
    {name:"东部战区总医院", level:"三甲", type:"综合医院", specialties:["肾脏内科","普外科"], rank:"A++", fudan_rank:""}
  ],
  "杭州": [
    {name:"浙江大学医学院附属第一医院", level:"三甲", type:"综合医院", specialties:["传染病科","肝胆外科","血液科"], rank:"A++++", fudan_rank:"全国前10"},
    {name:"浙江大学医学院附属第二医院", level:"三甲", type:"综合医院", specialties:["心血管内科","神经外科","急诊科"], rank:"A++++", fudan_rank:"全国前20"},
    {name:"浙江大学医学院附属邵逸夫医院", level:"三甲", type:"综合医院", specialties:["消化内科","微创外科"], rank:"A+++", fudan_rank:""}
  ],
  "重庆": [
    {name:"重庆医科大学附属第一医院", level:"三甲", type:"综合医院", specialties:["神经内科","妇产科","内分泌科"], rank:"A+++", fudan_rank:"全国前50"},
    {name:"陆军军医大学第一附属医院(西南医院)", level:"三甲", type:"综合医院", specialties:["烧伤科","肝胆外科","感染科"], rank:"A+++", fudan_rank:""},
    {name:"重庆医科大学附属第二医院", level:"三甲", type:"综合医院", specialties:["消化内科","肝病科"], rank:"A++", fudan_rank:""}
  ],
  "西安": [
    {name:"西安交通大学第一附属医院", level:"三甲", type:"综合医院", specialties:["心血管内科","泌尿外科","肾内科"], rank:"A+++", fudan_rank:"全国前50"},
    {name:"空军军医大学西京医院", level:"三甲", type:"综合医院", specialties:["消化内科","骨科","整形外科"], rank:"A+++", fudan_rank:"全国前50"}
  ],
  "天津": [
    {name:"天津医科大学总医院", level:"三甲", type:"综合医院", specialties:["神经内科","神经外科","心血管内科"], rank:"A+++", fudan_rank:""},
    {name:"天津市第一中心医院", level:"三甲", type:"综合医院", specialties:["器官移植","消化内科"], rank:"A++", fudan_rank:""}
  ],
  "长沙": [
    {name:"中南大学湘雅医院", level:"三甲", type:"综合医院", specialties:["神经内科","神经外科","骨科"], rank:"A++++", fudan_rank:"全国前15"},
    {name:"中南大学湘雅二医院", level:"三甲", type:"综合医院", specialties:["精神卫生科","代谢内分泌科","心血管内科"], rank:"A+++", fudan_rank:"精神科全国前3"},
    {name:"湖南省人民医院", level:"三甲", type:"综合医院", specialties:["急诊科","普通外科"], rank:"A++", fudan_rank:""}
  ],
  "沈阳": [
    {name:"中国医科大学附属第一医院", level:"三甲", type:"综合医院", specialties:["内分泌科","皮肤科","呼吸科"], rank:"A+++", fudan_rank:"全国前30"},
    {name:"盛京医院", level:"三甲", type:"综合医院", specialties:["妇产科","儿科"], rank:"A+++", fudan_rank:""}
  ],
  "哈尔滨": [
    {name:"哈尔滨医科大学附属第一医院", level:"三甲", type:"综合医院", specialties:["心血管内科","神经外科"], rank:"A+++", fudan_rank:""},
    {name:"哈尔滨医科大学附属第二医院", level:"三甲", type:"综合医院", specialties:["心血管内科","麻醉科"], rank:"A+++", fudan_rank:""}
  ],
  "济南": [
    {name:"山东大学齐鲁医院", level:"三甲", type:"综合医院", specialties:["心血管内科","神经内科","消化内科"], rank:"A+++", fudan_rank:"全国前30"},
    {name:"山东省立医院", level:"三甲", type:"综合医院", specialties:["妇产科","儿科"], rank:"A++", fudan_rank:""}
  ],
  "郑州": [
    {name:"郑州大学第一附属医院", level:"三甲", type:"综合医院", specialties:["心血管内科","神经外科","肿瘤科"], rank:"A+++", fudan_rank:"全国前30"},
    {name:"河南省人民医院", level:"三甲", type:"综合医院", specialties:["心血管内科","眼科"], rank:"A++", fudan_rank:""}
  ],
  "福州": [
    {name:"福建医科大学附属协和医院", level:"三甲", type:"综合医院", specialties:["心血管内科","血液科"], rank:"A++", fudan_rank:""},
    {name:"福建省立医院", level:"三甲", type:"综合医院", specialties:["急诊科","心血管内科"], rank:"A++", fudan_rank:""}
  ],
  "合肥": [
    {name:"安徽医科大学第一附属医院", level:"三甲", type:"综合医院", specialties:["皮肤科","神经内科"], rank:"A++", fudan_rank:""},
    {name:"中国科学技术大学附属第一医院(安徽省立医院)", level:"三甲", type:"综合医院", specialties:["神经外科","心血管内科"], rank:"A++", fudan_rank:""}
  ],
  "昆明": [
    {name:"昆明医科大学第一附属医院", level:"三甲", type:"综合医院", specialties:["皮肤科","神经内科"], rank:"A++", fudan_rank:""}
  ],
  "贵阳": [
    {name:"贵州医科大学附属医院", level:"三甲", type:"综合医院", specialties:["感染科","呼吸科"], rank:"A++", fudan_rank:""}
  ],
  "兰州": [
    {name:"兰州大学第一医院", level:"三甲", type:"综合医院", specialties:["心血管内科"], rank:"A++", fudan_rank:""}
  ],
  "乌鲁木齐": [
    {name:"新疆医科大学第一附属医院", level:"三甲", type:"综合医院", specialties:["心血管内科","骨科"], rank:"A++", fudan_rank:""}
  ],
  "呼和浩特": [
    {name:"内蒙古医科大学附属医院", level:"三甲", type:"综合医院", specialties:["骨科","神经内科"], rank:"A+", fudan_rank:""}
  ],
  "南宁": [
    {name:"广西医科大学第一附属医院", level:"三甲", type:"综合医院", specialties:["心血管内科","呼吸科"], rank:"A++", fudan_rank:""}
  ],
  "海口": [
    {name:"海南省人民医院", level:"三甲", type:"综合医院", specialties:["心血管内科","神经外科"], rank:"A+", fudan_rank:""}
  ],
  "太原": [
    {name:"山西医科大学第一医院", level:"三甲", type:"综合医院", specialties:["神经内科","精神卫生科"], rank:"A++", fudan_rank:""}
  ],
  "石家庄": [
    {name:"河北医科大学第二医院", level:"三甲", type:"综合医院", specialties:["神经内科","心血管内科"], rank:"A++", fudan_rank:""}
  ],
  "南昌": [
    {name:"南昌大学第一附属医院", level:"三甲", type:"综合医院", specialties:["呼吸科","神经内科"], rank:"A++", fudan_rank:""}
  ],
  "长春": [
    {name:"吉林大学第一医院", level:"三甲", type:"综合医院", specialties:["神经内科","心血管内科"], rank:"A+++", fudan_rank:""}
  ],
  "拉萨": [
    {name:"西藏自治区人民医院", level:"三甲", type:"综合医院", specialties:["内科","外科"], rank:"A+", fudan_rank:""}
  ],
  "西宁": [
    {name:"青海大学附属医院", level:"三甲", type:"综合医院", specialties:["内科","外科"], rank:"A+", fudan_rank:""}
  ],
  "银川": [
    {name:"宁夏医科大学总医院", level:"三甲", type:"综合医院", specialties:["内科","外科"], rank:"A+", fudan_rank:""}
  ],
  "广州（佛山方向）": [
    {name:"佛山市第一人民医院", level:"三甲", type:"综合医院", specialties:["普通外科","神经内科"], rank:"A++", fudan_rank:""},
    {name:"佛山市中医院", level:"三甲", type:"中医院", specialties:["中医骨科","针灸科"], rank:"A+", fudan_rank:""}
  ],
  "广州（东莞方向）": [
    {name:"东莞市人民医院", level:"三甲", type:"综合医院", specialties:["心血管内科","骨科"], rank:"A+", fudan_rank:""}
  ],
  "深圳（东莞方向）": [
    {name:"东莞市松山湖中心医院", level:"三甲", type:"综合医院", specialties:["心血管内科"], rank:"A+", fudan_rank:""}
  ]
};

// 所有专科列表（用于筛选）
const ALL_SPECIALTIES = ["内科","外科","妇产科","儿科","心血管内科","心脏大血管外科","神经内科","神经外科","骨科","呼吸科","消化内科","肾脏内科","血液科","内分泌科","风湿免疫科","感染科","皮肤科","泌尿外科","肝胆外科","普通外科","肿瘤内科","肿瘤外科","放疗科","急诊科","康复科","精神卫生科","眼科","耳鼻喉科","口腔","中医","麻醉科","病理科","放射科","核医学","老年医学","职业病科","胸外科","生殖医学科","全科","创伤骨科","脊柱外科","神经影像","肝肿瘤外科","微创外科","器官移植","烧伤科","整形外科","发育行为儿科","针灸科","中医骨科","中医内科","代谢内分泌科"];

// 城市→省份映射
const CITY_TO_PROVINCE = {
  "北京":"北京","上海":"上海","广州":"广东","深圳":"广东","成都":"四川",
  "武汉":"湖北","南京":"江苏","杭州":"浙江","重庆":"重庆","西安":"陕西",
  "天津":"天津","长沙":"湖南","沈阳":"辽宁","哈尔滨":"黑龙江","济南":"山东",
  "郑州":"河南","福州":"福建","合肥":"安徽","昆明":"云南","贵阳":"贵州",
  "兰州":"甘肃","乌鲁木齐":"新疆","呼和浩特":"内蒙古","南宁":"广西",
  "海口":"海南","太原":"山西","石家庄":"河北","南昌":"江西","长春":"吉林",
  "拉萨":"西藏","西宁":"青海","银川":"宁夏",
  "广州（佛山方向）":"广东","广州（东莞方向）":"广东","深圳（东莞方向）":"广东"
};
