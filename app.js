// Manufacturing Ontology Demo Application

// Ontology Data Structure
const ontologyData = {
    classes: [
        {
            name: 'Equipment',
            icon: '⚙️',
            children: [
                { name: 'Machine', icon: '🏭' },
                { name: 'Robot', icon: '🤖' },
                { name: 'Conveyor', icon: '➡️' },
                { name: 'Sensor', icon: '📡' }
            ]
        },
        {
            name: 'Process',
            icon: '🔄',
            children: [
                { name: 'Assembly', icon: '🔧' },
                { name: 'Machining', icon: '⚒️' },
                { name: 'Inspection', icon: '🔍' },
                { name: 'Packaging', icon: '📦' }
            ]
        },
        {
            name: 'Product',
            icon: '📱',
            children: [
                { name: 'Component', icon: '🔩' },
                { name: 'SubAssembly', icon: '🧩' },
                { name: 'FinishedGood', icon: '✅' }
            ]
        },
        {
            name: 'Quality',
            icon: '⭐',
            children: [
                { name: 'Measurement', icon: '📏' },
                { name: 'Defect', icon: '❌' },
                { name: 'Specification', icon: '📋' }
            ]
        },
        {
            name: 'Resource',
            icon: '📊',
            children: [
                { name: 'Material', icon: '🧱' },
                { name: 'Energy', icon: '⚡' },
                { name: 'Worker', icon: '👷' }
            ]
        }
    ],
    properties: [
        { name: 'hasComponent', domain: 'Equipment', range: 'Component' },
        { name: 'producedBy', domain: 'Product', range: 'Process' },
        { name: 'requires', domain: 'Process', range: 'Resource' },
        { name: 'measures', domain: 'Sensor', range: 'Measurement' },
        { name: 'hasQuality', domain: 'Product', range: 'Quality' },
        { name: 'performs', domain: 'Machine', range: 'Process' },
        { name: 'usedIn', domain: 'Material', range: 'Product' },
        { name: 'operatedBy', domain: 'Equipment', range: 'Worker' }
    ],
    instances: [
        { name: 'CNC-Machine-001', type: 'Machine', status: 'Active' },
        { name: 'Assembly-Robot-A1', type: 'Robot', status: 'Active' },
        { name: 'Temp-Sensor-T01', type: 'Sensor', status: 'Active' },
        { name: 'Welding-Process', type: 'Assembly', status: 'Running' },
        { name: 'Final-Inspection', type: 'Inspection', status: 'Idle' },
        { name: 'Product-XY-2024', type: 'FinishedGood', status: 'InProduction' },
        { name: 'Steel-Plate-A', type: 'Material', status: 'Available' }
    ]
};

// Graph nodes and edges for visualization
const graphData = {
    nodes: [
        { id: 'equipment', label: 'Equipment', type: 'class', x: 400, y: 100, color: '#6366f1' },
        { id: 'machine', label: 'Machine', type: 'subclass', x: 250, y: 200, color: '#8b5cf6' },
        { id: 'sensor', label: 'Sensor', type: 'subclass', x: 550, y: 200, color: '#8b5cf6' },
        { id: 'process', label: 'Process', type: 'class', x: 200, y: 350, color: '#0ea5e9' },
        { id: 'product', label: 'Product', type: 'class', x: 600, y: 350, color: '#10b981' },
        { id: 'quality', label: 'Quality', type: 'class', x: 400, y: 450, color: '#f59e0b' },
        { id: 'measurement', label: 'Measurement', type: 'subclass', x: 500, y: 520, color: '#fbbf24' },
        { id: 'cnc001', label: 'CNC-001', type: 'instance', x: 150, y: 280, color: '#a855f7' },
        { id: 'sensor01', label: 'Sensor-T01', type: 'instance', x: 650, y: 280, color: '#a855f7' }
    ],
    edges: [
        { from: 'equipment', to: 'machine', label: 'subClassOf' },
        { from: 'equipment', to: 'sensor', label: 'subClassOf' },
        { from: 'machine', to: 'process', label: 'performs' },
        { from: 'process', to: 'product', label: 'produces' },
        { from: 'sensor', to: 'measurement', label: 'measures' },
        { from: 'product', to: 'quality', label: 'hasQuality' },
        { from: 'quality', to: 'measurement', label: 'hasValue' },
        { from: 'machine', to: 'cnc001', label: 'instance' },
        { from: 'sensor', to: 'sensor01', label: 'instance' }
    ]
};

