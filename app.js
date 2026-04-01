// 科技专题服务算法库数据
const toolsData = [
    {
        id: 'basic-indicator-analysis',
        name: '基础指标分析模型',
        description: '用于对专题对象进行基础指标统计、对比和量化分析，是科技专题分析的基础支撑能力。',
        features: ['基础指标统计分析', '多维度对比分析', '量化评估与趋势分析'],
        useCases: ['产业规模统计', '发展水平对比', '趋势研判'],
        endpoint: '/api/v1/basic-indicator-analysis',
        layer: '基础支撑能力',
        params: [
            { name: 'target_type', type: 'string', required: true, desc: '分析对象类型：industry/technology/enterprise/institution' },
            { name: 'indicators', type: 'array', required: true, desc: '分析指标列表，如["市场规模"、"增长率"、"企业数量"]' },
            { name: 'time_range', type: 'string', required: false, desc: '时间范围，如"2019-2024"' },
            { name: 'comparison_targets', type: 'array', required: false, desc: '对比目标列表' }
        ]
    },
    {
        id: 'industrial-element-graph',
        name: '产业全要素图谱',
        description: '把产业中的企业、技术、人才、机构、政策、服务等要素关联起来，形成结构化认知基础，支持复杂的产业分析。',
        features: ['多要素关联分析', '知识图谱构建', '复杂关系挖掘'],
        useCases: ['产业生态分析', '要素关联挖掘', '结构化知识构建'],
        endpoint: '/api/v1/industrial-element-graph',
        layer: '图谱与关联能力',
        params: [
            { name: 'industry_domain', type: 'string', required: true, desc: '产业领域，如"人工智能"、"新能源汽车"' },
            { name: 'element_types', type: 'array', required: false, desc: '要素类型，如["企业","技术","人才","机构"]' },
            { name: 'relation_types', type: 'array', required: false, desc: '关系类型，如["合作","竞争"、"供需"]' },
            { name: 'depth', type: 'integer', required: false, desc: '图谱构建深度，默认为3' }
        ]
    },
    {
        id: 'industrial-chain-analysis',
        name: '产业链深度分析模型',
        description: '分析产业链上下游结构、关键环节和协同关系，识别产业链中的薄弱环节和发展机会。',
        features: ['产业链结构分析', '关键环节识别', '协同关系分析'],
        useCases: ['产业链布局优化', '供应链风险管理', '产业集群分析'],
        endpoint: '/api/v1/industrial-chain-analysis',
        layer: '专题深度分析能力',
        params: [
            { name: 'industry_name', type: 'string', required: true, desc: '产业链名称' },
            { name: 'analysis_dimension', type: 'string', required: false, desc: '分析维度：structure/key-actors/synergy，默认为 structure' },
            { name: 'geographic_scope', type: 'string', required: false, desc: '地理范围，如"全国"、"长三角"' },
            { name: 'time_period', type: 'string', required: false, desc: '分析时间周期' }
        ]
    },
    {
        id: 'technology-chain-analysis',
        name: '技术链深度分析模型',
        description: '分析技术演进、技术关联和关键技术方向，为技术创新和产业升级提供技术支撑。',
        features: ['技术演进分析', '技术关联挖掘', '关键技术识别'],
        useCases: ['技术路线规划', '技术趋势研判', '创新方向发现'],
        endpoint: '/api/v1/technology-chain-analysis',
        layer: '专题深度分析能力',
        params: [
            { name: 'technology_domain', type: 'string', required: true, desc: '技术领域，如"深度学习"、"基因编辑"' },
            { name: 'analysis_type', type: 'string', required: false, desc: '分析类型：evolution/relation/key-tech，默认为 evolution' },
            { name: 'time_span', type: 'string', required: false, desc: '时间跨度' },
            { name: 'detail_level', type: 'integer', required: false, desc: '详细程度1-5，默认为3' }
        ]
    },
    {
        id: 'enterprise-depth-analysis',
        name: '企业深度分析模型',
        description: '分析企业能力、布局和竞争特征，支持企业竞争力评估和战略决策。',
        features: ['企业能力评估', '业务布局分析', '竞争特征识别'],
        useCases: ['企业竞争力评估', '战略布局分析', '投资决策支持'],
        endpoint: '/api/v1/enterprise-depth-analysis',
        layer: '专题深度分析能力',
        params: [
            { name: 'enterprise_name', type: 'string', required: true, desc: '企业名称或ID' },
            { name: 'analysis_scope', type: 'string', required: false, desc: '分析范围：comprehensive/technology/market，默认为 comprehensive' },
            { name: 'comparison_peers', type: 'array', required: false, desc: '对比同行企业列表' },
            { name: 'benchmark', type: 'string', required: false, desc: '基准标准，如"行业平均"、"领军企业"' }
        ]
    },
    {
        id: 'institution-depth-analysis',
        name: '科研机构深度分析模型',
        description: '分析科研机构的研究能力和创新布局，支持科研资源配置和创新能力评估。',
        features: ['研究能力评估', '创新布局分析', '影响力评价'],
        useCases: ['科研机构排名', '创新能力评估', '资源配置优化'],
        endpoint: '/api/v1/institution-depth-analysis',
        layer: '专题深度分析能力',
        params: [
            { name: 'institution_name', type: 'string', required: true, desc: '科研机构名称' },
            { name: 'evaluation_dimensions', type: 'array', required: false, desc: '评估维度，如["科研产出"、"合作网络"、"影响力"]' },
            { name: 'time_window', type: 'string', required: false, desc: '评估时间窗口' },
            { name: 'comparison_base', type: 'string', required: false, desc: '对比基准' }
        ]
    },
    {
        id: 'talent-depth-analysis',
        name: '人才深度分析模型',
        description: '分析人才结构、分布和关联特征，支持人才政策制定和人才引进决策。',
        features: ['人才结构分析', '地理分布特征', '关联网络构建'],
        useCases: ['人才政策制定', '人才引进决策', '人才梯队建设'],
        endpoint: '/api/v1/talent-depth-analysis',
        layer: '专题深度分析能力',
        params: [
            { name: 'talent_domain', type: 'string', required: true, desc: '人才领域，如"人工智能专家"、"材料科学家"' },
            { name: 'analysis_level', type: 'string', required: false, desc: '分析层次：individual/team/field，默认为 field' },
            { name: 'geographic_area', type: 'string', required: false, desc: '地理区域范围' },
            { name: 'network_depth', type: 'integer', required: false, desc: '关联网络深度，默认为2' }
        ]
    },
    {
        id: 'policy-depth-analysis',
        name: '政策深度分析模型',
        description: '分析政策内容、政策导向及影响范围，支持政策制定和评估决策。',
        features: ['政策内容分析', '政策导向识别', '影响范围评估'],
        useCases: ['政策制定支持', '政策效果评估', '政策协同分析'],
        endpoint: '/api/v1/policy-depth-analysis',
        layer: '专题深度分析能力',
        params: [
            { name: 'policy_domain', type: 'string', required: true, desc: '政策领域，如"科技创新"、"产业扶持"' },
            { name: 'analysis_mode', type: 'string', required: false, desc: '分析模式：content/trend/impact，默认为 content' },
            { name: 'policy_level', type: 'string', required: false, desc: '政策级别，如"国家级"、"省级"' },
            { name: 'time_range', type: 'string', required: false, desc: '政策时间范围' }
        ]
    },
    {
        id: 'service-depth-analysis',
        name: '产业服务深度分析模型',
        description: '分析产业服务资源、服务能力和支撑体系，支持服务资源配置和产业生态建设。',
        features: ['服务资源分析', '服务能力评估', '支撑体系评价'],
        useCases: ['服务资源配置', '产业生态建设', '服务质量提升'],
        endpoint: '/api/v1/service-depth-analysis',
        layer: '专题深度分析能力',
        params: [
            { name: 'service_type', type: 'string', required: true, desc: '服务类型，如"金融服务"、"技术服务"、"人才服务"' },
            { name: 'industry_context', type: 'string', required: false, desc: '产业背景，如"制造业"、"数字经济"' },
            { name: 'service_level', type: 'string', required: false, desc: '服务层次：basic/advanced/comprehensive，默认为 advanced' },
            { name: 'evaluation_criteria', type: 'array', required: false, desc: '评估标准' }
        ]
    },
    {
        id: 'comprehensive-analysis',
        name: '产业综合分析模型',
        description: '对产业发展情况进行综合研判和整体评估，整合多维度数据进行全方位分析。',
        features: ['多维度综合评估', '发展态势研判', '综合指数构建'],
        useCases: ['产业发展评估', '战略规划支持', '政策制定参考'],
        endpoint: '/api/v1/comprehensive-analysis',
        layer: '专题深度分析能力',
        params: [
            { name: 'industry_target', type: 'string', required: true, desc: '产业目标' },
            { name: 'analysis_dimensions', type: 'array', required: true, desc: '分析维度，如["规模"、"质量"、"创新"、"效益"]' },
            { name: 'weight_config', type: 'object', required: false, desc: '各维度权重配置' },
            { name: 'benchmark_comparison', type: 'boolean', required: false, desc: '是否进行基准对比，默认为 true' }
        ]
    }
];

