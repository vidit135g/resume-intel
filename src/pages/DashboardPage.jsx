import { useState } from 'react';
import {
  Download,
  FileText,
  Shield,
  Target,
  Brain,
  Briefcase,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Minus,
  Copy,
  Check,
  TrendingUp,
  BarChart3,
  ClipboardList,
  GraduationCap,
  Award,
  Star,
  Lightbulb,
  ArrowUpRight,
  Hash,
  Tag,
  Compass,
  FileCheck,
  Info,
  ScrollText,
} from 'lucide-react';
import { useAnalysisContext } from '../context/AnalysisContext';
import ScoreGauge from '../components/ScoreGauge';
import RadarChart from '../components/RadarChart';
import BarChartComponent from '../components/BarChart';
import DoughnutChart from '../components/DoughnutChart';
import DetailPanel from '../components/DetailPanel';
import ResumeCopilot from '../components/ResumeCopilot';
import InterviewPrepPanel from '../components/InterviewPrepPanel';
import SalaryStrategyPanel from '../components/SalaryStrategyPanel';
import { generatePDFReport, generateDOCXReport, generateRefinedResumeDOCX, generateRefinedResumePDF, generateCoverLetterPDF, generateCoverLetterDOCX } from '../services/reportGenerator';
import { getScoreColor, getVerdict } from '../utils/constants';
import './DashboardPage.css';