// State
let selectedNode = null;
let currentTab = 'classes';

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    initHeroGraph();
    initMainGraph();
    initOntologyTree();
    initTabSwitching();
});

// Hero Graph Animation
function initHeroGraph() {
    const container = document.getElementById('hero-graph');
    if (!container) return;

    const canvas = document.createElement('canvas');
    canvas.width = container.offsetWidth;
    canvas.height = container.offsetHeight;
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d');

    // Animated nodes for hero section
    const heroNodes = [];
    const numNodes = 15;

    for (let i = 0; i < numNodes; i++) {
        heroNodes.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            radius: 8 + Math.random() * 12,
            color: ['#6366f1', '#0ea5e9', '#10b981', '#f59e0b'][Math.floor(Math.random() * 4)]
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw edges
        ctx.strokeStyle = 'rgba(99, 102, 241, 0.2)';
        ctx.lineWidth = 1;

        for (let i = 0; i < heroNodes.length; i++) {
            for (let j = i + 1; j < heroNodes.length; j++) {
                const dx = heroNodes[i].x - heroNodes[j].x;
                const dy = heroNodes[i].y - heroNodes[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 150) {
                    ctx.globalAlpha = 1 - dist / 150;
                    ctx.beginPath();
                    ctx.moveTo(heroNodes[i].x, heroNodes[i].y);
                    ctx.lineTo(heroNodes[j].x, heroNodes[j].y);
                    ctx.stroke();
                }
            }
        }
        ctx.globalAlpha = 1;

        // Update and draw nodes
        heroNodes.forEach(node => {
            node.x += node.vx;
            node.y += node.vy;

            if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
            if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

            // Draw glow
            const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.radius * 2);
            gradient.addColorStop(0, node.color + '40');
            gradient.addColorStop(1, 'transparent');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.radius * 2, 0, Math.PI * 2);
            ctx.fill();

            // Draw node
            ctx.fillStyle = node.color;
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            ctx.fill();
        });

        requestAnimationFrame(animate);
    }

    animate();

    // Resize handler
    window.addEventListener('resize', () => {
        canvas.width = container.offsetWidth;
        canvas.height = container.offsetHeight;
    });
}

// Main Interactive Graph
function initMainGraph() {
    const container = document.getElementById('main-graph');
    if (!container) return;

    const canvas = document.createElement('canvas');
    canvas.width = container.offsetWidth || 600;
    canvas.height = container.offsetHeight || 500;
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d');

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Scale factor for responsive
        const scale = Math.min(canvas.width / 800, canvas.height / 600);
        const offsetX = (canvas.width - 800 * scale) / 2;
        const offsetY = (canvas.height - 600 * scale) / 2;

        // Draw edges
        graphData.edges.forEach(edge => {
            const fromNode = graphData.nodes.find(n => n.id === edge.from);
            const toNode = graphData.nodes.find(n => n.id === edge.to);
            if (!fromNode || !toNode) return;

            const x1 = fromNode.x * scale + offsetX;
            const y1 = fromNode.y * scale + offsetY;
            const x2 = toNode.x * scale + offsetX;
            const y2 = toNode.y * scale + offsetY;

            // Draw line
            ctx.strokeStyle = 'rgba(99, 102, 241, 0.4)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();

            // Draw arrow
            const angle = Math.atan2(y2 - y1, x2 - x1);
            const arrowSize = 8;
            const midX = (x1 + x2) / 2;
            const midY = (y1 + y2) / 2;

            ctx.fillStyle = 'rgba(99, 102, 241, 0.6)';
            ctx.beginPath();
            ctx.moveTo(midX + arrowSize * Math.cos(angle), midY + arrowSize * Math.sin(angle));
            ctx.lineTo(midX + arrowSize * Math.cos(angle + 2.5), midY + arrowSize * Math.sin(angle + 2.5));
            ctx.lineTo(midX + arrowSize * Math.cos(angle - 2.5), midY + arrowSize * Math.sin(angle - 2.5));
            ctx.closePath();
            ctx.fill();

            // Draw label
            ctx.fillStyle = '#94a3b8';
            ctx.font = '10px Inter';
            ctx.textAlign = 'center';
            ctx.fillText(edge.label, midX, midY - 8);
        });

        // Draw nodes
        graphData.nodes.forEach(node => {
            const x = node.x * scale + offsetX;
            const y = node.y * scale + offsetY;
            const radius = node.type === 'class' ? 30 : node.type === 'subclass' ? 24 : 20;

            // Glow effect
            const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius * 1.5);
            gradient.addColorStop(0, node.color + '40');
            gradient.addColorStop(1, 'transparent');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(x, y, radius * 1.5, 0, Math.PI * 2);
            ctx.fill();

            // Node circle
            ctx.fillStyle = node.color;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();

            // Selected ring
            if (selectedNode === node.id) {
                ctx.strokeStyle = '#fff';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.arc(x, y, radius + 5, 0, Math.PI * 2);
                ctx.stroke();
            }

            // Label
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 11px Inter';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(node.label, x, y);
        });
    }

    draw();

    // Click handler
    canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const scale = Math.min(canvas.width / 800, canvas.height / 600);
        const offsetX = (canvas.width - 800 * scale) / 2;
        const offsetY = (canvas.height - 600 * scale) / 2;

        graphData.nodes.forEach(node => {
            const nx = node.x * scale + offsetX;
            const ny = node.y * scale + offsetY;
            const dist = Math.sqrt((x - nx) ** 2 + (y - ny) ** 2);

            if (dist < 30) {
                selectedNode = node.id;
                showNodeDetails(node);
                draw();
            }
        });
    });

    // Resize handler
    window.addEventListener('resize', () => {
        canvas.width = container.offsetWidth;
        canvas.height = container.offsetHeight;
        draw();
    });

    // Store draw function for external calls
    window.redrawGraph = draw;
}