// 当前状态
let currentTool = toolsData[0];
let currentLang = 'python';

// 初始化
function init() {
    console.log('Initializing app...');
    console.log('Tools data:', toolsData);

    renderSidebar();
    console.log('Sidebar rendered');

    selectTool(toolsData[0].id);
    console.log('First tool selected');

    bindEvents();
    console.log('Events bound');
}

// 渲染侧边栏
function renderSidebar() {
    const nav = document.getElementById('toolNav');
    nav.innerHTML = toolsData.map(tool => `
        <a class="tool-item" data-id="${tool.id}">
            <svg class="icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 2L2 5V11C2 15.36 5.64 18.57 10 19C14.36 18.57 18 15.36 18 11V5L10 2Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M7 10L9 12L13 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            ${tool.name}
        </a>
    `).join('');
}

// 选择工具
function selectTool(toolId) {
    console.log('Selecting tool:', toolId);

    const tool = toolsData.find(t => t.id === toolId);
    if (!tool) {
        console.error('Tool not found:', toolId);
        return;
    }

    console.log('Found tool:', tool.name);
    currentTool = tool;

    // 更新侧边栏激活状态
    document.querySelectorAll('.tool-item').forEach(item => {
        item.classList.toggle('active', item.dataset.id === toolId);
    });

    // 更新面包屑
    document.getElementById('currentToolName').textContent = tool.name;

    // 更新工具描述
    document.getElementById('toolTitle').textContent = tool.name;
    document.getElementById('toolDesc').textContent = tool.description;

    // 更新功能特点
    document.getElementById('toolFeatures').innerHTML = tool.features.map(f =>
        `<span class="feature-tag">${f}</span>`
    ).join('');

    // 更新适用场景
    document.getElementById('toolUseCases').innerHTML = tool.useCases.map(u =>
        `<span class="usecase-tag">${u}</span>`
    ).join('');

    // 更新参数表
    document.getElementById('paramTableBody').innerHTML = tool.params.map(param => `
        <tr>
            <td><code>${param.name}</code></td>
            <td><code>${param.type}</code></td>
            <td><span class="${param.required ? 'param-required' : 'param-optional'}">${param.required ? '必填' : '选填'}</span></td>
            <td>${param.desc}</td>
        </tr>
    `).join('');

    // 更新代码示例和响应示例
    updateCodeExamples();

    // 更新测试表单
    console.log('Calling renderTestForm...');
    renderTestForm();

    // 重置测试结果
    resetTestResult();
}

