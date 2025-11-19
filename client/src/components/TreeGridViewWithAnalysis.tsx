import React, { useState } from 'react';
import { FileText, Book, BookOpen, CheckCircle, Folder, Calendar, Building, TrendingUp, BarChart3, ExternalLink, X, Activity } from 'lucide-react';

const TreeGridViewWithAnalysis = () => {
  const [selectedProjectId, setSelectedProjectId] = useState(1);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [selectedGuideline, setSelectedGuideline] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [showFullChainAnalysis, setShowFullChainAnalysis] = useState(false);
  const [detailView, setDetailView] = useState(null); // { type: 'guideline'|'task'|'report', data: {} }

  // 多个专项数据
  const allProjects = [
    {
      id: 1,
      name: "新一代人工智能科技专项",
      code: "2023-AI-001",
      status: "进行中",
      color: "indigo",
      implementationPlans: [
        {
          id: 1,
          name: "2021-2023年实施方案",
          period: "2021-2023",
          guidelines: [
            {
              id: 1,
              name: "2021年度项目申报指南",
              year: "2021",
              publishDate: "2021-01-15",
              taskBooks: [
                {
                  id: 1,
                  name: "深度学习算法优化研究",
                  code: "2021-AI-001-01",
                  leader: "张三",
                  unit: "清华大学",
                  acceptanceReport: {
                    name: "深度学习算法优化研究验收报告",
                    submitDate: "2023-12-20",
                    status: "已通过",
                    score: 95
                  }
                },
                {
                  id: 2,
                  name: "计算机视觉关键技术攻关",
                  code: "2021-AI-001-02",
                  leader: "李四",
                  unit: "北京大学",
                  acceptanceReport: {
                    name: "计算机视觉关键技术攻关验收报告",
                    submitDate: "2023-11-15",
                    status: "已通过",
                    score: 92
                  }
                }
              ]
            },
            {
              id: 2,
              name: "2022年度项目申报指南",
              year: "2022",
              publishDate: "2022-01-20",
              taskBooks: [
                {
                  id: 3,
                  name: "自然语言处理技术研究",
                  code: "2022-AI-001-01",
                  leader: "王五",
                  unit: "中科院",
                  acceptanceReport: {
                    name: "自然语言处理技术研究验收报告",
                    submitDate: "2024-01-10",
                    status: "待审核",
                    score: null
                  }
                }
              ]
            }
          ]
        },
        {
          id: 2,
          name: "2024-2026年实施方案",
          period: "2024-2026",
          guidelines: [
            {
              id: 4,
              name: "2024年度项目申报指南",
              year: "2024",
              publishDate: "2024-01-15",
              taskBooks: [
                {
                  id: 5,
                  name: "大模型基础理论研究",
                  code: "2024-AI-001-01",
                  leader: "孙七",
                  unit: "上海交通大学",
                  acceptanceReport: null
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 2,
      name: "量子信息技术专项",
      code: "2023-QIT-002",
      status: "进行中",
      color: "purple",
      implementationPlans: [
        {
          id: 3,
          name: "2022-2024年实施方案",
          period: "2022-2024",
          guidelines: [
            {
              id: 5,
              name: "2022年度项目申报指南",
              year: "2022",
              publishDate: "2022-02-10",
              taskBooks: [
                {
                  id: 6,
                  name: "量子计算芯片研发",
                  code: "2022-QIT-002-01",
                  leader: "陈明",
                  unit: "中国科学技术大学",
                  acceptanceReport: {
                    name: "量子计算芯片研发验收报告",
                    submitDate: "2024-03-15",
                    status: "已通过",
                    score: 98
                  }
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 3,
      name: "新能源汽车技术专项",
      code: "2023-NEV-003",
      status: "进行中",
      color: "green",
      implementationPlans: [
        {
          id: 5,
          name: "2023-2025年实施方案",
          period: "2023-2025",
          guidelines: [
            {
              id: 9,
              name: "2023年度项目申报指南",
              year: "2023",
              publishDate: "2023-03-01",
              taskBooks: [
                {
                  id: 11,
                  name: "固态电池关键材料研发",
                  code: "2023-NEV-003-01",
                  leader: "赵敏",
                  unit: "中科院物理所",
                  acceptanceReport: {
                    name: "固态电池关键材料研发验收报告",
                    submitDate: "2024-10-15",
                    status: "待审核",
                    score: null
                  }
                }
              ]
            }
          ]
        }
      ]
    }
  ];

  const currentProject = allProjects.find(p => p.id === selectedProjectId);

  const getStatusColor = (status) => {
    if (status === '已通过' || status === '达到预期指标') return 'bg-green-100 text-green-700 border-green-300';
    if (status === '待审核') return 'bg-yellow-100 text-yellow-700 border-yellow-300';
    if (status === '进行中') return 'bg-blue-100 text-blue-700 border-blue-300';
    return 'bg-gray-100 text-gray-700 border-gray-300';
  };

  const getProjectColorClasses = (color, type = 'bg') => {
    const colors = {
      indigo: {
        bg: 'from-indigo-500 to-purple-600',
        border: 'border-indigo-600',
        hover: 'hover:border-indigo-700',
        ring: 'ring-indigo-200'
      },
      purple: {
        bg: 'from-purple-500 to-pink-600',
        border: 'border-purple-600',
        hover: 'hover:border-purple-700',
        ring: 'ring-purple-200'
      },
      green: {
        bg: 'from-green-500 to-emerald-600',
        border: 'border-green-600',
        hover: 'hover:border-green-700',
        ring: 'ring-green-200'
      }
    };
    return colors[color]?.[type] || colors.indigo[type];
  };

  const handleProjectChange = (projectId) => {
    setSelectedProjectId(projectId);
    setSelectedPlan(null);
    setSelectedGuideline(null);
    setSelectedTask(null);
    setShowFullChainAnalysis(false);
    setDetailView(null);
  };

  // 查看全链条分析
  const handleViewFullChainAnalysis = () => {
    if (selectedPlan) {
      setShowFullChainAnalysis(true);
      setDetailView(null);
    }
  };

  // 查看单项详情
  const handleViewDetail = (type, data, e) => {
    e.stopPropagation(); // 阻止冒泡,避免触发卡片选择
    setDetailView({ type, data });
    setShowFullChainAnalysis(false);
  };

  // 计算全链条统计数据
  const getFullChainStats = () => {
    if (!selectedPlan) return null;

    const allTasks = selectedPlan.guidelines.flatMap(g => g.taskBooks);
    const completedTasks = allTasks.filter(t => t.acceptanceReport && t.acceptanceReport.status === '已通过');

    return {
      totalGuidelines: selectedPlan.guidelines.length,
      totalTasks: allTasks.length,
      completedTasks: completedTasks.length,
      pendingTasks: allTasks.filter(t => t.acceptanceReport && t.acceptanceReport.status === '待审核').length,
      inProgressTasks: allTasks.filter(t => !t.acceptanceReport).length,
      completionRate: ((completedTasks.length / allTasks.length) * 100).toFixed(1)
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">专项管理系统</h1>
          <p className="text-gray-600">树形网格视图 - 点击卡片查看下级内容</p>
        </div>

        {/* 专项选择区域 */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {allProjects.map((project) => {
            const isSelected = selectedProjectId === project.id;
            return (
              <div
                key={project.id}
                onClick={() => handleProjectChange(project.id)}
                className={`bg-white rounded-2xl shadow-lg p-6 cursor-pointer transition-all hover:shadow-2xl border-4 ${
                  isSelected
                    ? `${getProjectColorClasses(project.color, 'border')} ring-4 ${getProjectColorClasses(project.color, 'ring')}`
                    : `border-gray-200 ${getProjectColorClasses(project.color, 'hover')}`
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-4 bg-gradient-to-br ${getProjectColorClasses(project.color, 'bg')} rounded-2xl shadow-lg`}>
                    <Folder className="w-10 h-10 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-800">{project.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{project.code}</p>
                  </div>
                  {isSelected && (
                    <div className="flex-shrink-0">
                      <CheckCircle className={`w-8 h-8 text-${project.color}-600`} />
                    </div>
                  )}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">实施方案</span>
                    <span className="font-bold text-gray-800">{project.implementationPlans.length}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 当前选择路径 + 全链条分析按钮 */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-8 border-l-4 border-gray-300">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-sm">
              <span className="text-gray-500">当前浏览:</span>
              <span className="font-semibold text-gray-800">{currentProject.name}</span>
              {selectedPlan && (
                <>
                  <span className="text-gray-400">/</span>
                  <span className="text-gray-700">{selectedPlan.name}</span>
                </>
              )}
              {selectedGuideline && (
                <>
                  <span className="text-gray-400">/</span>
                  <span className="text-gray-700">{selectedGuideline.name}</span>
                </>
              )}
              {selectedTask && (
                <>
                  <span className="text-gray-400">/</span>
                  <span className="text-blue-600 font-medium">{selectedTask.name}</span>
                </>
              )}
            </div>

            {selectedPlan && (
              <button
                onClick={handleViewFullChainAnalysis}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
                  showFullChainAnalysis
                    ? 'bg-indigo-600 text-white shadow-lg'
                    : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
                }`}
              >
                <TrendingUp className="w-4 h-4" />
                <span>查看全链条分析</span>
              </button>
            )}
          </div>
        </div>

        {/* 四列网格布局 */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          {/* 第一列: 实施方案 */}
          <div className="space-y-4">
            <div className="bg-indigo-600 text-white rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <Book className="w-5 h-5" />
                <h3 className="font-bold text-lg">实施方案</h3>
              </div>
              <p className="text-indigo-100 text-sm">长周期规划</p>
            </div>

            {currentProject.implementationPlans.map((plan) => {
              const isSelected = selectedPlan && selectedPlan.id === plan.id;
              return (
                <div
                  key={plan.id}
                  onClick={() => {
                    setSelectedPlan(plan);
                    setSelectedGuideline(null);
                    setSelectedTask(null);
                  }}
                  className={`bg-white rounded-xl p-5 shadow-lg cursor-pointer transition-all hover:shadow-xl border-2 ${
                    isSelected ? 'border-indigo-500 ring-4 ring-indigo-200' : 'border-gray-200'
                  }`}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="p-2 bg-indigo-100 rounded-lg">
                      <Book className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800 text-sm">{plan.name}</h4>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{plan.period}</span>
                    </div>
                    <div className="bg-indigo-50 rounded-lg p-2 text-center">
                      <span className="font-bold text-indigo-600">{plan.guidelines.length}</span>
                      <span className="text-gray-600 ml-1">个指南</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 第二列: 申报指南 */}
          <div className="space-y-4">
            <div className="bg-blue-600 text-white rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-5 h-5" />
                <h3 className="font-bold text-lg">申报指南</h3>
              </div>
              <p className="text-blue-100 text-sm">任务部署</p>
            </div>

            {!selectedPlan && (
              <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-dashed border-gray-300 text-center">
                <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-400 text-sm">请先选择实施方案</p>
              </div>
            )}

            {selectedPlan && selectedPlan.guidelines.map((guideline) => {
              const isSelected = selectedGuideline && selectedGuideline.id === guideline.id;
              return (
                <div
                  key={guideline.id}
                  onClick={() => {
                    setSelectedGuideline(guideline);
                    setSelectedTask(null);
                  }}
                  className={`bg-white rounded-xl p-5 shadow-lg cursor-pointer transition-all hover:shadow-xl border-2 relative ${
                    isSelected ? 'border-blue-500 ring-4 ring-blue-200' : 'border-gray-200'
                  }`}
                >
                  {/* 详情按钮 */}
                  <button
                    onClick={(e) => handleViewDetail('guideline', guideline, e)}
                    className="absolute top-3 right-3 p-1.5 bg-blue-100 hover:bg-blue-200 rounded-lg transition-colors"
                    title="查看指南详情"
                  >
                    <ExternalLink className="w-4 h-4 text-blue-600" />
                  </button>

                  <div className="flex items-start gap-3 mb-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <BookOpen className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1 pr-8">
                      <h4 className="font-bold text-gray-800 text-sm">{guideline.name}</h4>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">发布时间</span>
                      <span className="font-semibold text-gray-800">{guideline.publishDate}</span>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-2 text-center">
                      <span className="font-bold text-blue-600">{guideline.taskBooks.length}</span>
                      <span className="text-gray-600 ml-1">个任务书</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 第三列: 任务书 */}
          <div className="space-y-4">
            <div className="bg-purple-600 text-white rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-5 h-5" />
                <h3 className="font-bold text-lg">任务书</h3>
              </div>
              <p className="text-purple-100 text-sm">组织实施</p>
            </div>

            {!selectedGuideline && (
              <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-dashed border-gray-300 text-center">
                <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-400 text-sm">请先选择申报指南</p>
              </div>
            )}

            {selectedGuideline && selectedGuideline.taskBooks.map((task) => {
              const isSelected = selectedTask && selectedTask.id === task.id;
              return (
                <div
                  key={task.id}
                  onClick={() => setSelectedTask(task)}
                  className={`bg-white rounded-xl p-5 shadow-lg cursor-pointer transition-all hover:shadow-xl border-2 relative ${
                    isSelected ? 'border-purple-500 ring-4 ring-purple-200' : 'border-gray-200'
                  }`}
                >
                  {/* 详情按钮 */}
                  <button
                    onClick={(e) => handleViewDetail('task', task, e)}
                    className="absolute top-3 right-3 p-1.5 bg-purple-100 hover:bg-purple-200 rounded-lg transition-colors"
                    title="查看任务书详情"
                  >
                    <ExternalLink className="w-4 h-4 text-purple-600" />
                  </button>

                  <div className="flex items-start gap-3 mb-3">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <FileText className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="flex-1 pr-8">
                      <h4 className="font-bold text-gray-800 text-sm mb-2">{task.name}</h4>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{task.code}</span>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Building className="w-4 h-4" />
                      <span>{task.unit}</span>
                    </div>
                    {task.acceptanceReport && (
                      <div className={`rounded-lg p-2 text-center border ${getStatusColor('达到预期指标')}`}>
                        <span className="font-semibold">应用示范类</span>
                      </div>
                    )}
                    {!task.acceptanceReport && (
                      <div className="bg-gray-100 rounded-lg p-2 text-center border border-gray-300">
                        <span className="text-gray-600 font-semibold">执行中</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* 第四列: 验收报告 */}
          <div className="space-y-4">
            <div className="bg-green-600 text-white rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5" />
                <h3 className="font-bold text-lg">验收报告</h3>
              </div>
              <p className="text-green-100 text-sm">实施绩效</p>
            </div>

            {!selectedTask && (
              <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-dashed border-gray-300 text-center">
                <CheckCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-400 text-sm">请先选择任务书</p>
              </div>
            )}

            {selectedTask && !selectedTask.acceptanceReport && (
              <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-gray-300">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-600 font-semibold mb-2">项目执行中</p>
                  <p className="text-gray-400 text-sm">暂无验收报告</p>
                </div>
              </div>
            )}

            {selectedTask && selectedTask.acceptanceReport && (
              <div className="bg-white rounded-xl shadow-lg overflow-hidden border-2 border-green-500 relative p-5">
                {/* 详情按钮 */}
                <button
                  onClick={(e) => handleViewDetail('report', selectedTask.acceptanceReport, e)}
                  className="absolute top-3 right-3 p-1.5 bg-green-100 hover:bg-green-200 rounded-lg transition-colors z-10"
                  title="查看验收报告详情"
                >
                  <ExternalLink className="w-4 h-4 text-green-600" />
                </button>

                <div className="space-y-4">
                  <div className="flex items-start gap-3 pr-8">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <h5 className="font-bold text-gray-800 text-sm">{selectedTask.acceptanceReport.name}</h5>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-600 mb-1">提交时间</p>
                      <p className="font-semibold text-gray-800">{selectedTask.acceptanceReport.submitDate}</p>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-600 mb-2">项目完成情况</p>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border-2 ${getStatusColor('达到预期指标')}`}>
                        达到预期指标
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 全链条分析面板 */}
        {showFullChainAnalysis && selectedPlan && (
          <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8 border-t-4 border-indigo-600">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-indigo-100 rounded-xl">
                  <BarChart3 className="w-8 h-8 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">全链条考核指标分析</h3>
                  <p className="text-gray-600 mt-1">{selectedPlan.name} 综合分析报告</p>
                </div>
              </div>
              <button
                onClick={() => setShowFullChainAnalysis(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>

            {(() => {
              const stats = getFullChainStats();
              return (
                <div className="space-y-6">
                  {/* 统计卡片 */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border-2 border-blue-200">
                      <div className="flex items-center gap-3">
                        <BookOpen className="w-8 h-8 text-blue-600" />
                        <div>
                          <p className="text-sm text-gray-600">申报指南</p>
                          <p className="text-3xl font-bold text-blue-600">{stats.totalGuidelines}</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border-2 border-purple-200">
                      <div className="flex items-center gap-3">
                        <FileText className="w-8 h-8 text-purple-600" />
                        <div>
                          <p className="text-sm text-gray-600">任务书总数</p>
                          <p className="text-3xl font-bold text-purple-600">{stats.totalTasks}</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 border-2 border-green-200">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                        <div>
                          <p className="text-sm text-gray-600">达到预期</p>
                          <p className="text-3xl font-bold text-green-600">{stats.completedTasks}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 进度指标 */}
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                      <Activity className="w-5 h-5 text-indigo-600" />
                      项目进度分析
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm text-gray-600">完成率</span>
                          <span className="text-lg font-bold text-indigo-600">{stats.completionRate}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div
                            className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-3 rounded-full transition-all"
                            style={{ width: `${stats.completionRate}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mt-4">
                        <div className="text-center p-3 bg-white rounded-lg border-2 border-green-200">
                          <p className="text-xs text-gray-600 mb-1">达到预期</p>
                          <p className="text-2xl font-bold text-green-600">{stats.completedTasks}</p>
                        </div>
                        <div className="text-center p-3 bg-white rounded-lg border-2 border-yellow-200">
                          <p className="text-xs text-gray-600 mb-1">待审核</p>
                          <p className="text-2xl font-bold text-yellow-600">{stats.pendingTasks}</p>
                        </div>
                        <div className="text-center p-3 bg-white rounded-lg border-2 border-gray-200">
                          <p className="text-xs text-gray-600 mb-1">执行中</p>
                          <p className="text-2xl font-bold text-gray-600">{stats.inProgressTasks}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 分年度统计 */}
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="font-bold text-gray-800 mb-4">分年度完成情况</h4>
                    <div className="space-y-3">
                      {selectedPlan.guidelines.map((guideline) => {
                        const completed = guideline.taskBooks.filter(t => t.acceptanceReport && t.acceptanceReport.status === '已通过').length;
                        const total = guideline.taskBooks.length;
                        const rate = total > 0 ? ((completed / total) * 100).toFixed(0) : 0;

                        return (
                          <div key={guideline.id} className="bg-white rounded-lg p-4 border border-gray-200">
                            <div className="flex justify-between items-center mb-2">
                              <span className="font-semibold text-gray-800">{guideline.name}</span>
                              <span className="text-sm text-gray-600">{completed}/{total} 已完成</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full"
                                style={{ width: `${rate}%` }}
                              ></div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* 单项详情面板 */}
        {detailView && (
          <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8 border-t-4 border-purple-600">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-purple-100 rounded-xl">
                  {detailView.type === 'guideline' && <BookOpen className="w-8 h-8 text-purple-600" />}
                  {detailView.type === 'task' && <FileText className="w-8 h-8 text-purple-600" />}
                  {detailView.type === 'report' && <CheckCircle className="w-8 h-8 text-purple-600" />}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">
                    {detailView.type === 'guideline' && '申报指南详情'}
                    {detailView.type === 'task' && '任务书详情'}
                    {detailView.type === 'report' && '验收报告详情'}
                  </h3>
                  <p className="text-gray-600 mt-1">
                    {detailView.data.name}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setDetailView(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
              <div className="space-y-4">
                {detailView.type === 'guideline' && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white rounded-lg p-4">
                        <p className="text-sm text-gray-600 mb-1">发布年份</p>
                        <p className="text-xl font-bold text-gray-800">{detailView.data.year}年</p>
                      </div>
                      <div className="bg-white rounded-lg p-4">
                        <p className="text-sm text-gray-600 mb-1">发布日期</p>
                        <p className="text-xl font-bold text-gray-800">{detailView.data.publishDate}</p>
                      </div>
                      <div className="bg-white rounded-lg p-4">
                        <p className="text-sm text-gray-600 mb-1">任务书数量</p>
                        <p className="text-xl font-bold text-indigo-600">{detailView.data.taskBooks.length}</p>
                      </div>
                      <div className="bg-white rounded-lg p-4">
                        <p className="text-sm text-gray-600 mb-1">达到预期数量</p>
                        <p className="text-xl font-bold text-green-600">
                          {detailView.data.taskBooks.filter(t => t.acceptanceReport && t.acceptanceReport.status === '已通过').length}
                        </p>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <p className="text-sm text-gray-600 mb-2">包含的任务书</p>
                      <div className="space-y-2">
                        {detailView.data.taskBooks.map((task) => (
                          <div key={task.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <span className="text-sm text-gray-800">{task.name}</span>
                            <span className="text-xs text-gray-600">{task.code}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {detailView.type === 'task' && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white rounded-lg p-4">
                        <p className="text-sm text-gray-600 mb-1">项目编号</p>
                        <p className="text-lg font-bold text-gray-800">{detailView.data.code}</p>
                      </div>
                      <div className="bg-white rounded-lg p-4">
                        <p className="text-sm text-gray-600 mb-1">项目负责人</p>
                        <p className="text-lg font-bold text-gray-800">{detailView.data.leader}</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 col-span-2">
                        <p className="text-sm text-gray-600 mb-1">承担单位</p>
                        <p className="text-lg font-bold text-gray-800">{detailView.data.unit}</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 col-span-2">
                        <p className="text-sm text-gray-600 mb-1">项目完成情况</p>
                        {detailView.data.acceptanceReport ? (
                          <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold border-2 ${getStatusColor('达到预期指标')}`}>
                            应用示范类
                          </span>
                        ) : (
                          <span className="inline-block px-3 py-1 rounded-full text-sm font-semibold border-2 bg-gray-100 text-gray-700 border-gray-300">
                            执行中
                          </span>
                        )}
                      </div>
                    </div>
                  </>
                )}

                {detailView.type === 'report' && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white rounded-lg p-4">
                        <p className="text-sm text-gray-600 mb-1">提交时间</p>
                        <p className="text-lg font-bold text-gray-800">{detailView.data.submitDate}</p>
                      </div>
                      <div className="bg-white rounded-lg p-4">
                        <p className="text-sm text-gray-600 mb-1">项目完成情况</p>
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold border-2 ${getStatusColor('达到预期指标')}`}>
                          达到预期指标
                        </span>
                      </div>
                    </div>
                  </>
                )}

                <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
                  <p className="text-sm text-blue-800">
                    <strong>提示:</strong> 这是模拟的详情页面。在实际应用中,点击此处将跳转到完整的分析页面。
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="font-bold text-gray-800 mb-2">使用说明</h3>
          <ul className="text-gray-600 text-sm space-y-1 list-disc list-inside">
            <li>首先选择顶部的专项卡片,然后点击各列的卡片可以逐层查看下级内容</li>
            <li>选择实施方案后,点击"查看全链条分析"按钮可查看该方案的综合考核指标</li>
            <li>每个指南、任务书、验收报告卡片右上角都有详情按钮,点击可查看单项分析结果</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TreeGridViewWithAnalysis;
