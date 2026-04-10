import React, { useState, useEffect, useMemo } from 'react';
import * as echarts from 'echarts';

// ═══════════════ 底层数据刷新 (基于最新附件) ═══════════════
const INITIAL_DATA = [
  { id: '18841', name: '曹燕', cohort: '2021', bu: '正行BU', level: 'P14', perf: 'A+', potential: 5, school: '南京农业大学' },
  { id: '18461', name: '莫芳彬', cohort: '2021', bu: '国内城市管理部', level: 'P13', perf: 'A+', potential: 5, school: '悉尼麦考瑞大学' },
  { id: '19538', name: '马馨萍', cohort: '2022', bu: '香港财管版块', level: 'P13', perf: 'A+', potential: 4, school: '多伦多大学' },
  { id: '18901', name: '马姝昱', cohort: '2022', bu: '资管全球BU', level: 'P11', perf: 'B+', potential: 3, school: '中国人民大学' },
  { id: '20147', name: '林晓静', cohort: '2023', bu: '荣耀传承BU', level: 'P11', perf: 'B+', potential: 5, school: '广东外语外贸大学' },
  { id: '20149', name: '姚君怡', cohort: '2023', bu: '国内城市管理部', level: 'P11', perf: 'B+', potential: 3, school: '兰卡斯特大学' },
  { id: '20233', name: '黄晓燕', cohort: '2023', bu: '国内城市管理部', level: 'P11', perf: 'B+', potential: 3, school: '中南财经政法大学' },
  { id: '20266', name: '张颖', cohort: '2023', bu: '正行BU', level: 'P11', perf: 'B+', potential: 3, school: '杜伦大学' },
  { id: '20324', name: '汪至聪', cohort: '2023', bu: '资管全球BU', level: 'P13', perf: 'B+', potential: 3, school: '哥伦比亚大学' },
  { id: '20389', name: '陆家辉', cohort: '2023', bu: '国内城市管理部', level: 'P12', perf: 'B+', potential: 3, school: '罗切斯特大学' },
  { id: '20402', name: '黄华', cohort: '2023', bu: '资管全球BU', level: 'P11', perf: 'B+', potential: 4, school: '帝国理工学院' },
  { id: '20404', name: '李怡瑶', cohort: '2023', bu: '资管全球BU', level: 'P13', perf: 'A+', potential: 3, school: '上海海事大学' },
  { id: '20456', name: '陈沁妤', cohort: '2023', bu: '正行BU', level: 'P14', perf: 'B+', potential: 3, school: '利兹大学' },
  { id: '20462', name: '陈佳彬', cohort: '2023', bu: '国内城市管理部', level: 'P12', perf: 'A', potential: 4, school: '华南农业大学' },
  { id: '20514', name: '鲁瑜婷', cohort: '2023', bu: '资管全球BU', level: 'P13', perf: 'B+', potential: 4, school: '复旦大学' },
  { id: '20609', name: '赵志堃', cohort: '2023', bu: '资管全球BU', level: 'P12', perf: 'A+', potential: 4, school: '南安普顿大学' },
  { id: '20706', name: '许吉蓉', cohort: '2023', bu: 'CSO办公室', level: 'P14', perf: 'B+', potential: 4, school: '墨尔本大学' },
  { id: '20713', name: '张枭洲', cohort: '2023', bu: '资管全球BU', level: 'P11', perf: 'B+', potential: 3, school: '爱丁堡大学' },
  { id: '20757', name: '王梦圆', cohort: '2023', bu: '荣耀传承BU', level: 'P11', perf: 'B+', potential: 3, school: '香港浸会大学' },
  { id: '20762', name: '杨清月', cohort: '2023', bu: '正行BU', level: 'P11', perf: 'B+', potential: 3, school: '伯明翰大学' },
  { id: '20815', name: '杨雅琪', cohort: '2023', bu: '国内城市管理部', level: 'P11', perf: 'B+', potential: 3, school: '曼彻斯特大学' },
  { id: '20886', name: '丁宇航', cohort: '2023', bu: '资管全球BU', level: 'P11', perf: 'A', potential: 3, school: '悉尼大学' },
  { id: '20932', name: '王佳钰', cohort: '2023', bu: '荣耀传承BU', level: 'P11', perf: 'A', potential: 4, school: '浙江大学' },
  { id: '21129', name: '季文君', cohort: '2023', bu: '荣耀传承BU', level: 'P12', perf: 'A', potential: 4, school: '复旦大学' },
  { id: '21878', name: '余嫣', cohort: '2024', bu: '资管全球BU', level: 'P11', perf: 'A', potential: 4, school: '香港浸会大学' }
];