// 重置测试结果
function resetTestResult() {
    const testResult = document.getElementById('testResult');
    const statusIndicator = document.getElementById('statusIndicator');
    const statusText = document.getElementById('statusText');

    if (testResult) {
        testResult.textContent = '等待测试执行...';
    }

    if (statusIndicator) {
        statusIndicator.classList.remove('loading', 'error');
    }

    if (statusText) {
        statusText.textContent = '就绪';
    }
}

// 更新代码示例
function updateCodeExamples() {
    const codeEl = document.getElementById('codeExample');
    const responseEl = document.getElementById('responseExample');

    const codeExample = generateCodeExample(currentTool, currentLang);
    const responseExample = generateResponseExample(currentTool);

    codeEl.innerHTML = highlightCode(codeExample, currentLang);
    responseEl.innerHTML = highlightCode(responseExample, 'json');
}

// 生成代码示例
function generateCodeExample(tool, lang) {
    const { endpoint, params, description } = tool;

    switch (lang) {
        case 'python':
            return `import requests
import json

# ${description}
url = "https://api.example.com${endpoint}"
headers = {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_API_KEY"
}

data = {
${params.map(p => `    "${p.name}": ${p.required ? generateSampleValue(p.type) : 'null  # ' + p.desc}`).join(',\n')}
}

response = requests.post(url, headers=headers, json=data, timeout=30)
result = response.json()

if response.status_code == 200:
    print("调用成功:", result)
else:
    print("调用失败:", response.status_code, result)`;

        case 'curl':
            return `# ${description}
curl -X POST \\
  "https://api.example.com${endpoint}" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
${params.map(p => `    "${p.name}": ${p.required ? generateSampleValue(p.type) : 'null'}`).join(',\n')}
  }'`;

        case 'nodejs':
            return `// ${description}
const axios = require('axios');

const url = "https://api.example.com${endpoint}";
const headers = {
  "Content-Type": "application/json",
  "Authorization": "Bearer YOUR_API_KEY"
};

const data = {
${params.map(p => `  "${p.name}": ${p.required ? generateSampleValue(p.type) : 'null  // ' + p.desc}`).join(',\n')}
};

axios.post(url, data, { headers, timeout: 30000 })
  .then(response => {
    console.log("调用成功:", response.data);
  })
  .catch(error => {
    console.error("调用失败:", error.response?.data || error.message);
  });`;

        default:
            return '';
    }
}

// 生成示例值
function generateSampleValue(type) {
    switch (type) {
        case 'string':
            return '"示例文本"';
        case 'integer':
            return '10';
        case 'array':
            return '["item1", "item2"]';
        case 'object':
            return '{}';
        default:
            return 'null';
    }
}

// 生成响应示例
function generateResponseExample(tool) {
    return `{
  "code": 200,
  "message": "success",
  "data": {
    "tool": "${tool.name}",
    "result": {
${generateToolSpecificResult(tool)}
    },
    "meta": {
      "processing_time": 0.123,
      "timestamp": "${new Date().toISOString()}"
    }
  }
}`;
}

// 生成工具特定结果
function generateToolSpecificResult(tool) {
    switch (tool.id) {
        case 'basic-indicator-analysis':
            return `      "time_range": "2020-2024",
      "target_type": "industry",
      "analysis_results": [
        { "indicator": "市场规模", "value": 1250.5, "unit": "亿元", "growth_rate": 15.3 },
        { "indicator": "企业数量", "value": 8542, "unit": "家", "growth_rate": 12.8 }
      ]`;
        case 'industrial-element-graph':
            return `      "total_nodes": 1285,
      "total_edges": 3420,
      "key_entities": [
        { "id": "ent_001", "name": "领军科技企业", "type": "企业", "importance": 0.95 }
      ]`;
        case 'industrial-chain-analysis':
            return `      "chain_structure": {
        "upstream": { "name": "上游环节", "market_share": 0.35 },
        "midstream": { "name": "中游环节", "market_share": 0.45 },
        "downstream": { "name": "下游环节", "market_share": 0.20 }
      }`;
        case 'technology-chain-analysis':
            return `      "evolution_path": [
        { "stage": "起步期", "period": "2010-2015", "maturity": 0.3 },
        { "stage": "发展期", "period": "2016-2020", "maturity": 0.65 }
      ]`;
        case 'enterprise-depth-analysis':
            return `      "overall_score": 0.87,
      "capability_analysis": {
        "innovation_capability": { "score": 0.92, "rank": "行业领先" },
        "market_capability": { "score": 0.85, "rank": "前列" }
      }`;
        case 'institution-depth-analysis':
            return `      "overall_assessment": { "score": 0.86, "level": "优秀" },
      "research_capability": {
        "output_quality": { "score": 0.91, "top_paper_ratio": 0.35 }
      }`;
        case 'talent-depth-analysis':
            return `      "talent_structure": {
        "total_count": 15420,
        "senior_experts": 1250,
        "middle_level_talents": 8542
      }`;
        case 'policy-depth-analysis':
            return `      "policy_content_analysis": {
        "total_policies": 156,
        "key_themes": [
          { "theme": "科技创新支持", "count": 45 }
        ]
      }`;
        case 'service-depth-analysis':
            return `      "service_capability": {
        "quality_level": { "average_score": 4.2 },
        "service_coverage": { "geographical_coverage": 0.92 }
      }`;
        case 'comprehensive-analysis':
            return `      "comprehensive_evaluation": {
        "overall_score": 0.87,
        "overall_level": "良好",
        "development_stage": "快速发展期"
      }`;
        default:
            return `      "items": [
        { "id": 1, "text": "示例结果1", "score": 0.95 },
        { "id": 2, "text": "示例结果2", "score": 0.87 }
      ]`;
    }
}

