import './style.css'

// State management
const state = {
    currentStep: 'jd',
    jobDescription: '',
    resume: '',
    analysis: null,
    alignment: null
};

// DOM Elements
const elements = {
    steps: {
        jd: document.getElementById('step-jd'),
        jdResults: document.getElementById('step-jd-results'),
        resume: document.getElementById('step-resume'),
        alignment: document.getElementById('step-alignment')
    },
    loading: document.getElementById('loading'),
    loadingText: document.getElementById('loading-text'),
    inputs: {
        jd: document.getElementById('jd-input'),
        resume: document.getElementById('resume-input')
    },
    displays: {
        signals: document.getElementById('signals-display'),
        alignment: document.getElementById('alignment-display')
    },
    btns: {
        analyzeJd: document.getElementById('analyze-jd-btn'),
        backToJd: document.getElementById('back-to-jd-btn'),
        proceedToResume: document.getElementById('proceed-to-resume-btn'),
        backToResults: document.getElementById('back-to-results-btn'),
        analyzeResume: document.getElementById('analyze-resume-btn'),
        restart: document.getElementById('restart-btn')
    }
};

// Navigation
function showStep(stepName) {
    Object.values(elements.steps).forEach(step => step.classList.remove('active'));
    elements.loading.style.display = 'none';
    
    if (elements.steps[stepName]) {
        elements.steps[stepName].classList.add('active');
        state.currentStep = stepName;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function showLoading(text) {
    Object.values(elements.steps).forEach(step => step.classList.remove('active'));
    elements.loading.style.display = 'flex';
    elements.loadingText.textContent = text;
}

// Logic: JD Analysis
async function analyzeJD() {
    const jd = elements.inputs.jd.value.trim();
    if (!jd) return alert('Please paste a job description.');
    
    state.jobDescription = jd;
    showLoading('Decoding hiring signals...');

    // Simulate API delay
    await new Promise(r => setTimeout(r, 1500));

    // Mock Extraction (In real app, this would be an LLM call)
    state.analysis = mockSignalExtraction(jd);
    
    renderSignals(state.analysis);
    showStep('jdResults');
}

function mockSignalExtraction(text) {
    // Basic heuristic or hardcoded for demo
    // In a real MVP, this prompt would go to OpenAI/Claude
    return {
        required: ["System Design", "Scalability", "Relational Databases (SQL)", "Cloud Infrastructure"],
        preferred: ["TypeScript/Node.js", "Docker/K8s", "CI/CD Pipelines"],
        expectations: "Mid-Level Professional (3-5 years)",
        tools: ["AWS/GCP", "PostgreSQL", "Redis", "Terraform"]
    };
}

function renderSignals(analysis) {
    const container = elements.displays.signals;
    container.innerHTML = `
        <div class="signal-category required">
            <h3>Core Required Signals</h3>
            <ul class="signal-list">
                ${analysis.required.map(s => `<li class="signal-item">${s}</li>`).join('')}
            </ul>
        </div>
        <div class="signal-category">
            <h3>Preferred Signals</h3>
            <ul class="signal-list">
                ${analysis.preferred.map(s => `<li class="signal-item">${s}</li>`).join('')}
            </ul>
        </div>
        <div class="signal-category">
            <h3>Exp. Depth Expectations</h3>
            <p style="font-size: 0.9375rem; color: var(--text-primary);">${analysis.expectations}</p>
        </div>
        <div class="signal-category">
            <h3>Tool Familiarity</h3>
            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.5rem;">
                ${analysis.tools.map(t => `<span class="mono" style="font-size: 0.75rem;">${t}</span>`).join('')}
            </div>
        </div>
    `;
}

// Logic: Resume Mapping
async function mapResume() {
    const resume = elements.inputs.resume.value.trim();
    if (!resume) return alert('Please paste your resume.');

    state.resume = resume;
    showLoading('Mapping alignment to signals...');

    // Simulate API delay
    await new Promise(r => setTimeout(r, 2000));

    state.alignment = mockAlignmentMapping(state.jobDescription, resume);
    renderAlignment(state.alignment);
    showStep('alignment');
}

function mockAlignmentMapping(jd, resume) {
    return {
        mappings: [
            {
                signal: "Scalability",
                status: "partial",
                observation: "Resume mentions performance but doesn't quantify scale or concurrency handling.",
                original: "Optimized SQL queries for faster data retrieval and improved application performance.",
                suggested: "Optimized relational database architecture, reducing query latency by 40% for a platform handling 50k+ daily active users."
            },
            {
                signal: "Relational Databases",
                status: "present",
                observation: "Clear evidence of strong PostgreSQL and MySQL experience across multiple roles.",
                original: null, 
                suggested: null
            },
            {
                signal: "Cloud Infrastructure",
                status: "missing",
                observation: "Hiring signal emphasizes AWS/Terraform, which are not currently mentioned in your resume.",
                original: "Managed application deployment on virtual machines.",
                suggested: "Architected and managed AWS cloud infrastructure using Terraform (IaC), ensuring high availability across multiple regions."
            }
        ]
    };
}

function renderAlignment(alignment) {
    const container = elements.displays.alignment;
    container.innerHTML = `
        <h2 style="margin-bottom: 2rem;">Signal Alignment Analysis</h2>
        ${alignment.mappings.map(m => `
            <div class="mapping-card step-card active">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.5rem;">
                    <h3 style="font-size: 1.1rem;">${m.signal}</h3>
                    <span class="status-badge status-${m.status}">${m.status}</span>
                </div>
                <p style="color: var(--text-secondary); font-size: 0.9375rem; margin-bottom: 1rem;">
                    ${m.observation}
                </p>
                
                ${m.suggested ? `
                    <div class="diff-view">
                        <div class="diff-panel">
                            <h4>Original</h4>
                            <div class="diff-content original">${m.original}</div>
                        </div>
                        <div class="diff-panel">
                            <h4>Suggested Refinement</h4>
                            <div class="diff-content suggested">${m.suggested}</div>
                        </div>
                    </div>
                ` : ''}
            </div>
        `).join('')}
        
        <div style="margin-top: 2rem; background: var(--bg-tertiary); padding: 1.5rem; border-radius: var(--radius-md); border-left: 3px solid var(--accent-primary);">
            <h4 style="margin-bottom: 0.5rem;">Analysis Complete</h4>
            <p style="color: var(--text-secondary); font-size: 0.875rem;">
                These suggestions prioritize <strong>diagnostic clarity</strong> over exaggeration. 
                Use these refinements to signal your existing experience more effectively.
            </p>
        </div>
    `;
}

// Event Listeners
elements.btns.analyzeJd.addEventListener('click', analyzeJD);
elements.btns.backToJd.addEventListener('click', () => showStep('jd'));
elements.btns.proceedToResume.addEventListener('click', () => showStep('resume'));
elements.btns.backToResults.addEventListener('click', () => showStep('jdResults'));
elements.btns.analyzeResume.addEventListener('click', mapResume);
elements.btns.restart.addEventListener('click', () => {
    elements.inputs.jd.value = '';
    elements.inputs.resume.value = '';
    showStep('jd');
});

// Initial Focus
window.addEventListener('load', () => {
    elements.inputs.jd.focus();
});