// Show node details
function showNodeDetails(node) {
    const detailsContainer = document.getElementById('node-details');
    if (!detailsContainer) return;

    const relatedEdges = graphData.edges.filter(e => e.from === node.id || e.to === node.id);

    detailsContainer.innerHTML = `
        <h4>선택된 노드</h4>
        <div class="node-info">
            <div class="node-info-header">
                <span class="node-type-badge">${node.type}</span>
                <span class="node-info-name">${node.label}</span>
            </div>
            <div class="node-properties">
                <div class="node-property">
                    <span class="property-key">ID</span>
                    <span class="property-value">${node.id}</span>
                </div>
                <div class="node-property">
                    <span class="property-key">Type</span>
                    <span class="property-value">${node.type}</span>
                </div>
                <div class="node-property">
                    <span class="property-key">Connections</span>
                    <span class="property-value">${relatedEdges.length}</span>
                </div>
                <div class="node-property">
                    <span class="property-key">Position</span>
                    <span class="property-value">(${node.x}, ${node.y})</span>
                </div>
            </div>
        </div>
    `;
}

// Initialize Ontology Tree
function initOntologyTree() {
    renderTree('classes');
}

function renderTree(tab) {
    const container = document.getElementById('ontology-tree');
    if (!container) return;

    let html = '';

    if (tab === 'classes') {
        ontologyData.classes.forEach(cls => {
            html += `
                <div class="tree-node" onclick="selectTreeNode('${cls.name}')">
                    <span class="tree-node-icon">${cls.icon}</span>
                    <span>${cls.name}</span>
                </div>
            `;
            if (cls.children) {
                html += '<div class="tree-children">';
                cls.children.forEach(child => {
                    html += `
                        <div class="tree-node" onclick="selectTreeNode('${child.name}')">
                            <span class="tree-node-icon">${child.icon}</span>
                            <span>${child.name}</span>
                        </div>
                    `;
                });
                html += '</div>';
            }
        });
    } else if (tab === 'properties') {
        ontologyData.properties.forEach(prop => {
            html += `
                <div class="tree-node" onclick="selectTreeNode('${prop.name}')">
                    <span class="tree-node-icon">🔗</span>
                    <span>${prop.name}</span>
                </div>
                <div class="tree-children" style="font-size: 0.8em; color: #94a3b8;">
                    ${prop.domain} → ${prop.range}
                </div>
            `;
        });
    } else if (tab === 'instances') {
        ontologyData.instances.forEach(inst => {
            const statusColor = inst.status === 'Active' ? '#10b981' :
                               inst.status === 'Running' ? '#0ea5e9' : '#f59e0b';
            html += `
                <div class="tree-node" onclick="selectTreeNode('${inst.name}')">
                    <span class="tree-node-icon">📌</span>
                    <span>${inst.name}</span>
                    <span style="margin-left: auto; color: ${statusColor}; font-size: 0.75em;">●</span>
                </div>
                <div class="tree-children" style="font-size: 0.8em; color: #94a3b8;">
                    type: ${inst.type}
                </div>
            `;
        });
    }

    container.innerHTML = html;
}