// 代码高亮
function highlightCode(code, lang) {
    let highlighted = code;

    // JSON高亮
    if (lang === 'json') {
        highlighted = highlighted
            .replace(/"([^"]+)":/g, '<span class="property">"$1":</span>')
            .replace(/:\s*"([^"]+)"/g, ': <span class="string">"$1"</span>')
            .replace(/:\s*(\d+\.?\d*)/g, ': <span class="number">$1</span>')
            .replace(/:\s*(true|false|null)/g, ': <span class="keyword">$1</span>');
    }

    // Python高亮
    if (lang === 'python') {
        highlighted = highlighted
            .replace(/(import|from|if|else|elif|for|while|def|class|return|print|in|not|and|or)/g, '<span class="keyword">$1</span>')
            .replace(/"([^"]+)"/g, '<span class="string">"$1"</span>')
            .replace(/#(.*)$/gm, '<span class="comment">#$1</span>')
            .replace(/\b(\d+)\b/g, '<span class="number">$1</span>');
    }

    // JavaScript/Node.js高亮
    if (lang === 'nodejs') {
        highlighted = highlighted
            .replace(/(const|let|var|function|return|if|else|for|while|class|import|require|export|new|this|try|catch)/g, '<span class="keyword">$1</span>')
            .replace(/"([^"]+)"/g, '<span class="string">"$1"</span>')
            .replace(/\/\/(.*)$/gm, '<span class="comment">//$1</span>')
            .replace(/\b(\d+)\b/g, '<span class="number">$1</span>');
    }

    return highlighted;
}

// 渲染测试表单
function renderTestForm() {
    const formContainer = document.getElementById('testForm');
    if (!formContainer) {
        console.error('testForm element not found');
        return;
    }

    console.log('Current tool:', currentTool.name);
    console.log('Parameters:', currentTool.params);

    const formHTML = `
        <div class="test-form">
            ${currentTool.params.map(param => generateFormField(param)).join('')}
        </div>
    `;

    console.log('Generated form HTML:', formHTML);
    formContainer.innerHTML = formHTML;
}

// 生成表单字段
function generateFormField(param) {
    const { name, type, required, desc } = param;

    // 特殊参数优先处理
    if (name === 'language') {
        return `
            <div class="form-group">
                <label>${name}</label>
                <select id="test_${name}" data-type="select">
                    <option value="zh">zh - 中文</option>
                    <option value="en">en - English</option>
                </select>
                <div class="form-help">${desc}</div>
            </div>
        `;
    }

    if (name === 'type') {
        const options = getTypeOptions(currentTool.id, name);
        return `
            <div class="form-group">
                <label>${name}</label>
                <select id="test_${name}" data-type="select">
                    ${options.map(opt => `<option value="${opt.value}" ${opt.default ? 'selected' : ''}>${opt.label}</option>`).join('')}
                </select>
                <div class="form-help">${desc}</div>
            </div>
        `;
    }

    if (name === 'mode') {
        const options = getTypeOptions(currentTool.id, name);
        return `
            <div class="form-group">
                <label>${name}</label>
                <select id="test_${name}" data-type="select">
                    ${options.map(opt => `<option value="${opt.value}" ${opt.default ? 'selected' : ''}>${opt.label}</option>`).join('')}
                </select>
                <div class="form-help">${desc}</div>
            </div>
        `;
    }

    if (name === 'method') {
        const options = getTypeOptions(currentTool.id, name);
        return `
            <div class="form-group">
                <label>${name}</label>
                <select id="test_${name}" data-type="select">
                    ${options.map(opt => `<option value="${opt.value}" ${opt.default ? 'selected' : ''}>${opt.label}</option>`).join('')}
                </select>
                <div class="form-help">${desc}</div>
            </div>
        `;
    }

    if (name === 'structure') {
        const options = getTypeOptions(currentTool.id, name);
        return `
            <div class="form-group">
                <label>${name}</label>
                <select id="test_${name}" data-type="select">
                    ${options.map(opt => `<option value="${opt.value}" ${opt.default ? 'selected' : ''}>${opt.label}</option>`).join('')}
                </select>
                <div class="form-help">${desc}</div>
            </div>
        `;
    }

    if (name === 'domain') {
        const options = getDomainOptions();
        return `
            <div class="form-group">
                <label>${name}</label>
                <select id="test_${name}" data-type="select">
                    ${options.map(opt => `<option value="${opt.value}" ${opt.default ? 'selected' : ''}>${opt.label}</option>`).join('')}
                </select>
                <div class="form-help">${desc}</div>
            </div>
        `;
    }

    // 按类型处理
    if (type === 'array' && name === 'documents') {
        return `
            <div class="form-group">
                <label>${name}${required ? '<span class="required-mark">*</span>' : ''}</label>
                <textarea id="test_${name}" placeholder='[{"id": "1", "text": "示例文本1"}, {"id": "2", "text": "示例文本2"}]' data-type="json"></textarea>
                <div class="form-help">${desc}</div>
            </div>
        `;
    }

    if (type === 'object' && name === 'clusters') {
        return `
            <div class="form-group">
                <label>${name}${required ? '<span class="required-mark">*</span>' : ''}</label>
                <textarea id="test_${name}" placeholder='{"cluster_0": {"documents": [{"id": "1", "text": "示例文本"}]}}' data-type="json"></textarea>
                <div class="form-help">${desc}</div>
            </div>
        `;
    }

    if (type === 'integer') {
        const options = getIntegerOptions(currentTool.id, name);
        if (options && options.length > 0) {
            return `
                <div class="form-group">
                    <label>${name}</label>
                    <select id="test_${name}" data-type="select">
                        ${options.map(opt => `<option value="${opt.value}" ${opt.default ? 'selected' : ''}>${opt.label}</option>`).join('')}
                    </select>
                    <div class="form-help">${desc}</div>
                </div>
            `;
        } else {
            return `
                <div class="form-group">
                    <label>${name}</label>
                    <input type="number" id="test_${name}" placeholder="请输入数字" data-type="integer" value="${getDefaultValue(name)}">
                    <div class="form-help">${desc}</div>
                </div>
            `;
        }
    }

    if (type === 'text' || type === 'string') {
        const isLongText = name === 'text' || name === 'citation_text';
        return `
            <div class="form-group">
                <label>${name}${required ? '<span class="required-mark">*</span>' : ''}</label>
                ${isLongText
                    ? `<textarea id="test_${name}" placeholder="请输入${desc.split('，')[0]}" data-type="string">${getDefaultValue(name)}</textarea>`
                    : `<input type="text" id="test_${name}" placeholder="${desc.split('，')[0]}" data-type="string" value="${getDefaultValue(name)}">`}
                <div class="form-help">${desc}</div>
            </div>
        `;
    }

    return '';
}

