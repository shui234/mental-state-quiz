import type { Question } from '@/types/quiz'

export const questions: Question[] = [
  {
    id: 1,
    text: '期末周来临，你的状态是？',
    options: [
      { id: '1a', text: '列好完美计划表，然后拖到最后一天', scores: { ddl_warrior: 2 } },
      { id: '1b', text: '白天看不进去，晚上突然开窍', scores: { night_owl: 2 } },
      { id: '1c', text: '早早去图书馆，假装学习8小时', scores: { library_pretender: 2 } },
      { id: '1d', text: '随缘复习，能过就行', scores: { cafeteria_wanderer: 1, exam_temp_believer: 1 } },
    ],
  },
  {
    id: 2,
    text: '晚上11点，你在？',
    options: [
      { id: '2a', text: '肝DDL，奇迹发生', scores: { ddl_warrior: 2 } },
      { id: '2b', text: '躺床上刷手机，脑子停不下来', scores: { night_owl: 2 } },
      { id: '2c', text: '和室友聊人生哲学', scores: { social_battery_low: 1, night_owl: 1 } },
      { id: '2d', text: '已经睡着了，做着期末不挂的梦', scores: { emotionally_stable_tank: 1 } },
    ],
  },
  {
    id: 3,
    text: '食堂阿姨问你吃啥，你？',
    options: [
      { id: '3a', text: '\"呃……那个……\"目光在三个窗口来回飘', scores: { cafeteria_wanderer: 2 } },
      { id: '3b', text: '每次都点同一个，阿姨都认识我了', scores: { emotionally_stable_tank: 1 } },
      { id: '3c', text: '今天想尝试新窗口！然后踩雷了', scores: { startup_brain: 1, cafeteria_wanderer: 1 } },
      { id: '3d', text: '看人多的准没错！', scores: { library_pretender: 1, exam_temp_believer: 1 } },
    ],
  },
  {
    id: 4,
    text: '室友突然发起聚餐，你的反应？',
    options: [
      { id: '4a', text: '内心拒绝，但嘴上说\"好啊\"', scores: { social_battery_low: 2 } },
      { id: '4b', text: '正好饿了，走！', scores: { cafeteria_wanderer: 1, startup_brain: 1 } },
      { id: '4c', text: '去可以去，但要早回来，我有我的节奏', scores: { night_owl: 1, emotionally_stable_tank: 1 } },
      { id: '4d', text: '我可以不去吗？下次我请', scores: { social_battery_low: 1, library_pretender: 1 } },
    ],
  },
  {
    id: 5,
    text: '凌晨3点你突然有了个绝妙想法，你会？',
    options: [
      { id: '5a', text: '马上记下来，明天一定要做！', scores: { startup_brain: 2 } },
      { id: '5b', text: '继续躺着想，越想越兴奋睡不着', scores: { night_owl: 2 } },
      { id: '5c', text: '第二天醒来：昨晚我想了啥？', scores: { ddl_warrior: 1 } },
      { id: '5d', text: '算了吧，感觉不太行', scores: { emotionally_stable_tank: 1 } },
    ],
  },
  {
    id: 6,
    text: '图书馆学习，你一般？',
    options: [
      { id: '6a', text: '带上平板、笔记本、咖啡、零食，仪式感到位', scores: { library_pretender: 2 } },
      { id: '6b', text: '找个角落位子，玩手机累了顺便看书', scores: { ddl_warrior: 1, night_owl: 1 } },
      { id: '6c', text: '高效专注2小时，然后心满意足撤退', scores: { emotionally_stable_tank: 2 } },
      { id: '6d', text: '去图书馆占了位子，然后回宿舍学了', scores: { library_pretender: 1, ddl_warrior: 1 } },
    ],
  },
  {
    id: 7,
    text: '考试前一天晚上，你的复习策略？',
    options: [
      { id: '7a', text: '转发锦鲤，求捞', scores: { exam_temp_believer: 2 } },
      { id: '7b', text: '通宵抢救，赌一把', scores: { ddl_warrior: 2, night_owl: 1 } },
      { id: '7c', text: '早睡早起，明天精神好才是王道', scores: { emotionally_stable_tank: 2 } },
      { id: '7d', text: '已经放弃，在群里找重点', scores: { exam_temp_believer: 1, cafeteria_wanderer: 1 } },
    ],
  },
  {
    id: 8,
    text: '和朋友聊天，你的状态？',
    options: [
      { id: '8a', text: '打字飞快，表情包批发', scores: { startup_brain: 1, social_battery_low: 1 } },
      { id: '8b', text: '已读不回，回也是敷衍三连', scores: { social_battery_low: 2 } },
      { id: '8c', text: 'balabala停不下来，室友说我话多', scores: { startup_brain: 2 } },
      { id: '8d', text: '稳稳当当，有来有回', scores: { emotionally_stable_tank: 2 } },
    ],
  },
  {
    id: 9,
    text: '看到朋友圈大家都在晒offer/获奖/保研，你的感受？',
    options: [
      { id: '9a', text: '点赞评论走一波，然后继续刷', scores: { emotionally_stable_tank: 1 } },
      { id: '9b', text: '焦虑10分钟，然后刷过去了', scores: { night_owl: 1, ddl_warrior: 1 } },
      { id: '9c', text: '他们怎么这么厉害？我在干嘛？', scores: { library_pretender: 1, exam_temp_believer: 1 } },
      { id: '9d', text: '关我什么事，我有自己的节奏（真的佛系）', scores: { emotionally_stable_tank: 2 } },
    ],
  },
  {
    id: 10,
    text: '周末你通常？',
    options: [
      { id: '10a', text: '补觉！睡到下午不解释', scores: { night_owl: 2, ddl_warrior: 1 } },
      { id: '10b', text: '和朋友出去浪，社交充电中', scores: { startup_brain: 1, cafeteria_wanderer: 1 } },
      { id: '10c', text: '在宿舍躺尸，哪里也不想去', scores: { social_battery_low: 2, night_owl: 1 } },
      { id: '10d', text: '学习！周末是赶进度的好时机', scores: { library_pretender: 2, exam_temp_believer: 1 } },
    ],
  },
  {
    id: 11,
    text: '老师布置了一个开放性作业，你的做法？',
    options: [
      { id: '11a', text: '想出一个超棒idea，准备大干一场', scores: { startup_brain: 2 } },
      { id: '11b', text: '先放着，最后Copy一份交上去', scores: { ddl_warrior: 2, exam_temp_believer: 1 } },
      { id: '11c', text: '认真做，但总觉得不够好', scores: { library_pretender: 2 } },
      { id: '11d', text: '差不多得了，又没人看', scores: { cafeteria_wanderer: 1, emotionally_stable_tank: 1 } },
    ],
  },
  {
    id: 12,
    text: '如果用一个词形容你的日常状态？',
    options: [
      { id: '12a', text: '忙DAY（周一到周五都在赶）', scores: { ddl_warrior: 1, startup_brain: 1 } },
      { id: '12b', text: '人间观察员（一直在看别人忙）', scores: { cafeteria_wanderer: 1, night_owl: 1 } },
      { id: '12c', text: '随波逐流（没有节奏就是我的节奏）', scores: { cafeteria_wanderer: 2, social_battery_low: 1 } },
      { id: '12d', text: '岁月静好（偶尔忙，大多时候淡定）', scores: { emotionally_stable_tank: 2 } },
    ],
  },
]