function selectTreeNode(name) {
    const nodes = document.querySelectorAll('.tree-node');
    nodes.forEach(n => n.classList.remove('active'));
    event.currentTarget.classList.add('active');

    // Find and highlight corresponding graph node
    const graphNode = graphData.nodes.find(n =>
        n.label.toLowerCase().includes(name.toLowerCase()) ||
        n.id.toLowerCase().includes(name.toLowerCase())
    );

    if (graphNode) {
        selectedNode = graphNode.id;
        showNodeDetails(graphNode);
        if (window.redrawGraph) window.redrawGraph();
    }
}

// Tab switching
function initTabSwitching() {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentTab = tab.dataset.tab;
            renderTree(currentTab);
        });
    });
}

// Execute SPARQL Query (simulated)
function executeQuery() {
    const queryInput = document.getElementById('sparql-query');
    const resultsContainer = document.getElementById('query-results');
    const query = queryInput.value;

    // Simulate query execution
    resultsContainer.innerHTML = `
        <h4>Query Results</h4>
        <div class="loading" style="padding: 1rem; text-align: center; color: #94a3b8;">
            Executing query...
        </div>
    `;

    setTimeout(() => {
        // Simulated results based on query
        let results = [];

        if (query.toLowerCase().includes('equipment')) {
            results = [
                { subject: 'mfg:CNC-Machine-001', predicate: 'rdf:type', object: 'mfg:Machine' },
                { subject: 'mfg:Assembly-Robot-A1', predicate: 'rdf:type', object: 'mfg:Robot' },
                { subject: 'mfg:Temp-Sensor-T01', predicate: 'rdf:type', object: 'mfg:Sensor' }
            ];
        } else if (query.toLowerCase().includes('process')) {
            results = [
                { subject: 'mfg:Welding-Process', predicate: 'mfg:performs', object: 'mfg:Assembly' },
                { subject: 'mfg:Final-Inspection', predicate: 'rdf:type', object: 'mfg:Inspection' }
            ];
        } else {
            results = [
                { subject: 'mfg:Equipment', predicate: 'rdfs:subClassOf', object: 'owl:Thing' },
                { subject: 'mfg:Machine', predicate: 'rdfs:subClassOf', object: 'mfg:Equipment' },
                { subject: 'mfg:Process', predicate: 'mfg:produces', object: 'mfg:Product' }
            ];
        }

        resultsContainer.innerHTML = `
            <h4>Query Results</h4>
            <table class="query-result-table">
                <thead>
                    <tr>
                        <th>Subject</th>
                        <th>Predicate</th>
                        <th>Object</th>
                    </tr>
                </thead>
                <tbody>
                    ${results.map(r => `
                        <tr>
                            <td>${r.subject}</td>
                            <td>${r.predicate}</td>
                            <td>${r.object}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            <div style="margin-top: 0.75rem; font-size: 0.75rem; color: #94a3b8;">
                ${results.length} results returned in 0.023s
            </div>
        `;
    }, 800);
}

// Graph controls
function resetGraph() {
    selectedNode = null;
    if (window.redrawGraph) window.redrawGraph();

    const detailsContainer = document.getElementById('node-details');
    if (detailsContainer) {
        detailsContainer.innerHTML = `
            <h4>선택된 노드</h4>
            <p class="placeholder-text">노드를 클릭하여 상세 정보를 확인하세요</p>
        `;
    }
}

function expandAll() {
    // Animation effect
    graphData.nodes.forEach((node, i) => {
        setTimeout(() => {
            node.x += (Math.random() - 0.5) * 50;
            node.y += (Math.random() - 0.5) * 50;
            if (window.redrawGraph) window.redrawGraph();
        }, i * 50);
    });
}

// Scroll to demo
function scrollToDemo() {
    document.getElementById('demo').scrollIntoView({ behavior: 'smooth' });
}