// 获取数字参数选项
function getIntegerOptions(_toolId, paramName) {
    if (paramName === 'depth' || paramName === 'network_depth') {
        return [
            { value: '1', label: '1 - 单层关联', default: false },
            { value: '2', label: '2 - 双层关联', default: true },
            { value: '3', label: '3 - 三层关联', default: false },
            { value: '4', label: '4 - 深度关联', default: false }
        ];
    }

    if (paramName === 'detail_level') {
        return [
            { value: '1', label: '1 - 简要分析', default: false },
            { value: '3', label: '3 - 标准分析', default: true },
            { value: '5', label: '5 - 深度分析', default: false }
        ];
    }

    return [];
}

// 获取领域选项
function getDomainOptions() {
    return [
        { value: '人工智能', label: '人工智能', default: true },
        { value: '智能制造', label: '智能制造', default: false },
        { value: '大数据', label: '大数据', default: false },
        { value: '生物医药', label: '生物医药', default: false },
        { value: '新材料', label: '新材料', default: false },
        { value: '新能源', label: '新能源', default: false },
        { value: '数字经济', label: '数字经济', default: false },
        { value: '网络安全', label: '网络安全', default: false }
    ];
}

// 获取类型选项
function getTypeOptions(toolId, paramName) {
    if (paramName === 'analysis_dimension') {
        switch (toolId) {
            case 'industrial-chain-analysis':
                return [
                    { value: 'structure', label: 'structure - 产业链结构', default: true },
                    { value: 'key-actors', label: 'key-actors - 关键主体' },
                    { value: 'synergy', label: 'synergy - 协同关系' }
                ];
            default:
                return [
                    { value: 'comprehensive', label: 'comprehensive - 综合分析', default: true },
                    { value: 'technology', label: 'technology - 技术维度' },
                    { value: 'market', label: 'market - 市场维度' }
                ];
        }
    }

    if (paramName === 'analysis_type') {
        return [
            { value: 'evolution', label: 'evolution - 技术演进', default: true },
            { value: 'relation', label: 'relation - 技术关联' },
            { value: 'key-tech', label: 'key-tech - 关键技术' }
        ];
    }

    if (paramName === 'analysis_scope') {
        return [
            { value: 'comprehensive', label: 'comprehensive - 全面分析', default: true },
            { value: 'technology', label: 'technology - 技术分析' },
            { value: 'market', label: 'market - 市场分析' }
        ];
    }

    if (paramName === 'analysis_level') {
        return [
            { value: 'field', label: 'field - 领域层面', default: true },
            { value: 'team', label: 'team - 团队层面' },
            { value: 'individual', label: 'individual - 个人层面' }
        ];
    }

    if (paramName === 'analysis_mode') {
        return [
            { value: 'content', label: 'content - 内容分析', default: true },
            { value: 'trend', label: 'trend - 趋势分析' },
            { value: 'impact', label: 'impact - 影响分析' }
        ];
    }

    if (paramName === 'target_type') {
        return [
            { value: 'industry', label: 'industry - 产业', default: true },
            { value: 'technology', label: 'technology - 技术' },
            { value: 'enterprise', label: 'enterprise - 企业' },
            { value: 'institution', label: 'institution - 机构' }
        ];
    }

    if (paramName === 'policy_level') {
        return [
            { value: '国家级', label: '国家级 - 国家级政策', default: true },
            { value: '省级', label: '省级 - 省级政策' },
            { value: '市级', label: '市级 - 市级政策' }
        ];
    }

    if (paramName === 'service_level') {
        return [
            { value: 'advanced', label: 'advanced - 高级服务', default: true },
            { value: 'comprehensive', label: 'comprehensive - 综合服务' },
            { value: 'basic', label: 'basic - 基础服务' }
        ];
    }

    if (paramName === 'geographic_scope') {
        return [
            { value: '全国', label: '全国 - 全国范围', default: true },
            { value: '长三角', label: '长三角 - 长三角区域' },
            { value: '珠三角', label: '珠三角 - 珠三角区域' },
            { value: '京津冀', label: '京津冀 - 京津冀区域' }
        ];
    }

    if (paramName === 'geographic_area') {
        return [
            { value: '全国', label: '全国 - 全国范围', default: true },
            { value: '华东', label: '华东 - 华东地区' },
            { value: '华北', label: '华北 - 华北地区' },
            { value: '华南', label: '华南 - 华南地区' }
        ];
    }

    if (paramName === 'benchmark') {
        return [
            { value: '行业平均', label: '行业平均 - 行业平均水平', default: true },
            { value: '领军企业', label: '领军企业 - 领军企业标准' },
            { value: '国际标准', label: '国际标准 - 国际对标标准' }
        ];
    }

    return [{ value: 'default', label: '默认选项', default: true }];
}

