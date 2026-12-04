import {
 CompanyQuestion
}
from "@/types/question";

export const companyQuestions = [

  {
  id: "Q9",
  question: "企業選びで最も重視するものは？",

  options: [

    {
      id: "A",
      label: "高年収",

      profile: {
        salary: 3
      }
    },

    {
      id: "B",
      label: "社会貢献",

      profile: {
        social: 3
      }
    },

    {
      id: "C",
      label: "成長環境",

      profile: {
        growth: 3
      }
    },

    {
      id: "D",
      label: "福利厚生",

      profile: {
        welfare: 3
      }
    },

    {
      id: "X",
      label: "🤔 わからない",

      profile: {}
    }

  ]

},

{
  id: "Q10",

  question:
    "20代で最も得たいものは？",

  options: [

    {
      id: "A",

      label:
        "裁量権",

      profile: {
        entrepreneurship: 3
      }
    },

    {
      id: "B",

      label:
        "専門性",

      profile: {
        specialty: 3
      }
    },

    {
      id: "C",

      label:
        "マネジメント経験",

      profile: {
        management: 3
      }
    },

    {
      id: "D",

      label:
        "安定したキャリア",

      profile: {
        welfare: 2,
        workLifeBalance: 2
      }
    },

    {
      id: "X",

      label:
        "🤔 わからない",

      profile: {}
    }

  ]
},

{
  id: "Q11",

  question:
    "成果主義の会社は？",

  options: [

    {
      id: "A",

      label:
        "好き",

      profile: {
        growth: 3,
        entrepreneurship: 2
      }
    },

    {
      id: "B",

      label:
        "やや好き",

      profile: {
        growth: 2
      }
    },

    {
      id: "C",

      label:
        "どちらでも",

      profile: {}
    },

    {
      id: "D",

      label:
        "苦手",

      profile: {
        welfare: 2,
        workLifeBalance: 2
      }
    },

    {
      id: "X",

      label:
        "🤔 わからない",

      profile: {}
    }

  ]
},

{
  id: "Q12",

  question:
    "若手抜擢についてどう思う？",

  options: [

    {
      id: "A",

      label:
        "大歓迎",

      profile: {
        entrepreneurship: 3,
        management: 3
      }
    },

    {
      id: "B",

      label:
        "興味がある",

      profile: {
        management: 2
      }
    },

    {
      id: "C",

      label:
        "少し不安",

      profile: {
        welfare: 2
      }
    },

    {
      id: "D",

      label:
        "望まない",

      profile: {
        workLifeBalance: 2
      }
    },

    {
      id: "X",

      label:
        "🤔 わからない",

      profile: {}
    }

  ]
},

  {
  id: "Q13",
  question: "最も興味のあるテーマは？",

  options: [

    {
      id: "A",
      label: "AI・DX",

      profile: {
        specialty: 2,
        growth: 2
      }
    },

    {
      id: "B",
      label: "金融",

      profile: {
        salary: 2,
        management: 2
      }
    },

    {
      id: "C",
      label: "医療",

      profile: {
        social: 3
      }
    },

    {
      id: "D",
      label: "教育",

      profile: {
        social: 3
      }
    },

    {
      id: "X",
      label: "🤔 わからない",

      profile: {}
    }

  ]

},

{
  id: "Q14",

  question:
    "海外勤務についてどう思う？",

  options: [

    {
      id: "A",
      label: "ぜひ挑戦したい",

      companies: {
        sumitomo_metal: 5,
        tcs: 5,
      },
    },

    {
      id: "B",
      label: "できれば挑戦したい",

      companies: {
        sumitomo_metal: 3,
        tcs: 3,
        orix: 2,
      },
    },

    {
      id: "C",
      label: "機会があれば",

      companies: {
        orix: 3,
        m3: 3,
      },
    },

    {
      id: "D",
      label: "国内中心が良い",

      companies: {
        sompo: 3,
        try: 3,
      },
    },

    {
      id: "X",
      label: "🤔 わからない",

      profile: {},
    },
  ],
},

  {
    id: "Q15",
    question: "将来なりたい姿は？",

    options: [
      {
        id: "A",
        label: "起業家",

        companies: {
          leverages: 5,
          scoville: 5,
          datax: 4
        }
      },

      {
        id: "B",
        label: "経営者",

        companies: {
          orix: 5,
          dym: 4
        }
      },

      {
        id: "C",
        label: "専門家",

        companies: {
          grant: 5,
          layers: 5
        }
      },

      {
        id: "D",
        label: "教育者",

        companies: {
          try: 5
        }
      },
      {
      id: "X",
      label: "🤔 わからない",
      profile: {}
    }
    ]
  },

  {
    id: "Q16",
    question: "最も共感する価値観は？",

    options: [
      {
        id: "A",
        label: "社会を良くしたい",

        companies: {
          sms: 5,
          sompo: 4,
          try: 4
        }
      },

      {
        id: "B",
        label: "圧倒的に成長したい",

        companies: {
          leverages: 5,
          dym: 5,
          scoville: 4
        }
      },

      {
        id: "C",
        label: "世界で活躍したい",

        companies: {
          sumitomo_metal: 5,
          tcs: 5
        }
      },

      {
        id: "D",
        label: "専門性を極めたい",

        companies: {
          grant: 5,
          layers: 5,
          whi: 4
        }
      },
      {
      id: "X",
      label: "🤔 わからない",
      profile: {}
    }
    ]
  },
  
{
  id: "Q17",
  question: "給与はどれくらい重視しますか？",

  options: [
    {
      id: "A",
      label: "最重要",
      profile: { salary: 3 }
    },
    {
      id: "B",
      label: "重視する",
      profile: { salary: 2 }
    },
    {
      id: "C",
      label: "普通",
      profile: {}
    },
    {
      id: "D",
      label: "あまり重視しない",
      profile: { social: 1 }
    },
    {
      id: "X",
      label: "🤔 わからない",
      profile: {}
    }
  ]
},

{
  id: "Q18",
  question: "福利厚生をどれくらい重視しますか？",

  options: [
    {
      id: "A",
      label: "最重要",
      profile: { welfare: 3 }
    },
    {
      id: "B",
      label: "重視する",
      profile: { welfare: 2 }
    },
    {
      id: "C",
      label: "普通",
      profile: {}
    },
    {
      id: "D",
      label: "気にしない",
      profile: { growth: 1 }
    },
    {
      id: "X",
      label: "🤔 わからない",
      profile: {}
    }
  ]
},

{
  id: "Q19",
  question: "ワークライフバランスは？",

  options: [
    {
      id: "A",
      label: "最重要",
      profile: { workLifeBalance: 3 }
    },
    {
      id: "B",
      label: "重視",
      profile: { workLifeBalance: 2 }
    },
    {
      id: "C",
      label: "普通",
      profile: {}
    },
    {
      id: "D",
      label: "成長優先",
      profile: { growth: 3 }
    },
    {
      id: "X",
      label: "🤔 わからない",
      profile: {}
    }
  ]
},

{
  id: "Q20",
  question: "残業についてどう考えますか？",

  options: [
    {
      id: "A",
      label: "成長できるなら多くても良い",
      profile: { growth: 3 }
    },
    {
      id: "B",
      label: "適度ならOK",
      profile: { growth: 1 }
    },
    {
      id: "C",
      label: "少ない方が良い",
      profile: { workLifeBalance: 2 }
    },
    {
      id: "D",
      label: "かなり重視",
      profile: { workLifeBalance: 3 }
    },
    {
      id: "X",
      label: "🤔 わからない",
      profile: {}
    }
  ]
},

{
  id: "Q21",
  question: "海外勤務について？",

  options: [
    {
      id: "A",
      label: "絶対したい",
      profile: { global: 3 }
    },
    {
      id: "B",
      label: "機会があれば",
      profile: { global: 2 }
    },
    {
      id: "C",
      label: "国内中心が良い",
      profile: {}
    },
    {
      id: "D",
      label: "興味がない",
      profile: { social: 1 }
    },
    {
      id: "X",
      label: "🤔 わからない",
      profile: {}
    }
  ]
},

{
  id: "Q22",
  question: "転勤についてどう思いますか？",

  options: [
    {
      id: "A",
      label: "全国どこでも歓迎",
      profile: { management: 2 }
    },
    {
      id: "B",
      label: "海外も歓迎",
      profile: { global: 3 }
    },
    {
      id: "C",
      label: "エリア限定希望",
      profile: { workLifeBalance: 2 }
    },
    {
      id: "D",
      label: "気にしない",
      profile: {}
    },
    {
      id: "X",
      label: "🤔 わからない",
      profile: {}
    }
  ]
},

{
  id: "Q23",
  question: "どんな上司が理想ですか？",

  options: [
    {
      id: "A",
      label: "厳しく鍛えてくれる",
      profile: { growth: 2 }
    },
    {
      id: "B",
      label: "任せてくれる",
      profile: { entrepreneurship: 2 }
    },
    {
      id: "C",
      label: "丁寧に育成してくれる",
      profile: { welfare: 2 }
    },
    {
      id: "D",
      label: "専門性が高い",
      profile: { specialty: 3 }
    },
    {
      id: "X",
      label: "🤔 わからない",
      profile: {}
    }
  ]
},

{
  id: "Q24",
  question: "好きな組織文化は？",

  options: [
    {
      id: "A",
      label: "体育会系",
      profile: {
        growth: 2,
        entrepreneurship: 2
      }
    },
    {
      id: "B",
      label: "フラット",
      profile: {
        entrepreneurship: 2
      }
    },
    {
      id: "C",
      label: "論理的",
      profile: {
        specialty: 2
      }
    },
    {
      id: "D",
      label: "穏やか",
      profile: {
        workLifeBalance: 2
      }
    },
    {
      id: "X",
      label: "🤔 わからない",
      profile: {}
    }
  ]
},

{
  id: "Q25",
  question: "最も興味のある仕事は？",

  options: [
    {
      id: "A",
      label: "営業",
      profile: {
        growth: 2,
        management: 1
      }
    },
    {
      id: "B",
      label: "企画",
      profile: {
        management: 2
      }
    },
    {
      id: "C",
      label: "IT",
      profile: {
        specialty: 3
      }
    },
    {
      id: "D",
      label: "コンサル",
      profile: {
        specialty: 2,
        management: 2
      }
    },
    {
      id: "X",
      label: "🤔 わからない",
      profile: {}
    }
  ]
},

{
  id: "Q26",
  question: "10年後の理想像は？",

  options: [
    {
      id: "A",
      label: "起業家",
      profile: {
        entrepreneurship: 3
      }
    },
    {
      id: "B",
      label: "経営幹部",
      profile: {
        management: 3
      }
    },
    {
      id: "C",
      label: "専門家",
      profile: {
        specialty: 3
      }
    },
    {
      id: "D",
      label: "社会課題解決者",
      profile: {
        social: 3
      }
    },
    {
      id: "X",
      label: "🤔 わからない",
      profile: {}
    }
  ]
},

{
  id: "Q27",
  question: "仕事を通じて最も実現したいことは？",

  options: [
    {
      id: "A",
      label: "お金",
      profile: {
        salary: 3
      }
    },
    {
      id: "B",
      label: "成長",
      profile: {
        growth: 3
      }
    },
    {
      id: "C",
      label: "専門性",
      profile: {
        specialty: 3
      }
    },
    {
      id: "D",
      label: "社会貢献",
      profile: {
        social: 3
      }
    },
    {
      id: "X",
      label: "🤔 わからない",
      profile: {}
    }
  ]
},

{
  id: "Q28",
  question: "興味のあるニュースは？",

  options: [
    {
      id: "A",
      label: "AI・DX",
      profile: {
        specialty: 2,
        growth: 1
      }
    },
    {
      id: "B",
      label: "金融",
      profile: {
        salary: 1,
        management: 1
      }
    },
    {
      id: "C",
      label: "医療",
      profile: {
        social: 2
      }
    },
    {
      id: "D",
      label: "教育",
      profile: {
        social: 2
      }
    },
    {
      id: "X",
      label: "🤔 わからない",
      profile: {}
    }
  ]
},

{
  id: "Q29",
  question: "好きな働き方は？",

  options: [
    {
      id: "A",
      label: "自分で決めたい",
      profile: {
        entrepreneurship: 2
      }
    },
    {
      id: "B",
      label: "チームで動く",
      profile: {
        management: 2
      }
    },
    {
      id: "C",
      label: "専門家として働く",
      profile: {
        specialty: 3
      }
    },
    {
      id: "D",
      label: "顧客と向き合う",
      profile: {
        social: 2
      }
    },
    {
      id: "X",
      label: "🤔 わからない",
      profile: {}
    }
  ]
},

{
  id: "Q30",
  question: "好きな評価制度は？",

  options: [
    {
      id: "A",
      label: "完全実力主義",
      profile: {
        growth: 2,
        salary: 2
      }
    },
    {
      id: "B",
      label: "成果＋プロセス",
      profile: {
        management: 1
      }
    },
    {
      id: "C",
      label: "長期育成型",
      profile: {
        welfare: 2
      }
    },
    {
      id: "D",
      label: "気にしない",
      profile: {}
    },
    {
      id: "X",
      label: "🤔 わからない",
      profile: {}
    }
  ]
},

{
  id: "Q31",
  question: "どんな会社で働きたい？",

  options: [
    {
      id: "A",
      label: "急成長企業",
      profile: {
        growth: 3
      }
    },
    {
      id: "B",
      label: "安定企業",
      profile: {
        welfare: 2
      }
    },
    {
      id: "C",
      label: "専門性の高い会社",
      profile: {
        specialty: 3
      }
    },
    {
      id: "D",
      label: "社会課題を解決する会社",
      profile: {
        social: 3
      }
    },
    {
      id: "X",
      label: "🤔 わからない",
      profile: {}
    }
  ]
},

{
  id: "Q32",
  question: "最も共感する価値観は？",

  options: [
    {
      id: "A",
      label: "圧倒的成長",
      profile: {
        growth: 3
      }
    },
    {
      id: "B",
      label: "経営視点",
      profile: {
        management: 3
      }
    },
    {
      id: "C",
      label: "専門性",
      profile: {
        specialty: 3
      }
    },
    {
      id: "D",
      label: "社会を良くする",
      profile: {
        social: 3
      }
    },
    {
      id: "X",
      label: "🤔 わからない",
      profile: {}
    }
  ]
},

{
  id: "challenge_1",

  question:
    "若いうちから難しい仕事や高い目標に挑戦したい",

  options: [

    {
      id: "strongly_agree",
      label: "とてもそう思う",

      profile: {
        challenge: 3,
        growth: 2,
      },
    },

    {
      id: "agree",
      label: "ややそう思う",

      profile: {
        challenge: 2,
      },
    },

    {
      id: "neutral",
      label: "どちらでもない",

      profile: {},
    },

    {
      id: "disagree",
      label: "あまりそう思わない",

      profile: {
        challenge: -1,
      },
    },

    {
      id: "strongly_disagree",
      label: "そう思わない",

      profile: {
        challenge: -2,
      },
    },

  ],
},

{
  id: "teamwork_1",

  question:
    "個人の成果よりも、チームで成果を出すことにやりがいを感じる",

  options: [
    {
      id: "strongly_agree",
      label: "とてもそう思う",
      profile: {
        teamwork: 3,
      },
    },

    {
      id: "agree",
      label: "ややそう思う",
      profile: {
        teamwork: 2,
      },
    },

    {
      id: "neutral",
      label: "どちらでもない",
      profile: {},
    },

    {
      id: "disagree",
      label: "あまりそう思わない",
      profile: {
        management: 1,
      },
    },

    {
      id: "strongly_disagree",
      label: "まったくそう思わない",
      profile: {
        management: 2,
      },
    },
  ],
},

{
  id: "visibility_1",

  question:
    "自分が関わった商品やサービスを実際に見たい",

  options: [
    {
      id: "strongly_agree",
      label: "とてもそう思う",
      profile: {
        visibility: 3,
        consumerImpact: 1,
      },
    },

    {
      id: "agree",
      label: "ややそう思う",
      profile: {
        visibility: 2,
      },
    },

    {
      id: "neutral",
      label: "どちらともいえない",
      profile: {},
    },

    {
      id: "disagree",
      label: "あまりそう思わない",
      profile: {
        visibility: -1,
      },
    },

    {
      id: "strongly_disagree",
      label: "まったくそう思わない",
      profile: {
        visibility: -2,
      },
    },
  ],
},

{
  id: "consumer_1",

  question:
    "企業向けより一般消費者向けサービスに関わりたい",

  options: [
    {
      id: "strongly_agree",
      label: "とてもそう思う",
      profile: {
        consumerImpact: 3,
      },
    },

    {
      id: "agree",
      label: "ややそう思う",
      profile: {
        consumerImpact: 2,
      },
    },

    {
      id: "neutral",
      label: "どちらともいえない",
      profile: {},
    },

    {
      id: "disagree",
      label: "あまりそう思わない",
      profile: {
        consumerImpact: -1,
      },
    },

    {
      id: "strongly_disagree",
      label: "まったくそう思わない",
      profile: {
        consumerImpact: -2,
      },
    },
  ],
},

{
  id: "startup_1",

  question:
    "将来的に新規事業の立ち上げや起業に挑戦したい",

  options: [
    {
      id: "strongly_agree",
      label: "とてもそう思う",
      profile: {
        entrepreneurship: 3,
        challenge: 2,
      },
    },

    {
      id: "agree",
      label: "ややそう思う",
      profile: {
        entrepreneurship: 2,
      },
    },

    {
      id: "neutral",
      label: "どちらともいえない",
      profile: {},
    },

    {
      id: "disagree",
      label: "あまりそう思わない",
      profile: {
        entrepreneurship: -1,
      },
    },

    {
      id: "strongly_disagree",
      label: "まったくそう思わない",
      profile: {
        entrepreneurship: -2,
      },
    },
  ],
},

{
  id: "management_1",

  question:
    "将来的にはチームや事業を率いる立場になりたい",

  options: [
    {
      id: "strongly_agree",
      label: "とてもそう思う",
      profile: {
        management: 3,
      },
    },

    {
      id: "agree",
      label: "ややそう思う",
      profile: {
        management: 2,
      },
    },

    {
      id: "neutral",
      label: "どちらともいえない",
      profile: {},
    },

    {
      id: "disagree",
      label: "あまりそう思わない",
      profile: {
        specialty: 1,
      },
    },

    {
      id: "strongly_disagree",
      label: "まったくそう思わない",
      profile: {
        specialty: 2,
      },
    },
  ],
},

{
  id: "social_2",

  question:
    "社会や産業を支える仕事に魅力を感じる",

  options: [
    {
      id: "strongly_agree",
      label: "とてもそう思う",
      profile: {
        social: 3,
      },
    },

    {
      id: "agree",
      label: "ややそう思う",
      profile: {
        social: 2,
      },
    },

    {
      id: "neutral",
      label: "どちらともいえない",
      profile: {},
    },

    {
      id: "disagree",
      label: "あまりそう思わない",
      profile: {
        social: -1,
      },
    },

    {
      id: "strongly_disagree",
      label: "まったくそう思わない",
      profile: {
        social: -2,
      },
    },
  ],
},

{
  id: "growth_2",

  question:
    "安定した環境よりも成長できる環境を優先したい",

  options: [
    {
      id: "strongly_agree",
      label: "とてもそう思う",
      profile: {
        growth: 3,
        challenge: 1,
      },
    },

    {
      id: "agree",
      label: "ややそう思う",
      profile: {
        growth: 2,
      },
    },

    {
      id: "neutral",
      label: "どちらともいえない",
      profile: {},
    },

    {
      id: "disagree",
      label: "あまりそう思わない",
      profile: {
        welfare: 1,
        workLifeBalance: 1,
      },
    },

    {
      id: "strongly_disagree",
      label: "まったくそう思わない",
      profile: {
        welfare: 2,
        workLifeBalance: 2,
      },
    },
  ],
},

{
  id: "visibility_2",

  question:
    "仕事の成果が形として残る方がやりがいを感じる",

  options: [
    {
      id: "strongly_agree",
      label: "とてもそう思う",
      profile: {
        visibility: 3,
      },
    },

    {
      id: "agree",
      label: "ややそう思う",
      profile: {
        visibility: 2,
      },
    },

    {
      id: "neutral",
      label: "どちらともいえない",
      profile: {},
    },

    {
      id: "disagree",
      label: "あまりそう思わない",
      profile: {
        specialty: 1,
      },
    },

    {
      id: "strongly_disagree",
      label: "まったくそう思わない",
      profile: {
        specialty: 2,
        management: 1,
      },
    },
  ],
},

{
  id: "visibility_3",

  question:
    "新しいサービスを作るより、社会を支える製品や技術を生み出したい",

  options: [
    {
      id: "strongly_agree",
      label: "とてもそう思う",
      profile: {
        visibility: 2,
        social: 2,
        specialty: 2,
      },
    },

    {
      id: "agree",
      label: "ややそう思う",
      profile: {
        visibility: 1,
        social: 1,
      },
    },

    {
      id: "neutral",
      label: "どちらともいえない",
      profile: {},
    },

    {
      id: "disagree",
      label: "あまりそう思わない",
      profile: {
        entrepreneurship: 1,
      },
    },

    {
      id: "strongly_disagree",
      label: "まったくそう思わない",
      profile: {
        entrepreneurship: 2,
        consumerImpact: 2,
      },
    },
  ],
}

];