export default function SeedlingManagementSystem() {
  const [searchTerm, setSearchTerm] = useState('');
  
  // 过滤数据
  const filteredData = useMemo(() => {
    return INITIAL_DATA.filter(item => 
      item.name.includes(searchTerm) || 
      item.bu.includes(searchTerm) || 
      item.school.includes(searchTerm)
    );
  }, [searchTerm]);

  // 雷达图初始化
  useEffect(() => {
    const chartDom = document.getElementById('radar-chart');
    if (!chartDom) return;
    const myChart = echarts.init(chartDom);
    
    const option = {
      radar: {
        indicator: [
          { name: '人数规模', max: 15 },
          { name: '平均潜力', max: 5 },
          { name: '高潜人数', max: 10 }
        ],
        shape: 'circle',
        splitNumber: 4,
        axisName: { color: '#8a7560' },
        splitLine: { lineStyle: { color: 'rgba(124, 82, 18, 0.1)' } },
        splitArea: { areaStyle: { color: ['rgba(255,255,255,0.4)', 'rgba(244,239,228,0.3)'] } }
      },
      series: [{
        type: 'radar',
        data: [{
          value: [filteredData.length, 3.8, 12],
          name: '分布概览',
          itemStyle: { color: '#7c5212' },
          areaStyle: { opacity: 0.1 }
        }]
      }]
    };
    myChart.setOption(option);
    
    return () => myChart.dispose();
  }, [filteredData]);

  // 渲染九宫格逻辑 (纵轴:潜力 | 横轴:绩效)
  const renderGridCell = (rowLevel, colLevel) => {
    return filteredData.filter(p => {
      let r = 1; if (p.potential >= 4) r = 3; else if (p.potential >= 2) r = 2;
      let c = 1; if (p.perf.includes('A')) c = 3; else if (p.perf === 'B+') c = 2;
      return r === rowLevel && c === colLevel;
    }).map(p => (
      <span key={p.id} className={`text-[10px] px-1.5 py-0.5 rounded border ${p.potential >= 4 ? 'bg-green-50 text-green-800 border-green-200' : 'bg-orange-50 text-orange-800 border-orange-200'}`}>
        {p.name}
      </span>
    ));
  };

  return (
    <div className="min-h-screen bg-[#f4efe4] text-[#1c1710] font-serif p-4 md:p-8">
      {/* Navbar */}
      <nav className="max-w-[1600px] mx-auto bg-white/80 backdrop-blur-md border border-amber-900/10 rounded-2xl p-4 flex justify-between items-center mb-8 sticky top-4 z-50 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-amber-800 to-amber-600 rounded-xl flex items-center justify-center text-white shadow-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
          </div>
          <div>
            <h1 className="text-lg font-bold text-amber-900 tracking-tight">树苗成长管理系统</h1>
            <p className="text-[9px] uppercase tracking-widest text-amber-800/60">Seedling Development System</p>
          </div>
        </div>
        <div className="hidden md:flex gap-6 text-sm font-medium">
          <span className="text-amber-900 border-b-2 border-amber-800">看板大屏</span>
          <span className="text-zinc-400 cursor-not-allowed">人才档案</span>
          <span className="text-zinc-400 cursor-not-allowed">AI 诊断</span>
        </div>
        <button className="bg-amber-800 text-white px-4 py-2 rounded-lg text-xs font-medium hover:bg-amber-900 transition-colors">导出报告</button>
      </nav>

      {/* Dashboard Content */}
      <div className="max-w-[1600px] mx-auto grid grid-cols-12 gap-6">
        
        {/* 九宫格矩阵 (潜力维度) */}
        <div className="col-span-12 lg:col-span-8 bg-white/60 border border-amber-900/10 rounded-3xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-md font-bold flex items-center gap-2">
              <span className="w-1.5 h-4 bg-amber-700 rounded-full"></span> 潜力验证九宫格 (蓝血验证合并)
            </h2>
            <div className="text-[10px] text-zinc-500 bg-white/50 px-2 py-1 rounded">纵轴：潜力评分 | 横轴：绩效等级</div>
          </div>
          
          <div className="grid grid-cols-[40px_1fr_1fr_1fr] grid-rows-[1fr_1fr_1fr_40px] gap-2 h-[450px]">
            {/* Y Axis Labels */}
            <div className="flex items-center justify-center text-[10px] text-zinc-400 [writing-mode:vertical-lr] rotate-180">高潜力 (4-5分)</div>
            <div className="bg-white/40 border border-dashed border-amber-900/10 rounded-xl p-2 flex flex-wrap gap-1 content-start">{renderGridCell(3, 1)}</div>
            <div className="bg-white/40 border border-dashed border-amber-900/10 rounded-xl p-2 flex flex-wrap gap-1 content-start">{renderGridCell(3, 2)}</div>
            <div className="bg-green-50/50 border border-green-200 rounded-xl p-2 flex flex-wrap gap-1 content-start shadow-inner">{renderGridCell(3, 3)}</div>
            
            <div className="flex items-center justify-center text-[10px] text-zinc-400 [writing-mode:vertical-lr] rotate-180">中潜力 (2-3分)</div>
            <div className="bg-white/40 border border-dashed border-amber-900/10 rounded-xl p-2 flex flex-wrap gap-1 content-start">{renderGridCell(2, 1)}</div>
            <div className="bg-white/40 border border-dashed border-amber-900/10 rounded-xl p-2 flex flex-wrap gap-1 content-start">{renderGridCell(2, 2)}</div>
            <div className="bg-white/40 border border-dashed border-amber-900/10 rounded-xl p-2 flex flex-wrap gap-1 content-start">{renderGridCell(2, 3)}</div>

            <div className="flex items-center justify-center text-[10px] text-zinc-400 [writing-mode:vertical-lr] rotate-180">低潜力 (1分)</div>
            <div className="bg-white/40 border border-dashed border-amber-900/10 rounded-xl p-2 flex flex-wrap gap-1 content-start">{renderGridCell(1, 1)}</div>
            <div className="bg-white/40 border border-dashed border-amber-900/10 rounded-xl p-2 flex flex-wrap gap-1 content-start">{renderGridCell(1, 2)}</div>
            <div className="bg-white/40 border border-dashed border-amber-900/10 rounded-xl p-2 flex flex-wrap gap-1 content-start">{renderGridCell(1, 3)}</div>

            {/* X Axis Labels */}
            <div></div>
            <div className="flex items-center justify-center text-[10px] text-zinc-400">待提升 (B/C)</div>
            <div className="flex items-center justify-center text-[10px] text-zinc-400">胜任 (B+)</div>
            <div className="flex items-center justify-center text-[10px] text-zinc-400">卓越 (A/A+)</div>
          </div>
        </div>

        {/* 右侧统计 */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-white/60 border border-amber-900/10 rounded-3xl p-6 h-[300px]" id="radar-chart"></div>
          <div className="bg-amber-900 text-white rounded-3xl p-6 shadow-xl">
            <h3 className="text-xs font-medium opacity-70 mb-4">系统公告</h3>
            <p className="text-sm leading-relaxed">
              底层数据已根据 0410 校招跟踪表完成刷新。系统名称已正式变更为“树苗成长管理系统”，聚焦高潜力人才的识别与长效培养。
            </p>
          </div>
        </div>

        {/* 底部全量名单 */}
        <div className="col-span-12 bg-white/60 border border-amber-900/10 rounded-3xl overflow-hidden">
          <div className="p-6 border-b border-amber-900/5 flex justify-between items-center">
            <h2 className="text-md font-bold">校招生全量名册</h2>
            <input 
              type="text" 
              placeholder="搜索姓名、BU..." 
              className="bg-white/80 border border-amber-900/20 rounded-lg px-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-amber-700"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-amber-900/5 text-amber-900/60">
                  <th className="px-6 py-4 font-semibold">姓名</th>
                  <th className="px-6 py-4 font-semibold">BU板块</th>
                  <th className="px-6 py-4 font-semibold">潜力分</th>
                  <th className="px-6 py-4 font-semibold">最新绩效</th>
                  <th className="px-6 py-4 font-semibold">毕业学校</th>
                  <th className="px-6 py-4 font-semibold">届别</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-amber-900/5">
                {filteredData.map(item => (
                  <tr key={item.id} className="hover:bg-amber-900/5 transition-colors">
                    <td className="px-6 py-4 font-bold">{item.name}</td>
                    <td className="px-6 py-4 text-zinc-500">{item.bu}</td>
                    <td className="px-6 py-4">
                       <span className={`px-2 py-1 rounded-full ${item.potential >= 4 ? 'bg-green-100 text-green-700' : 'bg-zinc-100 text-zinc-600'}`}>
                         {item.potential} 分
                       </span>
                    </td>
                    <td className="px-6 py-4 font-mono">{item.perf}</td>
                    <td className="px-6 py-4 text-zinc-500">{item.school}</td>
                    <td className="px-6 py-4">{item.cohort}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