// 获取默认值
function getDefaultValue(paramName) {
    const defaults = {
        // 通用参数
        time_range: '2020-2024',
        time_span: '2010-2024',
        time_period: '年度分析',
        time_window: '2020-2024',

        // 目标参数
        target_type: 'industry',
        industry_domain: '人工智能',
        technology_domain: '深度学习',
        talent_domain: '人工智能专家',
        policy_domain: '科技创新',
        service_type: '技术服务',
        enterprise_name: '示例企业',
        institution_name: '示例科研机构',
        industry_name: '人工智能产业',

        // 分析参数
        analysis_dimension: 'structure',
        analysis_type: 'evolution',
        analysis_scope: 'comprehensive',
        analysis_level: 'field',
        analysis_mode: 'content',
        detail_level: 3,

        // 地理和范围参数
        geographic_scope: '全国',
        geographic_area: '全国',
        industry_context: '数字经济',

        // 数值参数
        network_depth: 2,

        // 多选参数
        indicators: '["市场规模", "企业数量", "投资规模"]',
        element_types: '["企业", "技术", "人才", "机构"]',
        relation_types: '["合作", "竞争"]',
        comparison_targets: '["全国平均", "长三角"]',
        evaluation_dimensions: '["科研产出", "合作网络", "影响力"]',

        // 字符串参数
        policy_level: '国家级',
        service_level: 'advanced',
        benchmark: '行业平均',
        comparison_base: '同行业平均水平',

        // 布尔参数
        benchmark_comparison: true
    };

    return defaults[paramName] || '';
}

