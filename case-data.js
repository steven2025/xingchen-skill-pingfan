/* 平方轮椅出海记：跨文化沟通破局之道
   互动案例数据 · 基于中国管理案例共享中心案例库教学案例改编
   - 学生界面只显示「决策一 / 决策二」，origin（case/counter）只存数据层
   - 案例原文那条在各场景位置：S1=②、S2=①、S3=②（已打乱）
   - 固定机位：所有 shot 不设 focus，引擎不推镜（按用户长期偏好）
*/
window.CASE_DATA = (function () {
  var PORT = {
    zj: 'assets/char-zhujian.jpg',   // 朱剑
    jack: 'assets/char-jack.jpg',    // 杰克
    martin: 'assets/char-martin.jpg',// 马丁
    ue: 'assets/char-ueshima.jpg',   // 上岛
    lin: 'assets/char-lin.jpg'       // 林先生
  };

  function person(id, name, role, speaking, dim) {
    return '<div class="actor ' + id + (speaking ? ' speaking' : '') + (dim ? ' dim' : '') + '">' +
      '<div class="avatar"><img src="' + PORT[id] + '" alt="' + name + '"></div>' +
      '<div class="namePlate"><b>' + name + '</b><span>' + role + '</span></div></div>';
  }

  function room(list, sp, bubble, head) {
    var acts = list.map(function (a) {
      return person(a.id, a.name, a.role, sp === a.id, !!sp && sp !== a.id);
    }).join('');
    return '<div class="meeting">' +
      (head ? '<div class="meetHead">' + head + '</div>' : '') +
      (bubble ? '<div class="bubble">' + bubble + '</div>' : '') +
      '<div class="camLayer"><div class="seatRow">' + acts + '</div><div class="tableBar"></div></div></div>';
  }

  function fx(html) { return '<div class="fxCenter">' + html + '</div>'; }

  function titleCard(kicker, h2, p, note) {
    return fx('<div class="titleCard"><div class="tcKicker">' + kicker + '</div><h2>' + h2 + '</h2>' +
      '<p>' + p + '</p><div class="tcRule"></div><div class="tcNote">' + note + '</div></div>');
  }

  function dateCard(big, mid, sml) {
    return fx('<div class="dateCard"><div class="big">' + big + '</div><div class="mid">' + mid +
      '</div><div class="sml">' + sml + '</div></div>');
  }

  function docCard(tag, h4, items, seal, simTag) {
    return fx('<div class="docCard"><div class="docTag">' + tag + '</div><h4>' + h4 +
      (simTag ? '<span class="simTag">教学模拟</span>' : '') + '</h4><ul>' +
      items.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' +
      (seal ? '<div class="docSeal">' + seal + '</div>' : '') + '</div>');
  }

  function quoteCard(qTag, qText, qMeta) {
    return fx('<div class="quoteCard"><div class="qTag">' + qTag + '</div><div class="qText">' + qText +
      '</div><div class="qMeta">' + qMeta + '</div></div>');
  }

  function issuePanel(title, chips) {
    return fx('<div class="issuePanel"><h4>' + title + '</h4><div class="chipRow">' +
      chips.map(function (c) { return '<span class="issueChip ' + (c.cls || '') + '">' + c.t + '</span>'; }).join('') +
      '</div></div>');
  }

  function board(o) {
    var n = o.nodes.length, x0 = 90, x1 = 910, step = n > 1 ? (x1 - x0) / (n - 1) : 0;
    var g = '<line x1="50" y1="150" x2="950" y2="150" stroke="#3a4c6c" stroke-width="3"/>';
    o.nodes.forEach(function (nd, i) {
      var x = x0 + step * i, act = !!nd.active;
      g += '<circle cx="' + x + '" cy="150" r="' + (act ? 15 : 10) + '" fill="' + (act ? '#ffd27e' : '#16213a') +
        '" stroke="' + (act ? '#ffd27e' : '#6b7f9f') + '" stroke-width="3"/>';
      g += '<text x="' + x + '" y="112" text-anchor="middle" fill="' + (act ? '#ffd27e' : '#9db0cc') +
        '" font-size="27" font-weight="700">' + nd.date + '</text>';
      g += '<text x="' + x + '" y="192" text-anchor="middle" fill="#dce6f5" font-size="23">' + nd.l1 + '</text>';
      if (nd.l2) g += '<text x="' + x + '" y="220" text-anchor="middle" fill="#93a3bd" font-size="20">' + nd.l2 + '</text>';
    });
    g += '<rect x="40" y="262" width="430" height="168" rx="16" fill="rgba(74,108,247,0.10)" stroke="rgba(107,140,255,0.35)" stroke-width="2"/>';
    g += '<text x="64" y="342" fill="' + o.metricColor + '" font-size="' + o.metricSize + '" font-weight="800">' + o.metric + '</text>';
    g += '<text x="64" y="388" fill="#a9b9d4" font-size="23">' + o.metricLabel + '</text>';
    g += '<text x="64" y="415" fill="#7d8ca6" font-size="17">' + o.metricNote + '</text>';
    g += '<text x="500" y="292" fill="#8fa0bd" font-size="21">看到的变化</text>';
    g += '<text x="500" y="328" fill="#dce6f5" font-size="24">' + o.take1 + '</text>';
    g += '<text x="500" y="378" fill="#8fa0bd" font-size="21">尚未解决</text>';
    g += '<text x="500" y="414" fill="#dce6f5" font-size="24">' + o.take2 + '</text>';
    g += '<text x="40" y="458" fill="#7d8ca6" font-size="16">' + o.note + '</text>';
    var list = o.nodes.map(function (nd) {
      return '<div class="blRow"><b>' + nd.date + '</b><span>' + nd.l1 + (nd.l2 ? ' · ' + nd.l2 : '') + '</span></div>';
    }).join('');
    return '<div class="boardWrap"><div class="boardHead"><span class="boardTitle">' + o.title + '</span>' +
      '<span class="tagBadge ' + (o.sim ? 'sim' : 'fact') + '">' + (o.sim ? '教学模拟' : '案例事实') + '</span></div>' +
      '<svg class="boardSvg" viewBox="0 0 1000 470" preserveAspectRatio="xMidYMid meet">' + g + '</svg>' +
      '<div class="boardList">' + list +
      '<div class="blMetric"><b>' + o.metric + '</b><span>' + o.metricLabel + '</span></div>' +
      '<div class="blTake"><b>看到的变化：</b>' + o.take1 + '<br><b>尚未解决：</b>' + o.take2 +
      '<br><span style="color:#7d8ca6">' + o.note + '</span></div></div></div>';
  }

  var CAST = {
    zj: { id: 'zj', name: '朱剑', role: '平方轮椅 · 董事长' },
    jack: { id: 'jack', name: '杰克', role: '法国合作伙伴' },
    martin: { id: 'martin', name: '马丁', role: '杰克之子' },
    ue: { id: 'ue', name: '上岛先生', role: '日本代理商' },
    lin: { id: 'lin', name: '林先生', role: '新加坡门店负责人' }
  };
  function head(left, center, right) {
    return '<span class="deptTag d2">' + left + '</span><span>' + center + '</span><span class="deptTag d1">' + right + '</span>';
  }

  return {
    meta: {
      title: '平方轮椅出海记：跨文化沟通破局之道',
      subtitle: '三个海外市场，三次跨文化决策 · 互动教学案例',
      authorHtml: '<b>案例原文：</b>平方轮椅出海记：跨文化沟通破局之道（王颖晖、石玥莹、廖茂君、朱剑；西北工业大学管理学院 / 常熟市平方轮椅有限公司）<br>' +
        '<b>来源：</b>中国管理案例共享中心案例库 · 本案例只供课堂讨论之用<br>' +
        '<b>互动改编：</b>星辰超级智能体 · 文本案例转互动视频案例助手（案例事实与教学模拟分色标注）',
      bgText: '江苏常熟的平方轮椅成立于 2010 年，2017 年从法国市场切入，随后进入俄罗斯、日本、马来西亚与新加坡。' +
        '2023 年中国电动轮椅市场规模达 77.86 亿元，公司年产能力 3.6 万辆，长三角区域市场份额 6.3%。' +
        '本案例聚焦三处撞墙时刻：法国的价格冲突、日本的集体决策、新加坡的合规流程。',
      roleText: '你代入<b>朱剑</b>——平方轮椅董事长。三个场景各需一次决策；<b>两条做法在当时都说得通</b>，' +
        '差别只在事后看到的结果。',
      kps: ['霍夫斯泰德维度', '高低语境与信任', '冲突归因', '机制固化'],
      tips: [
        '点击「开始案例」后才会出声（晓晓 · 女声旁白）',
        '每个场景一次决策，可回看另一条路径',
        '场景反思提交后给参考答案，不能重答',
        '顶部「📄 案例原文」可随时查看原文节选'
      ],
      facts: '案例事实与教学模拟已分别标注；原文未载明的日期与数字未做补充，界面标注「原文未载明」。',
      countdownSec: 30,
      cameraScale: 1.0,
      bg: { port: 'assets/bg-port.jpg', meeting: 'assets/bg-meeting.jpg', cafe: 'assets/bg-cafe.jpg', office: 'assets/bg-office.jpg' },
      bgSvg: {},
      names: { zj: '朱剑', jack: '杰克', martin: '马丁', ue: '上岛', lin: '林先生' },
      choicePrompt: '朱剑接下来会怎么做？'
    },

    opening: [
      {
        id: 'o0', bg: 'port',
        stage: function () {
          return titleCard('跨文化管理 · 互动案例', '平方轮椅出海记', '跨文化沟通破局之道',
            '案例原文：中国管理案例共享中心案例库<br>互动改编：星辰超级智能体');
        }
      },
      {
        id: 'o1', bg: 'port',
        stage: function () {
          return fx('<div class="quoteCard"><div class="qTag">上 海 港 · 清 晨</div>' +
            '<div class="qText">十台印有欧盟 CE 认证标识的电动轮椅正被装入集装箱，即将发往里昂。</div>' +
            '<div class="qMeta">依据案例原文引言改写</div></div>');
        }
      },
      {
        id: 'o2', bg: 'port',
        stage: function () { return dateCard('2017.9.13', '巴黎获得 2024 年夏季残奥会主办权', '朱剑在办公室看季度报表时，停住了翻页的手指'); }
      },
      {
        id: 'o3', bg: 'port',
        stage: function () {
          return board({
            title: '为什么是法国', sim: false,
            metric: '77.86 亿元', metricSize: 62, metricColor: '#ffd27e',
            metricLabel: '2023 年中国电动轮椅市场规模', metricNote: '数据出自案例原文',
            nodes: [
              { date: '2025', l1: '欧盟要求', l2: '公交无障碍改造' },
              { date: '12%', l1: '法国轮椅年更新量', l2: '存在缺口' },
              { date: '3.6 万辆', l1: '平方轮椅年产能力', l2: '区域份额 6.3%', active: true }
            ],
            take1: '欧盟新规 + 残奥东道主 = 需求提前兑现',
            take2: '品牌影响力未进全国前十',
            note: '节点数值均出自案例原文；时间线为原文载明的政策节点。'
          });
        }
      },
      {
        id: 'o4', bg: 'port',
        stage: function () {
          return fx('<div class="decisionSetup"><div class="dsK">你 的 角 色</div><h3>朱剑 · 董事长</h3>' +
            '<div class="dsQ">三个场景，三次决策：法国的价格、日本的流程、新加坡的规矩。<br>' +
            '每次都有两条做法在当时都说得通——你选一条，走一遍再看另一条。</div></div>');
        }
      }
    ],

    scenes: [
      /* ================= 场景一 ================= */
      {
        id: 'S1', name: '场景一·里昂定价',
        prompt: '朱剑已经让了 3%，对方还在压价。这一刻，他怎么接？',
        reflect: {
          question: '（单选）离席两天后杰克回头，价格最后按朱剑的条件定下来。这段经历最能说明什么？',
          options: [
            '法国买方压价多是谈判手法，目的是探到最优价',
            '只要态度够硬，就能拿下法国客户',
            '杰克看不起中国供应商，所以才一再压价'
          ],
          answer: 0,
          explain: '参考答案是第一项。原文写法国人谈判“目的性强、喜欢虚张声势来争取利好”，朱剑事后也自问“难道他只是简单地想要寻求一个最优价”。' +
            '第二项把一次结果当成规律——原文里对方确实去接触过周边供应商；第三项是朱剑当时的民族情结归因，原文并未证实。'
        },
        intro: [
          { id: 's1_0', bg: 'meeting', stage: function () { return dateCard('签约之后', '出口加拿大的新产品进入打样阶段', '具体日期原文未载明'); } },
          {
            id: 's1_1', bg: 'meeting',
            stage: function () {
              return docCard('B O M · 三方讨论', '法国、加拿大、中国三方在中国碰头两天，形成 BOM 表', [
                '朱剑前期未收取任何费用，投入模具费打样三件',
                '一件发法国，一件发加拿大，一件留在中国作留样',
                '三方团队都对样品提出改进意见，技术需要协商'
              ], 'BOM', false);
            }
          },
          {
            id: 's1_2', bg: 'meeting',
            stage: function () {
              return room([CAST.zj, CAST.jack], 'jack', '你们报价 25 美元的金属支架，网上同样材料只要 8 美元。',
                head('平方轮椅', '里昂 · 面向加拿大渠道的新品定价会', '杰克团队'));
            }
          },
          {
            id: 's1_3', bg: 'meeting',
            stage: function () {
              return docCard('红 色 表 格 · 买 方 测 算', '按中国市场价格算，总成本最多 130 美元', [
                '轴承：你们报 4 美元多，印度工厂同款只要 8 毛',
                '我们特意加了 1.8 美元利润，这在行业里算较高的一档',
                '朱剑已让 3% —— 半天拉锯的结果'
              ], '130 USD', false);
            }
          }
        ],
        options: [
          {
            key: 'A', uiName: '决策一', idx: '①', badge: '场景一 · 后果回放',
            label: '请对方说明目标价与采购量的关系，把 BOM 逐项摊开核对',
            shots: [
              {
                id: 's1_a1', bg: 'meeting',
                stage: function () {
                  return room([CAST.zj, CAST.jack], 'zj', '请把你们的目标价和年采购量放在一起说，我们把 BOM 一项一项对。',
                    head('平方轮椅', '里昂 · 会议室', '杰克团队'));
                }
              },
              {
                id: 's1_a2', bg: 'meeting',
                stage: function () {
                  return room([CAST.jack, CAST.zj], 'jack', '我要的不是最低价，是能给加拿大渠道的最优价。',
                    head('杰克团队', '里昂 · 会议室', '平方轮椅'));
                }
              },
              {
                id: 's1_a3', bg: 'meeting',
                stage: function () {
                  return docCard('谈 判 拆 解', '分歧被拆成两件事（教学模拟）', [
                    '量与价：年采购量上台阶，单价按阶梯下调',
                    '固定投入：欧盟认证费、模具费由谁承担，单列出来',
                    '材质差异：航空级铝合金三个月的抗压测试，写进技术附件'
                  ], 'SPLIT', true);
                }
              },
              {
                id: 's1_a4', bg: 'meeting',
                stage: function () {
                  return board({
                    title: '态势板 · 场景一·决策一（教学模拟）', sim: true,
                    metric: '未签约', metricSize: 56, metricColor: '#ffbf99',
                    metricLabel: '当天谈判结果', metricNote: '推演：两条线索都被摊开',
                    nodes: [
                      { date: '第1天', l1: '三方碰头', l2: 'BOM 成形' },
                      { date: '第2天', l1: '价格拉锯', l2: '已让 3%' },
                      { date: '当天', l1: '拆结构', l2: '量价 + 固定投入', active: true },
                      { date: '待定', l1: '下一轮', l2: '未签约' }
                    ],
                    take1: '真实诉求露头：渠道最优价',
                    take2: '成本结构一次亮完，议价空间被压缩',
                    note: '本板为教学模拟推演，原文未记载此路径的结局。'
                  });
                }
              }
            ],
            review: {
              head: '场景一回看 · 决策一', tag: 'sim', tagText: '结局为教学模拟',
              gist: '<span class="lbl">走向：</span>价格从“总数之争”拆成“结构之争”，谈判没有断，但当天未签约。',
              gains: '保住对话，摸到对方真实目标——不是压价本身，而是加拿大渠道的最优价。',
              costs: '完整成本结构一次摊开，后续议价空间被压缩；也没有给对方明确的边界信号。'
            }
          },
          {
            key: 'B', uiName: '决策二', idx: '②', badge: '场景一 · 后果回放',
            label: '起身离席，当场宣布项目终止',
            shots: [
              {
                id: 's1_b1', bg: 'meeting',
                stage: function () {
                  return room([CAST.jack, CAST.zj], 'jack', '你们这完全是在浪费彼此的时间！',
                    head('杰克团队', '里昂 · 会议室', '平方轮椅'));
                }
              },
              {
                id: 's1_b2', bg: 'meeting',
                stage: function () {
                  return room([CAST.zj], 'zj', '那我只能宣布项目终止了，我们的时间都很宝贵。',
                    head('平方轮椅', '里昂 · 会议室', ''));
                }
              },
              {
                id: 's1_b3', bg: 'meeting',
                stage: function () {
                  return fx('<div class="closeCard"><h3>会议室空了</h3>' +
                    '<p>门被重重带上，杰克团队留在空旷的会议室里。<br>身后传来一句：<br>「那我们只能去跟周边的供应商合作了！」</p>' +
                    '<div class="flow">离 席 · 谈 判 中 断</div>' +
                    '<p><span style="color:#8fa0bd">原文：法兰西也不是哪里都盛开玫瑰，你有刺，我也有棘。</span></p></div>');
                }
              },
              {
                id: 's1_b4', bg: 'meeting',
                stage: function () {
                  return docCard('第 三 天 · 他 们 回 来 了', '朱剑没有降价，还提高了最小起订量', [
                    '杰克团队出去碰了一鼻子灰，只能回来谈继续合作',
                    '提出拿回前期投入的模具费用',
                    '杰克这次没有压价，双方顺利确定新产品的价格',
                    '朱剑随后自问：他要的是最优价，还是大客户的优越感？'
                  ], 'DEAL', false);
                }
              },
              {
                id: 's1_b5', bg: 'meeting',
                stage: function () {
                  return quoteCard('朱 剑 的 疑 问', '「难道他只是简单地想要寻求一个最优价，而并不是想展现他发达国家大客户的优越感？」',
                    '案例原文 · 谈判结束后朱剑的自我追问');
                }
              }
            ],
            review: {
              head: '场景一回看 · 决策二', tag: 'fact', tagText: '结局出自案例原文',
              gist: '<span class="lbl">走向：</span>离席两天后对方回头，价格按朱剑的条件确定，最小起订量提高、模具费收回。',
              gains: '守住价格与条件，也验证了对方的压价带有“虚张声势”的成分。',
              costs: '关系一度濒临破裂；朱剑事后仍在猜对方动机，认知层面的疑问并未解决。'
            }
          }
        ]
      },

      /* ================= 场景二 ================= */
      {
        id: 'S2', name: '场景二·东京首访',
        prompt: '一个月，是拖延还是流程？朱剑手里还捏着回程机票。',
        reflect: {
          question: '（单选）上岛说要“沟通一个月”时，朱剑以为是被拖延。这个判断偏差主要来自哪一层差异？',
          options: [
            '决策方式：日本企业倾向集体决策，个人不能当场拍板',
            '时间观念：日本客户普遍不守时',
            '价格敏感度：日本客户更在意价格'
          ],
          answer: 0,
          explain: '参考答案是第一项。原文写“后来朱剑才了解到，日本是喜欢集体决策的”。' +
            '第二项与原文相反：上岛提前五分钟到，邮件当天回；第三项也与原文相反：日方对价格敏感度不高，更看重品质与售后。'
        },
        intro: [
          { id: 's2_0', bg: 'cafe', stage: function () { return dateCard('2017 初秋', '东京 · 早上 8 点的约会', '朱剑坐的是隔夜末班飞机'); } },
          {
            id: 's2_1', bg: 'cafe',
            stage: function () {
              return room([CAST.zj, CAST.ue], 'zj', '初次见面，请多关照。',
                head('平方轮椅 · 朱剑', '东京 · 酒店咖啡厅（提前 15 分钟到）', '日本代理商 · 提前 5 分钟到'));
            }
          },
          {
            id: 's2_2', bg: 'cafe',
            stage: function () {
              return fx('<div class="quoteCard"><div class="qTag">对 方 的 回 应</div>' +
                '<div class="qText">「很高兴和朱先生见面。」</div>' +
                '<div class="qMeta">上岛用中文回应，气氛一下子变得很温暖（案例原文）</div></div>');
            }
          },
          {
            id: 's2_3', bg: 'cafe',
            stage: function () {
              return issuePanel('上 岛 的 三 个 问 题 · 直 接 了 当', [
                { t: '品质：日本用户平均使用 10 年以上，故障率须低于 0.5%', cls: 'red' },
                { t: '售后：48 小时内上门，工程师须持日本福祉器械认证' },
                { t: '文化适配：高度符合日本人身高，界面用日语汉字而非翻译', cls: 'gold' }
              ]);
            }
          },
          {
            id: 's2_4', bg: 'cafe',
            stage: function () {
              return docCard('朱 剑 的 回 应', '不反驳、不解释，直接出材料', [
                '出具现有产品的检测报告与用户使用情况',
                '针对日本房屋空间特点做设计改动',
                '电动轮椅可原地转向，做到最小转弯半径'
              ], 'R&D', false);
            }
          },
          {
            id: 's2_5', bg: 'cafe',
            stage: function () {
              return quoteCard('临 走 前', '「还需要与公司相关人员再做一系列沟通，时间是一个月。」',
                '上岛的表态让朱剑摸不到头脑（案例原文）');
            }
          }
        ],
        options: [
          {
            key: 'A', uiName: '决策一', idx: '①', badge: '场景二 · 后果回放',
            label: '接受一个月，同时提出次日参观对方公司、接触销售与售后',
            shots: [
              {
                id: 's2_a1', bg: 'cafe',
                stage: function () {
                  return room([CAST.zj, CAST.ue], 'zj', '既然要一个月，明天我想到贵公司看看日本市场的产品，也算学习。',
                    head('平方轮椅 · 朱剑', '东京 · 次日', '日本代理商'));
                }
              },
              {
                id: 's2_a2', bg: 'cafe',
                stage: function () {
                  return fx('<div class="quoteCard"><div class="qTag">临 别 的 礼 物</div>' +
                    '<div class="qText">一个 3D 打印的篮球轮椅模型——公司最新的运动级高端产品。</div>' +
                    '<div class="qMeta">「不仅是礼物，更是一个信号。」（案例原文）</div></div>');
                }
              },
              {
                id: 's2_a3', bg: 'cafe',
                stage: function () {
                  return docCard('第 三 周 · 上 岛 来 信', '先采购 50 辆作为第一批试单', [
                    '希望轮椅到目的地后一周内，朱剑再次前往东京',
                    '朱剑欣然接受了他们的条件',
                    '日方还安排了销售、售后等部门的见面'
                  ], '50 台', false);
                }
              },
              {
                id: 's2_a4', bg: 'cafe',
                stage: function () {
                  return board({
                    title: '态势板 · 场景二·决策一（案例事实）', sim: false,
                    metric: '50 辆', metricSize: 62, metricColor: '#b7eb8f',
                    metricLabel: '第一批试单', metricNote: '原文：日方随机抽取 5 辆做当地检测',
                    nodes: [
                      { date: '第1天', l1: '三问', l2: '当场出材料' },
                      { date: '第2天', l1: '参观工厂', l2: '见销售售后' },
                      { date: '第3周', l1: '50 辆试单', l2: '再赴东京', active: true },
                      { date: '临走', l1: '一盒宇治抹茶', l2: '伴手礼' }
                    ],
                    take1: '用一个月换来了试单与关系',
                    take2: '两次赴日、一个月的等待成本',
                    note: '节点与数值均出自案例原文。'
                  });
                }
              }
            ],
            review: {
              head: '场景二回看 · 决策一', tag: 'fact', tagText: '结局出自案例原文',
              gist: '<span class="lbl">走向：</span>一个月后拿到 50 辆试单，第二次赴日谈定后续合作，全程顺畅。',
              gains: '用时间换信任：接受集体决策的节奏，同时把关系铺到销售、售后等部门。',
              costs: '两次赴日、一个月的等待，短期投入高；若对方最终不下单，这部分成本无法回收。'
            }
          },
          {
            key: 'B', uiName: '决策二', idx: '②', badge: '场景二 · 后果回放',
            label: '当场追问评审名单与时间表，争取把一个月压成一个节点',
            shots: [
              {
                id: 's2_b1', bg: 'cafe',
                stage: function () {
                  return room([CAST.zj, CAST.ue], 'zj', '这一个月里，会有哪几位参与评审？能否先安排一次线上说明？',
                    head('平方轮椅 · 朱剑', '东京 · 酒店咖啡厅', '日本代理商'));
                }
              },
              {
                id: 's2_b2', bg: 'cafe',
                stage: function () {
                  return quoteCard('会 后', '「请等我们的消息。」',
                    '上岛礼貌地记下了问题，说会转达（教学模拟）');
                }
              },
              {
                id: 's2_b3', bg: 'cafe',
                stage: function () {
                  return docCard('一 个 月 后 · 回 复（教学模拟）', '希望先看到第三方检测报告与本地售后方案', [
                    '试单数量与时间仍未确定',
                    '对方强调内部还要再走一轮评估',
                    '朱剑拿到了评审名单线索，但节奏没有提前'
                  ], '待定', true);
                }
              }
            ],
            review: {
              head: '场景二回看 · 决策二', tag: 'sim', tagText: '结局为教学模拟',
              gist: '<span class="lbl">走向：</span>决策链信息拿到了，但流程没有被压缩，对方的回复反而更谨慎。',
              gains: '提前知道评审由哪些人参与，为后续对接留下线索。',
              costs: '在集体决策的文化里，催流程容易被读成施压，反而拉长周期。'
            }
          }
        ]
      },

      /* ================= 场景三 ================= */
      {
        id: 'S3', name: '场景三·吉隆坡供应商',
        prompt: '朱剑已经不知道第几次这样建议了。这一次，他还要再争吗？',
        reflect: {
          question: '（单选）新加坡这一段，最难适应的是“信任怎么建立”。哪一句最贴近案例呈现的逻辑？',
          options: [
            '先有专业与流程，才谈得上信任；关系替代不了凭证',
            '熟人介绍的供应商可以免掉质检与审计，效率优先',
            '新加坡商人其实重人情，只是林先生个人比较固执'
          ],
          answer: 0,
          explain: '参考答案是第一项。原文写「只要专业过硬、流程严谨，仇人也能一起合作」，并说“先建友谊，再谈生意”在新加坡遭遇水土不服。' +
            '第二项恰好是朱剑当时的想法，被林先生当场否掉；第三项把制度性要求归因到个人性格，原文证据是经发局合规手册与 SGS 认证的教训。'
        },
        intro: [
          { id: 's3_0', bg: 'office', stage: function () { return dateCard('新加坡 · 门店筹备', '三个月开一家门店', '具体日期原文未载明'); } },
          {
            id: 's3_1', bg: 'office',
            stage: function () {
              return docCard('当 地 法 规 · 新 加 坡 经 济 发 展 局（EDB）', '真正的难题不是选址和招人', [
                '外资企业可通过 EDB 申请支持，前提是必须有一位新加坡籍董事',
                '团队为此卡壳两个月',
                '既要有专业能力，还要有信任基础'
              ], 'EDB', false);
            }
          },
          {
            id: 's3_2', bg: 'office',
            stage: function () {
              return room([CAST.zj, CAST.lin], 'lin', '正式会议请讲英语，方案请附 CPA 审计报告和法律意见书。',
                head('平方轮椅', '新加坡 · 门店筹备会', '门店负责人 · 林先生'));
            }
          },
          {
            id: 's3_3', bg: 'office',
            stage: function () {
              return docCard('供 应 商 · 两 套 做 法', '朋友介绍的老板，要不要照走流程', [
                '朱剑：用既有关系拿最优价，省掉琐碎的常规签约流程',
                '林先生：必须第三方质检机构检验原材料，并要知名审计事务所背书',
                '朱剑：这家供应商的老板是我合作过的朋友介绍的，不用这么麻烦吧'
              ], 'QC', false);
            }
          },
          {
            id: 's3_4', bg: 'office',
            stage: function () {
              return quoteCard('林 先 生 的 回 复', '「每道手续设计出来都是有它的道理的，绝对不可以在这方面节省！」',
                '「先建友谊，再谈生意」的理念在新加坡遭遇水土不服（案例原文）');
            }
          }
        ],
        options: [
          {
            key: 'A', uiName: '决策一', idx: '①', badge: '场景三 · 后果回放',
            label: '接受全套合规流程，把质检与审计成本折算进报价和交期',
            shots: [
              {
                id: 's3_a1', bg: 'office',
                stage: function () {
                  return room([CAST.zj, CAST.lin], 'zj', '请把第三方质检和审计的报价、周期列出来，一起算进项目成本。',
                    head('平方轮椅 · 朱剑', '新加坡 · 门店筹备会', '门店负责人'));
                }
              },
              {
                id: 's3_a2', bg: 'office',
                stage: function () {
                  return docCard('成 本 对 照（教学模拟）', '两笔账并排放', [
                    '走关系能省下的钱：一次性，且无法转成可交付的凭证',
                    '走完整流程要多花的钱：质检、审计、环保认证，可预算、可复算',
                    '交期与报价同步上调，写进给客户的方案'
                  ], 'COST', true);
                }
              },
              {
                id: 's3_a3', bg: 'office',
                stage: function () {
                  return board({
                    title: '态势板 · 场景三·决策一（教学模拟）', sim: true,
                    metric: '两笔账', metricSize: 54, metricColor: '#ffd27e',
                    metricLabel: '决策从“给不给面子”变成“成本是多少”', metricNote: '推演：合规成本可预算',
                    nodes: [
                      { date: '第1步', l1: '列出报价', l2: '质检 + 审计' },
                      { date: '第2步', l1: '折算成本', l2: '报价与交期' },
                      { date: '第3步', l1: '供应商评估', l2: '是否接受审计', active: true },
                      { date: '结果', l1: '方案重估', l2: '可能重新寻源' }
                    ],
                    take1: '成本透明，团队有了共同语言',
                    take2: '报价上浮、交期拉长，供应商可能退出',
                    note: '本板为教学模拟推演，原文未记载此路径的结局。'
                  });
                }
              }
            ],
            review: {
              head: '场景三回看 · 决策一', tag: 'sim', tagText: '结局为教学模拟',
              gist: '<span class="lbl">走向：</span>成本被算清，选择变成可比较的两笔账，采购方案重新评估。',
              gains: '决策从“要不要给面子”变成“成本是多少”，团队有了共同语言。',
              costs: '报价上浮、交期拉长；朋友介绍的供应商未必接受完整审计，可能需要重新寻源。'
            }
          },
          {
            key: 'B', uiName: '决策二', idx: '②', badge: '场景三 · 后果回放',
            label: '继续用既有关系争取最优价，跳过常规流程',
            shots: [
              {
                id: 's3_b1', bg: 'office',
                stage: function () {
                  return docCard('流 程 照 走 · 一 道 没 省', '质检、审计、环保认证，全部走完', [
                    'EDB《外资企业合规手册》精确到垃圾桶摆放方位',
                    '轮椅上的一小块座椅皮革也要有环保认证',
                    '朱剑发现：每道手续背后都对应着一条真实代价'
                  ], 'EDB', false);
                }
              },
              {
                id: 's3_b2', bg: 'office',
                stage: function () {
                  return quoteCard('手 册 之 外 的 教 训', '「之前一家中国企业就是省了 SGS 认证，而损失 160 万新元的政府投标资格。」',
                    '案例原文 · 新加坡商人的法治与环保意识');
                }
              },
              {
                id: 's3_b3', bg: 'office',
                stage: function () {
                  return board({
                    title: '态势板 · 场景三·决策二（案例事实）', sim: false,
                    metric: '一年多', metricSize: 62, metricColor: '#ffbf99',
                    metricLabel: '原定三个月建成的门店', metricNote: '原文：最后花了一年多才初步建成',
                    nodes: [
                      { date: '第1月', l1: '找新加坡籍董事', l2: '卡壳两个月' },
                      { date: '筹备', l1: '合规流程全走', l2: '质检 + 审计' },
                      { date: '一年多', l1: '门店初步建成', l2: '超出计划', active: true },
                      { date: '开业', l1: '售后细节返工', l2: '增加售前咨询' }
                    ],
                    take1: '合规底子扎实，经营踏实',
                    take2: '时间成本远超预期，情绪消耗大',
                    note: '节点与“一年多”均出自案例原文。'
                  });
                }
              },
              {
                id: 's3_b4', bg: 'office',
                stage: function () {
                  return docCard('开 业 一 个 月', '83 岁老奶奶投诉：折叠太费力', [
                    '轮椅用的是国际统一松紧度标准，新车偏紧',
                    '门店购买可现场试用、个性化调整；网上下单按出厂标准直接发货',
                    '朱剑增加售前咨询环节，发货前先按用户需求调整配置'
                  ], 'CARE', false);
                }
              }
            ],
            review: {
              head: '场景三回看 · 决策二', tag: 'fact', tagText: '结局出自案例原文',
              gist: '<span class="lbl">走向：</span>流程一道不少，门店一年多才建成；开业后又因售后细节返工补课。',
              gains: '合规底子扎实，后续经营踏实；也摸清了新加坡“契约先行”的合作逻辑。',
              costs: '时间成本远超预期；朱剑一度怀念法俄的随性，也承认“不能急，不能有理所当然的想法”。'
            }
          }
        ]
      }
    ],

    reflect: {
      question: '（多选）跨这三个场景，下列判断哪些有案例依据？',
      options: [
        '法国客户的压价带有明确的谈判目的性，未必是轻视供应商',
        '日本客户说的“一个月”是集体决策流程，不是拖延',
        '只要产品足够好，文化差异就不会影响成交',
        '新加坡客户的严谨背后，是法规与合规成本的真实约束'
      ],
      correct: [0, 1, 3],
      explainOK: '✓ 正确。三个正确项分别对应原文的三条证据：法国人“目的性强、喜欢虚张声势”；“日本是喜欢集体决策的”；新加坡的 EDB 手册与 SGS 教训。',
      explainNO: '✗ 还差一点。第 3 项是常见误判：案例里法国签了协议照样为定价摔电脑，新加坡产品过硬照样卡在合规与售后，产品力无法替代文化适配。',
      openQuestion: '如果请你为平方轮椅写一页《出海沟通手册》，你会把“先建友谊”和“先走流程”分别写进哪类市场？依据是什么？'
    },

    cmpHtml: '<table class="cmp"><tr><th>场景</th><th>决策</th><th>走向</th><th>事实/模拟</th></tr>' +
      '<tr><td>里昂定价</td><td>决策一 · 拆结构谈量价</td><td>谈判未断，当天未签约</td><td><span class="tb sim">教学模拟</span></td></tr>' +
      '<tr><td>里昂定价</td><td>决策二 · 离席宣布终止</td><td>两天后对方回头，按朱剑条件定价</td><td><span class="tb fact">案例事实</span></td></tr>' +
      '<tr><td>东京首访</td><td>决策一 · 接受一个月并参观</td><td>第三周 50 辆试单，二次赴日</td><td><span class="tb fact">案例事实</span></td></tr>' +
      '<tr><td>东京首访</td><td>决策二 · 追问评审与时间表</td><td>信息拿到，流程未压缩</td><td><span class="tb sim">教学模拟</span></td></tr>' +
      '<tr><td>吉隆坡供应商</td><td>决策一 · 接受流程并折算成本</td><td>成本透明，报价与交期上调</td><td><span class="tb sim">教学模拟</span></td></tr>' +
      '<tr><td>吉隆坡供应商</td><td>决策二 · 用关系跳过流程</td><td>流程照走，门店一年多才建成</td><td><span class="tb fact">案例事实</span></td></tr></table>'
  };
})();