export default function DashboardPage() {
  const { state } = useAnalysisContext();
  const { scores, matchResults, recruiterResults, atsResults, enhancementResults, jdDetails, jdQuality, resumeData, refinementResults, coverLetterResults, interviewResults, salaryResults } = state;
  const [copied, setCopied] = useState(false);

  // Score Weights state (percentages, default sum = 100)
  const [weights, setWeights] = useState({
    ats: 20,
    skills: 30,
    experience: 20,
    responsibility: 15,
    certifications: 5,
    education: 5,
    recruiter: 5,
  });

  if (!scores) return null;

  const sumWeights = Object.values(weights).reduce((a, b) => a + b, 0);
  
  const componentScores = {
    ats: atsResults?.atsScore || 0,
    skills: matchResults?.skillMatch?.score || 0,
    experience: matchResults?.experienceMatch?.score || 0,
    responsibility: matchResults?.responsibilityMatch?.score || 0,
    certifications: matchResults?.certificationMatch?.score || 0,
    education: matchResults?.educationMatch?.score || 0,
    recruiter: recruiterResults?.recruiterScore || 0,
  };

  const simulatedOverallScore = sumWeights > 0
    ? Math.round(
        Object.entries(weights).reduce((total, [key, val]) => {
          return total + (componentScores[key] || 0) * (val / sumWeights);
        }, 0)
      )
    : 0;

  const simulatedVerdict = getVerdict(simulatedOverallScore);
  const verdictClass = simulatedOverallScore >= 85 ? 'strong' : simulatedOverallScore >= 70 ? 'good' : simulatedOverallScore >= 50 ? 'moderate' : 'weak';

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPDF = () => {
    generatePDFReport({ 
      scores: { ...scores, overallScore: simulatedOverallScore, verdict: simulatedVerdict }, 
      jdAnalysis: jdDetails, 
      jdQuality, 
      matchResults, 
      recruiterResults, 
      atsResults, 
      enhancementResults, 
      resumeData 
    });
  };

  const handleDownloadDOCX = () => {
    generateDOCXReport({ 
      scores: { ...scores, overallScore: simulatedOverallScore, verdict: simulatedVerdict }, 
      jdAnalysis: jdDetails, 
      jdQuality, 
      matchResults, 
      recruiterResults, 
      atsResults, 
      enhancementResults, 
      resumeData 
    });
  };

  // Radar chart data
  const radarData = [
    matchResults?.skillMatch?.score || 0,
    matchResults?.experienceMatch?.score || 0,
    matchResults?.responsibilityMatch?.score || 0,
    matchResults?.certificationMatch?.score || 0,
    matchResults?.educationMatch?.score || 0,
  ];

  // Section scores bar chart
  const sectionLabels = ['Summary', 'Skills', 'Experience', 'Education', 'Certs', 'Projects'];
  const sectionData = [
    scores.sectionScores?.summary || 0,
    scores.sectionScores?.skills || 0,
    scores.sectionScores?.experience || 0,
    scores.sectionScores?.education || 0,
    scores.sectionScores?.certifications || 0,
    scores.sectionScores?.projects || 0,
  ];

  // ATS doughnut
  const atsLabels = ['Formatting', 'Structure', 'Readability', 'Compatibility', 'Parsing'];
  const atsData = [
    atsResults?.breakdown?.formatting || 0,
    atsResults?.breakdown?.structure || 0,
    atsResults?.breakdown?.readability || 0,
    atsResults?.breakdown?.atsCompatibility || 0,
    atsResults?.breakdown?.parsingConfidence || 0,
  ];

  return (
    <div className="dashboard">
      <div className="page-hero">
        <div className="page-hero-content">
          <div className="dashboard-header animate-fade-in-up" style={{ width: '100%' }}>
            <div className="dashboard-header-info">
              <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, letterSpacing: '-0.04em', color: '#ffffff', textShadow: '0 2px 30px rgba(0,0,0,0.2)' }}>
                Analysis for <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>{resumeData?.personal?.name || 'Candidate'}</span>
              </h1>
              <div className="dashboard-header-meta" style={{ marginTop: 'var(--space-2)', color: 'rgba(255,255,255,0.75)' }}>
                <span>Position: {jdDetails?.title || 'N/A'}</span>
                <span>•</span>
                <span>{jdDetails?.seniorityLevel || ''} Level</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ position: 'relative', marginTop: '40px', zIndex: 10 }}>
        <div className="neon-grid-bg" />

      {/* Score Cards */}
      <div className="dashboard-scores stagger-children">
        <ScoreGauge
          score={simulatedOverallScore}
          size={140}
          label="Overall Match"
          subtitle="Weighted composite score"
        />
        <ScoreGauge
          score={scores.atsScore}
          size={120}
          label="ATS Score"
          subtitle="ATS compatibility rating"
        />
        <ScoreGauge
          score={scores.resumeMatchScore}
          size={120}
          label="Resume Match"
          subtitle="Content match to JD"
        />

        <div className="verdict-card glass-card-static">
          <div className={`verdict-badge ${verdictClass}`}>
            {simulatedVerdict}
          </div>
          <div className="score-card-title">Recruiter Verdict</div>
          <div className="verdict-reason">
            {recruiterResults?.interviewRecommendation
              ? recruiterResults.interviewRecommendation.slice(0, 120) + (recruiterResults.interviewRecommendation.length > 120 ? '…' : '')
              : 'Based on overall analysis'}
          </div>
        </div>
      </div>

      {/* Recruiter Weight Simulator Panel */}
      <div className="simulator-panel glass-card-static animate-fade-in-up" style={{ padding: 'var(--space-6)', marginBottom: 'var(--space-8)' }}>
        <h3 className="section-title" style={{ fontSize: 'var(--text-lg)', fontWeight: '700', marginBottom: 'var(--space-2)' }}>
          <Sparkles size={20} className="gradient-text" style={{ flexShrink: 0 }} /> Score Weight Simulator
        </h3>
        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginBottom: 'var(--space-5)', lineHeight: 'var(--leading-relaxed)' }}>
          Adjust sliders to simulate recruiter priorities. Overall Match recalculates live. Sliders are automatically normalized to total 100%.
        </p>
        
        <div className="simulator-grid">
          {Object.entries(weights).map(([key, value]) => {
            const normalizedPercent = sumWeights > 0 ? Math.round((value / sumWeights) * 100) : 0;
            const labels = {
              ats: 'ATS Score',
              skills: 'Skills Match',
              experience: 'Experience Match',
              responsibility: 'Responsibilities',
              certifications: 'Certifications',
              education: 'Education Match',
              recruiter: 'Recruiter Verdict',
            };
            return (
              <div key={key} className="slider-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)', fontWeight: '600', marginBottom: '4px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{labels[key]}</span>
                  <span style={{ color: 'var(--accent-indigo)', fontFamily: 'var(--font-mono)' }}>{normalizedPercent}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={value}
                  onChange={(e) => setWeights({ ...weights, [key]: parseInt(e.target.value) || 0 })}
                  className="simulator-slider"
                />
              </div>
            );
          })}
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'var(--space-4)' }}>
          <button 
            className="btn btn-secondary btn-sm"
            onClick={() => setWeights({
              ats: 20,
              skills: 30,
              experience: 20,
              responsibility: 15,
              certifications: 5,
              education: 5,
              recruiter: 5,
            })}
          >
            Reset Weights
          </button>
        </div>
      </div>

      {/* Charts */}
      <div className="dashboard-charts stagger-children">
        <div className="chart-card glass-card-static">
          <div className="chart-card-title">Match Dimensions</div>
          <RadarChart
            key={state.theme}
            data={radarData}
            labels={['Skills', 'Experience', 'Responsibility', 'Certifications', 'Education']}
          />
        </div>

        <div className="chart-card glass-card-static">
          <div className="chart-card-title">Section Scores</div>
          <BarChartComponent key={state.theme} data={sectionData} labels={sectionLabels} />
        </div>

        <div className="chart-card glass-card-static">
          <div className="chart-card-title">ATS Breakdown</div>
          <DoughnutChart key={state.theme} data={atsData} labels={atsLabels} />
        </div>
      </div>

      {/* Detail Panels */}
      <div className="dashboard-details">
        {/* JD Quality */}
        <DetailPanel title="JD Quality Assessment" icon={FileText} score={jdQuality?.jdScore} defaultOpen={false}>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)', lineHeight: 'var(--leading-relaxed)' }}>
            {jdQuality?.reason}
          </p>
          {jdQuality?.issues?.length > 0 && (
            <div className="detail-list">
              {jdQuality.issues.map((issue, i) => (
                <div key={i} className={`detail-item ${issue.severity === 'critical' ? 'weakness' : issue.severity === 'important' ? 'warning' : 'info'}`}>
                  <div className="detail-item-icon">
                    {issue.severity === 'critical' ? <XCircle size={16} color="var(--error)" /> :
                     issue.severity === 'important' ? <AlertTriangle size={16} color="var(--warning)" /> :
                     <Minus size={16} color="var(--info)" />}
                  </div>
                  <div className="detail-item-content">
                    <div className="detail-item-title">{issue.description}</div>
                    {issue.recommendation && (
                      <div className="detail-item-description">→ {issue.recommendation}</div>
                    )}
                    <div className="detail-item-meta">{issue.category} • {issue.severity}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </DetailPanel>

        {/* Skills Match */}
        <DetailPanel title="Skills Match" icon={Target} score={matchResults?.skillMatch?.score} defaultOpen={true}>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)', lineHeight: 'var(--leading-relaxed)' }}>
            {matchResults?.skillMatch?.reason}
          </p>

          {matchResults?.skillMatch?.matched?.length > 0 && (
            <>
              <div style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--success)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-wide)', marginBottom: 'var(--space-2)' }}>
                Matched Skills ({matchResults.skillMatch.matched.length})
              </div>
              <div className="skills-grid">
                {matchResults.skillMatch.matched.map((m, i) => (
                  <span key={i} className="skill-tag matched" title={m.found}>
                    <CheckCircle2 size={12} /> {m.required}
                  </span>
                ))}
              </div>
            </>
          )}

          {matchResults?.skillMatch?.partialMatches?.length > 0 && (
            <div style={{ marginTop: 'var(--space-4)' }}>
              <div style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--warning)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-wide)', marginBottom: 'var(--space-2)' }}>
                Partial Matches ({matchResults.skillMatch.partialMatches.length})
              </div>
              <div className="skills-grid">
                {matchResults.skillMatch.partialMatches.map((m, i) => (
                  <span key={i} className="skill-tag partial" title={m.explanation}>
                    <Minus size={12} /> {m.required}
                  </span>
                ))}
              </div>
            </div>
          )}

          {matchResults?.skillMatch?.missing?.length > 0 && (
            <div style={{ marginTop: 'var(--space-4)' }}>
              <div style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--error)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-wide)', marginBottom: 'var(--space-2)' }}>
                Missing Skills ({matchResults.skillMatch.missing.length})
              </div>
              <div className="skills-grid">
                {matchResults.skillMatch.missing.map((m, i) => (
                  <span key={i} className={`skill-tag missing ${m.importance === 'critical' ? 'critical' : ''}`} title={m.suggestion}>
                    <XCircle size={12} /> {m.skill}
                    {m.importance === 'critical' && <Star size={10} />}
                  </span>
                ))}
              </div>
            </div>
          )}
        </DetailPanel>

        {/* Experience & Responsibility Match */}
        <div className="dashboard-detail-grid">
          <DetailPanel title="Experience Match" icon={TrendingUp} score={matchResults?.experienceMatch?.score} defaultOpen={true}>
            <div className="detail-list">
              <div className="detail-item info">
                <div className="detail-item-content">
                  <div className="detail-item-title">Required: {matchResults?.experienceMatch?.required}</div>
                  <div className="detail-item-description">Demonstrated: {matchResults?.experienceMatch?.demonstrated}</div>
                </div>
              </div>
            </div>
            {matchResults?.experienceMatch?.gapAnalysis && (
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 'var(--space-3)', lineHeight: 'var(--leading-relaxed)' }}>
                {matchResults.experienceMatch.gapAnalysis}
              </p>
            )}
          </DetailPanel>

          <DetailPanel title="Education Match" icon={GraduationCap} score={matchResults?.educationMatch?.score} defaultOpen={true}>
            <div className="detail-list">
              <div className={`detail-item ${matchResults?.educationMatch?.meetsRequirement ? 'strength' : 'weakness'}`}>
                <div className="detail-item-icon">
                  {matchResults?.educationMatch?.meetsRequirement
                    ? <CheckCircle2 size={16} color="var(--success)" />
                    : <XCircle size={16} color="var(--error)" />}
                </div>
                <div className="detail-item-content">
                  <div className="detail-item-title">Required: {matchResults?.educationMatch?.required || 'Not specified'}</div>
                  <div className="detail-item-description">Found: {matchResults?.educationMatch?.found || 'N/A'}</div>
                </div>
              </div>
            </div>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 'var(--space-3)', lineHeight: 'var(--leading-relaxed)' }}>
              {matchResults?.educationMatch?.reason}
            </p>
          </DetailPanel>
        </div>

        {/* Recruiter Strengths & Weaknesses */}
        <div className="dashboard-detail-grid">
          <DetailPanel title="Strengths" icon={CheckCircle2} defaultOpen={true}>
            <div className="detail-list">
              {recruiterResults?.strengths?.map((s, i) => (
                <div key={i} className="detail-item strength">
                  <div className="detail-item-icon">
                    <CheckCircle2 size={16} color="var(--success)" />
                  </div>
                  <div className="detail-item-content">
                    <div className="detail-item-title">{typeof s === 'string' ? s : s.description}</div>
                    {typeof s !== 'string' && s.evidence && (
                      <div className="detail-item-description">{s.evidence}</div>
                    )}
                    {typeof s !== 'string' && s.category && (
                      <div className="detail-item-meta">{s.category}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </DetailPanel>

          <DetailPanel title="Weaknesses" icon={AlertTriangle} defaultOpen={true}>
            <div className="detail-list">
              {recruiterResults?.weaknesses?.map((w, i) => (
                <div key={i} className={`detail-item ${w.severity === 'critical' ? 'weakness' : 'warning'}`}>
                  <div className="detail-item-icon">
                    <AlertTriangle size={16} color={w.severity === 'critical' ? 'var(--error)' : 'var(--warning)'} />
                  </div>
                  <div className="detail-item-content">
                    <div className="detail-item-title">{typeof w === 'string' ? w : w.description}</div>
                    {typeof w !== 'string' && w.suggestion && (
                      <div className="detail-item-description">→ {w.suggestion}</div>
                    )}
                    {typeof w !== 'string' && (
                      <div className="detail-item-meta">{w.category} • {w.severity}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </DetailPanel>
        </div>

        {/* ATS Findings */}
        <DetailPanel title="ATS Compliance" icon={Shield} score={atsResults?.atsScore} defaultOpen={false}>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)', lineHeight: 'var(--leading-relaxed)' }}>
            {atsResults?.reason}
          </p>

          {atsResults?.positives?.length > 0 && (
            <div style={{ marginBottom: 'var(--space-4)' }}>
              <div style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--success)', marginBottom: 'var(--space-2)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-wide)' }}>
                Positives
              </div>
              <div className="detail-list">
                {atsResults.positives.map((p, i) => (
                  <div key={i} className="detail-item strength">
                    <CheckCircle2 size={14} color="var(--success)" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{p}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {atsResults?.issues?.length > 0 && (
            <div className="detail-list">
              {atsResults.issues.map((issue, i) => (
                <div key={i} className={`detail-item ${issue.severity === 'critical' ? 'weakness' : issue.severity === 'warning' ? 'warning' : 'info'}`}>
                  <div className="detail-item-icon">
                    {issue.severity === 'critical' ? <XCircle size={16} color="var(--error)" /> :
                     issue.severity === 'warning' ? <AlertTriangle size={16} color="var(--warning)" /> :
                     <Minus size={16} color="var(--info)" />}
                  </div>
                  <div className="detail-item-content">
                    <div className="detail-item-title">{issue.description}</div>
                    {issue.recommendation && <div className="detail-item-description">→ {issue.recommendation}</div>}
                    {issue.impact && <div className="detail-item-meta">{issue.impact}</div>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </DetailPanel>

        {/* Resume Enhancement */}
        <DetailPanel title="Resume Improvements" icon={Sparkles} defaultOpen={false}>
          {enhancementResults?.bulletRewrites?.length > 0 && (
            <div style={{ marginBottom: 'var(--space-6)' }}>
              <div style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 'var(--space-3)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                <ArrowUpRight size={16} color="var(--accent-indigo)" />
                Suggested Bullet Rewrites
              </div>
              {enhancementResults.bulletRewrites.slice(0, 6).map((rewrite, i) => (
                <div key={i} className="rewrite-card">
                  <div className="rewrite-label before">Before</div>
                  <div className="rewrite-text">{rewrite.original}</div>
                  <div className="rewrite-label after" style={{ marginTop: 'var(--space-3)' }}>After</div>
                  <div className="rewrite-text improved">{rewrite.improved}</div>
                  {rewrite.explanation && (
                    <div className="rewrite-explanation">💡 {rewrite.explanation}</div>
                  )}
                </div>
              ))}
            </div>
          )}

          {enhancementResults?.keywordOptimization?.missingKeywords?.length > 0 && (
            <div style={{ marginBottom: 'var(--space-6)' }}>
              <div style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 'var(--space-3)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                <Lightbulb size={16} color="var(--accent-indigo)" />
                Missing Keywords
              </div>
              <div className="detail-list">
                {enhancementResults.keywordOptimization.missingKeywords.map((kw, i) => (
                  <div key={i} className={`detail-item ${kw.importance === 'critical' ? 'weakness' : kw.importance === 'important' ? 'warning' : 'info'}`}>
                    <div className="detail-item-content">
                      <div className="detail-item-title">{kw.keyword}</div>
                      <div className="detail-item-description">{kw.suggestion}</div>
                      {kw.exampleUsage && <div className="detail-item-meta">Example: "{kw.exampleUsage}"</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {enhancementResults?.gapClosure?.length > 0 && (
            <div>
              <div style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 'var(--space-3)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                <ClipboardList size={16} color="var(--accent-indigo)" />
                Gap Closure Plan
              </div>
              <div className="detail-list">
                {enhancementResults.gapClosure.map((gap, i) => (
                  <div key={i} className={`detail-item ${gap.priority === 'critical' ? 'weakness' : 'warning'}`}>
                    <div className="detail-item-content">
                      <div className="detail-item-title">{gap.gap}</div>
                      <div className="detail-item-description">Short term: {gap.shortTermAction}</div>
                      <div className="detail-item-description">Long term: {gap.longTermAction}</div>
                      <div className="detail-item-meta">{gap.priority}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </DetailPanel>

        {/* Interactive Resume Copilot */}
        {refinementResults && <ResumeCopilot />}

        {/* AI Interview Prep */}
        {interviewResults && <InterviewPrepPanel interviewResults={interviewResults} />}

        {/* Salary Negotiation Intelligence */}
        {salaryResults && <SalaryStrategyPanel salaryResults={salaryResults} />}

        {/* Cover Letter */}
        {coverLetterResults && (
          <DetailPanel title="AI Cover Letter" icon={ScrollText} defaultOpen={true}>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)', lineHeight: 'var(--leading-relaxed)' }}>
              This cover letter was tailored to the job description using your resume and analysis feedback. It embeds ATS-critical keywords and highlights your strongest matching qualifications.
            </p>

            {/* Keywords badge row */}
            {coverLetterResults.keywordsUsed?.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', marginBottom: 'var(--space-5)' }}>
                {coverLetterResults.keywordsUsed.slice(0, 8).map((kw, i) => (
                  <span key={i} className="badge badge-info">
                    <Hash size={10} />
                    {kw}
                  </span>
                ))}
              </div>
            )}

            {/* Download buttons */}
            <div style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-6)' }}>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => generateCoverLetterDOCX(coverLetterResults, resumeData?.personal?.name)}
                id="download-cover-letter-docx"
              >
                <Download size={14} /> Download DOCX
              </button>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => generateCoverLetterPDF(coverLetterResults, resumeData?.personal?.name)}
                id="download-cover-letter-pdf"
              >
                <FileText size={14} /> Download PDF
              </button>
            </div>

            {/* Cover Letter Preview */}
            <div style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-default)',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--space-8)',
              fontFamily: 'Georgia, serif',
              fontSize: '13px',
              lineHeight: '1.75',
              color: 'var(--text-primary)',
              maxWidth: '680px',
            }}>
              {/* Subject Line */}
              {coverLetterResults.subjectLine && (
                <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--accent-indigo)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-wide)', marginBottom: 'var(--space-1)', fontFamily: 'var(--font-sans)' }}>
                  Subject
                </div>
              )}
              {coverLetterResults.subjectLine && (
                <div style={{ fontSize: '13px', fontFamily: 'var(--font-sans)', color: 'var(--text-secondary)', marginBottom: 'var(--space-5)', fontStyle: 'italic' }}>
                  {coverLetterResults.subjectLine}
                </div>
              )}

              {/* Salutation */}
              {coverLetterResults.salutation && (
                <p style={{ marginBottom: 'var(--space-5)' }}>{coverLetterResults.salutation}</p>
              )}

              {/* Paragraphs */}
              {(coverLetterResults.paragraphs || []).map((para, i) => (
                <p key={i} style={{ marginBottom: 'var(--space-4)', textAlign: 'justify' }}>
                  {para.content}
                </p>
              ))}

              {/* Sign-off */}
              {coverLetterResults.signOff && (
                <div style={{ marginTop: 'var(--space-6)' }}>
                  <p style={{ marginBottom: 'var(--space-6)' }}>{coverLetterResults.signOff}</p>
                  <p style={{ fontWeight: 700, fontFamily: 'var(--font-sans)' }}>{coverLetterResults.candidateName || resumeData?.personal?.name}</p>
                </div>
              )}
            </div>

            {/* Tone Notes */}
            {coverLetterResults.toneNotes && (
              <div style={{ marginTop: 'var(--space-4)', padding: 'var(--space-3)', background: 'var(--bg-fill-tertiary)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'flex-start', gap: 'var(--space-2)' }}>
                <Lightbulb size={14} color="var(--accent-yellow)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: 'var(--leading-relaxed)' }}>
                  <strong>Tone Strategy:</strong> {coverLetterResults.toneNotes}
                </span>
              </div>
            )}
          </DetailPanel>
        )}
      </div>

      {/* Download Reports */}
      <div className="dashboard-reports glass-card-static animate-fade-in-up">
        <div className="dashboard-reports-info">
          <div className="dashboard-reports-icon">
            <Download size={22} />
          </div>
          <div>
            <div className="dashboard-reports-title">Download Analysis Reports</div>
            <div className="dashboard-reports-subtitle">
              Get comprehensive reports with scores, analysis, and recommendations
            </div>
          </div>
        </div>

        <div className="dashboard-reports-actions">
          <button className="btn btn-secondary" onClick={handleDownloadPDF} id="download-pdf">
            <FileText size={16} />
            Download PDF
          </button>
          <button className="btn btn-primary" onClick={handleDownloadDOCX} id="download-docx">
            <Download size={16} />
            Download DOCX
          </button>
        </div>
      </div>
    </div>
  </div>
  );
}