// 执行测试
async function executeTest() {
    const testBtn = document.getElementById('executeBtn');
    const statusIndicator = document.getElementById('statusIndicator');
    const statusText = document.getElementById('statusText');
    const testResult = document.getElementById('testResult');

    // 更新状态
    testBtn.disabled = true;
    statusIndicator.classList.remove('error');
    statusIndicator.classList.add('loading');
    statusText.textContent = '请求中...';
    testResult.textContent = '发送请求到 API...';

    try {
        // 收集表单数据
        const data = {};
        for (const param of currentTool.params) {
            const input = document.getElementById(`test_${param.name}`);
            if (!input) continue;

            const value = input.value.trim();
            const dataType = input.dataset.type;

            if (param.required && !value) {
                throw new Error(`参数 ${param.name} 不能为空`);
            }

            if (dataType === 'json' && value) {
                try {
                    data[param.name] = JSON.parse(value);
                } catch (e) {
                    throw new Error(`参数 ${param.name} 的 JSON 格式不正确`);
                }
            } else if (dataType === 'integer' && value) {
                data[param.name] = parseInt(value, 10);
            } else if (value) {
                data[param.name] = value;
            }
        }

        // 发送 API 请求
        const response = await fetch(`http://localhost:3000${currentTool.endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
            signal: AbortSignal.timeout(10000) // 10秒超时
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const result = await response.json();

        // 显示结果
        testResult.innerHTML = highlightCode(JSON.stringify(result, null, 2), 'json');

        // 更新状态
        statusIndicator.classList.remove('loading');
        statusIndicator.classList.remove('error');
        statusText.textContent = '成功';
        testBtn.disabled = false;

    } catch (error) {
        // API 不可用时使用前端模拟数据
        console.log('API调用失败，使用模拟数据:', error.message);
        const mockResult = getMockResult(currentTool.id);
        testResult.innerHTML = highlightCode(JSON.stringify(mockResult, null, 2), 'json');

        // 更新状态为模拟模式
        statusIndicator.classList.remove('loading');
        statusIndicator.classList.remove('error');
        statusText.textContent = '演示模式 (API不可用)';
        testBtn.disabled = false;
    }
}

// 获取模拟数据
function getMockResult(toolId) {
    const mockData = {
        code: 200,
        message: 'success',
        data: {
            tool: currentTool.name,
            meta: {
                processing_time: (Math.random() * 0.5 + 0.1).toFixed(3),
                timestamp: new Date().toISOString()
            }
        }
    };

    switch (toolId) {
        case 'basic-indicator-analysis':
            mockData.data.result = {
                time_range: '2020-2024',
                target_type: 'industry',
                analysis_results: [
                    { indicator: '市场规模', value: 1250.5, unit: '亿元', growth_rate: 15.3, trend: '上升' },
                    { indicator: '企业数量', value: 8542, unit: '家', growth_rate: 12.8, trend: '稳定增长' },
                    { indicator: '投资规模', value: 320.8, unit: '亿元', growth_rate: 22.5, trend: '快速增长' }
                ],
                comparison_analysis: [
                    { target: '全国平均', score: 0.85, rank: 1 },
                    { target: '长三角', score: 0.92, rank: 1 }
                ]
            };
            break;

        case 'industrial-element-graph':
            mockData.data.result = {
                industry_domain: '人工智能',
                graph_info: {
                    total_nodes: 1285,
                    total_edges: 3420,
                    element_distribution: {
                        '企业': 456,
                        '技术': 324,
                        '人才': 312,
                        '机构': 193
                    }
                },
                key_entities: [
                    { id: 'ent_001', name: '领军科技企业', type: '企业', importance: 0.95 },
                    { id: 'tech_001', name: '核心技术', type: '技术', importance: 0.92 },
                    { id: 'tal_001', name: '院士专家', type: '人才', importance: 0.88 }
                ],
                key_relations: [
                    { source: 'ent_001', target: 'tech_001', relation: '研发合作', strength: 0.94 },
                    { source: 'tech_001', target: 'tal_001', relation: '技术依赖', strength: 0.87 }
                ]
            };
            break;

        case 'industrial-chain-analysis':
            mockData.data.result = {
                industry_name: '人工智能产业',
                analysis_dimension: 'structure',
                geographic_scope: '全国',
                chain_structure: {
                    upstream: {
                        name: '上游环节',
                        key_nodes: ['原材料供应商', '基础零部件制造商'],
                        market_share: 0.35,
                        competitiveness: 0.82
                    },
                    midstream: {
                        name: '中游环节',
                        key_nodes: ['核心设备制造商', '系统集成商'],
                        market_share: 0.45,
                        competitiveness: 0.88
                    },
                    downstream: {
                        name: '下游环节',
                        key_nodes: ['应用服务商', '终端用户'],
                        market_share: 0.20,
                        competitiveness: 0.76
                    }
                },
                key_links: [
                    { from: '上游', to: '中游', relation_type: '供应链', stability: 0.91 },
                    { from: '中游', to: '下游', relation_type: '产业链协作', stability: 0.87 }
                ]
            };
            break;

        case 'technology-chain-analysis':
            mockData.data.result = {
                technology_domain: '人工智能',
                analysis_type: 'evolution',
                time_span: '2010-2024',
                evolution_path: [
                    { stage: '起步期', period: '2010-2015', key_tech: ['基础算法', '简单模型'], maturity: 0.3 },
                    { stage: '发展期', period: '2016-2020', key_tech: ['深度学习', '预训练模型'], maturity: 0.65 },
                    { stage: '成熟期', period: '2021-2024', key_tech: ['大模型', '多模态融合'], maturity: 0.92 }
                ],
                key_technologies: [
                    { name: '核心技术A', maturity: 0.95, importance: 0.94, future_potential: 'high' },
                    { name: '关键技术B', maturity: 0.82, importance: 0.88, future_potential: 'medium' },
                    { name: '新兴技术C', maturity: 0.45, importance: 0.76, future_potential: 'high' }
                ]
            };
            break;

        case 'enterprise-depth-analysis':
            mockData.data.result = {
                enterprise_name: '示例企业',
                analysis_scope: 'comprehensive',
                overall_score: 0.87,
                capability_analysis: {
                    innovation_capability: { score: 0.92, rank: '行业领先', key_factors: ['研发投入', '专利数量'] },
                    market_capability: { score: 0.85, rank: '前列', key_factors: ['市场份额', '品牌影响'] },
                    financial_capability: { score: 0.84, rank: '稳定', key_factors: ['营收增长', '盈利能力'] }
                },
                strategic_layout: {
                    core_business: ['主营业务A', '主营业务B'],
                    emerging_business: ['新兴业务C', '前沿探索D'],
                    geographical_coverage: ['华东', '华南', '华北']
                },
                competitive_features: [
                    { feature: '技术创新优势', strength: 0.94, description: '核心技术领先行业' },
                    { feature: '产业链整合能力', strength: 0.88, description: '上下游协同发展' }
                ]
            };
            break;

        case 'institution-depth-analysis':
            mockData.data.result = {
                institution_name: '示例科研机构',
                evaluation_dimensions: ['科研产出', '合作网络', '影响力'],
                overall_assessment: { score: 0.86, level: '优秀' },
                research_capability: {
                    output_quality: { score: 0.91, top_paper_ratio: 0.35 },
                    innovation_activity: { score: 0.88, patent_count: 156 },
                    research_funding: { score: 0.82, total_funding: '5.2亿元' }
                },
                innovation_layout: {
                    key_fields: ['人工智能', '大数据', '智能制造'],
                    research_platforms: ['国家重点实验室', '工程技术中心'],
                    international_collaboration: { partner_count: 42, joint_projects: 18 }
                },
                impact_evaluation: {
                    academic_impact: { citation_score: 1250, h_index: 45 },
                    social_impact: { technology_transfer: 23, industry_consulting: 156 },
                    policy_impact: { advisory_participation: 12, policy_report_count: 8 }
                }
            };
            break;

        case 'talent-depth-analysis':
            mockData.data.result = {
                talent_domain: '人工智能',
                analysis_level: 'field',
                geographic_area: '全国',
                talent_structure: {
                    total_count: 15420,
                    senior_experts: 1250,
                    middle_level_talents: 8542,
                    junior_talents: 5628,
                    structure_optimization: 0.82
                },
                geographic_distribution: [
                    { region: '华东', count: 4562, density: '高' },
                    { region: '华北', count: 3215, density: '中高' },
                    { region: '华南', count: 2845, density: '中' },
                    { region: '其他', count: 4798, density: '中低' }
                ],
                network_analysis: {
                    collaboration_clusters: 8,
                    key_network_nodes: [
                        { name: '核心专家团队', size: 156, influence: 0.94 },
                        { name: '青年研究群体', size: 324, influence: 0.76 }
                    ],
                    talent_flow: { inflow: 1250, outflow: 890, net_increase: 360 }
                }
            };
            break;

        case 'policy-depth-analysis':
            mockData.data.result = {
                policy_domain: '科技创新',
                analysis_mode: 'content',
                policy_level: '国家级',
                policy_content_analysis: {
                    total_policies: 156,
                    key_themes: [
                        { theme: '科技创新支持', count: 45, coverage: 0.29 },
                        { theme: '产业扶持发展', count: 38, coverage: 0.24 },
                        { theme: '人才培养引进', count: 28, coverage: 0.18 }
                    ],
                    policy_focus: {
                        short_term: ['应急响应', '临时扶持'],
                        medium_term: ['产业升级', '技术突破'],
                        long_term: ['生态建设', '可持续发展']
                    }
                },
                policy_orientation: {
                    strategic_guidance: '推动产业高质量发展',
                    key_directions: ['技术创新', '产业转型', '生态优化'],
                    implementation_path: ['示范引领', '全面推进', '政策协同']
                },
                impact_scope: {
                    coverage_industries: ['人工智能', '智能制造', '生物医药'],
                    target_entities: ['企业', '科研机构', '产业园区'],
                    expected_impact: { economic: '显著', social: '明显', technological: '突出' }
                }
            };
            break;

        case 'service-depth-analysis':
            mockData.data.result = {
                service_type: '技术服务',
                industry_context: '数字经济',
                service_resources: {
                    total_providers: 1250,
                    service_categories: 15,
                    resource_distribution: {
                        '基础服务': 450,
                        '专业服务': 520,
                        '增值服务': 280
                    }
                },
                service_capability: {
                    quality_level: { average_score: 4.2, customer_satisfaction: 0.87 },
                    service_coverage: { geographical_coverage: 0.92, industry_coverage: 0.88 },
                    innovation_capability: { new_service_ratio: 0.35, tech_integration: 0.76 }
                },
                support_system: {
                    infrastructure: { data_center_coverage: 0.95, network_quality: 4.5 },
                    talent_support: { service_professionals: 12500, certification_rate: 0.68 },
                    policy_support: { supporting_policies: 25, funding_mechanisms: 8 }
                },
                service_gaps: [
                    { gap_type: '高端服务', severity: 'medium', suggestion: '引进国际服务商' },
                    { gap_type: '地域平衡', severity: 'low', suggestion: '优化服务网络布局' }
                ]
            };
            break;

        case 'comprehensive-analysis':
            mockData.data.result = {
                industry_target: '人工智能产业',
                analysis_dimensions: ['规模', '质量', '创新', '效益'],
                comprehensive_evaluation: {
                    overall_score: 0.87,
                    overall_level: '良好',
                    development_stage: '快速发展期'
                },
                dimensional_analysis: {
                    '规模': { score: 0.88, weight: 0.25, trend: '稳步增长' },
                    '质量': { score: 0.85, weight: 0.20, trend: '持续提升' },
                    '创新': { score: 0.91, weight: 0.30, trend: '快速增长' },
                    '效益': { score: 0.82, weight: 0.25, trend: '平稳发展' }
                },
                development_trend: {
                    short_term_outlook: '持续向好',
                    medium_term_prospects: '结构优化',
                    long_term_potential: '创新驱动'
                },
                key_strengths: [
                    { strength: '技术创新能力突出', score: 0.92 },
                    { strength: '市场规模优势明显', score: 0.88 }
                ],
                improvement_areas: [
                    { area: '产业结构优化', priority: 'high' },
                    { area: '国际合作水平', priority: 'medium' }
                ],
                strategic_recommendations: [
                    { recommendation: '加强核心技术研发', timeline: '1-2年' },
                    { recommendation: '优化产业布局结构', timeline: '2-3年' },
                    { recommendation: '拓展国际合作空间', timeline: '3-5年' }
                ]
            };
            break;

        default:
            mockData.data.result = {
                items: [
                    { id: 1, text: '示例结果1', score: 0.95 },
                    { id: 2, text: '示例结果2', score: 0.87 }
                ]
            };
    }

    return mockData;
}

// 绑定事件
function bindEvents() {
    // 侧边栏工具点击
    document.getElementById('toolNav').addEventListener('click', (e) => {
        console.log('Navigation clicked:', e.target);
        const item = e.target.closest('.tool-item');
        if (item) {
            console.log('Tool item clicked, ID:', item.dataset.id);
            selectTool(item.dataset.id);
        }
    });

    // 语言标签切换
    document.getElementById('langTabs').addEventListener('click', (e) => {
        if (e.target.classList.contains('tab')) {
            document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
            e.target.classList.add('active');
            currentLang = e.target.dataset.lang;
            updateCodeExamples();
        }
    });

    // 复制按钮
    document.getElementById('copyBtn').addEventListener('click', () => {
        const code = document.getElementById('codeExample').textContent;
        navigator.clipboard.writeText(code).then(() => {
            const btn = document.getElementById('copyBtn');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.5 4.5L5.5 12.5M5.5 4.5L13.5 12.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> 已复制';
            setTimeout(() => {
                btn.innerHTML = originalText;
            }, 2000);
        });
    });

    // 测试按钮 - 滚动到测试面板
    document.getElementById('testBtn').addEventListener('click', () => {
        const testPanel = document.getElementById('testPanel');
        testPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // 执行测试按钮
    document.getElementById('executeBtn').addEventListener('click', executeTest);

    // 清除结果按钮
    document.getElementById('clearOutputBtn').addEventListener('click', () => {
        document.getElementById('testResult').textContent = '等待测试执行...';
        document.getElementById('statusIndicator').classList.remove('error', 'loading');
        document.getElementById('statusText').textContent = '就绪';
    });
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);
