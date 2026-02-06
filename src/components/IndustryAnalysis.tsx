import { useLanguage } from '../context/LanguageContext'

export default function IndustryAnalysis() {
    const { t, language } = useLanguage()

    const naicsData = {
        code: '236220',
        subCode: '236220',
        title: t('industry.naicsTitle') || 'Commercial and Institutional Building Construction',
        subTitle: t('industry.naicsSubtitle') || 'General Contractors - Commercial',
        sector: t('industry.sector') || 'Construction',
        marketSize: '$2.1B',
        marketGrowth: '4.8%',
        year: '2025'
    }

    const marketStats = [
        {
            label: language === 'es' ? 'Mercado de Construcción en PR' : 'PR Construction Market',
            value: '$2.1B',
            growth: '+4.8% CAGR',
            icon: '🏗️',
            explanation: language === 'es'
                ? 'El mercado de construcción comercial en Puerto Rico está valorado en $2.1 billones. El crecimiento de 4.8% CAGR refleja los fondos federales de reconstrucción post-huracán y la modernización de infraestructura.'
                : 'The commercial construction market in Puerto Rico is valued at $2.1 billion. The 4.8% CAGR growth reflects federal post-hurricane reconstruction funds and infrastructure modernization.',
            whatItMeans: language === 'es'
                ? '✅ Su negocio está posicionado en un mercado en expansión impulsado por fondos CDBG-DR y FEMA.'
                : '✅ Your business is positioned in an expanding market driven by CDBG-DR and FEMA funds.',
            action: language === 'es'
                ? '💡 Certifíquese como contratista elegible para proyectos federales. Mantenga su licencia y bonos actualizados.'
                : '💡 Get certified as an eligible contractor for federal projects. Keep your license and bonds current.'
        },
        {
            label: language === 'es' ? 'Inversión en Infraestructura' : 'Infrastructure Investment',
            value: '$12.5B',
            growth: '+8.2% YoY',
            icon: '🛣️',
            explanation: language === 'es'
                ? 'Puerto Rico ha recibido más de $12.5 billones en fondos federales para reconstrucción de infraestructura, incluyendo carreteras, puentes, sistemas de agua y la red eléctrica.'
                : 'Puerto Rico has received over $12.5 billion in federal funds for infrastructure reconstruction, including roads, bridges, water systems, and the power grid.',
            whatItMeans: language === 'es'
                ? '✅ Oportunidades significativas en contratos públicos de infraestructura para los próximos 5-10 años.'
                : '✅ Significant opportunities in public infrastructure contracts for the next 5-10 years.',
            action: language === 'es'
                ? '💡 Desarrolle relaciones con agencias gubernamentales (DTOP, AAA, AEE). Considere joint ventures para proyectos grandes.'
                : '💡 Develop relationships with government agencies (DTOP, AAA, PREPA). Consider joint ventures for large projects.'
        },
        {
            label: language === 'es' ? 'Participación Construcción en PIB' : 'Construction Share of GDP',
            value: '6.2%',
            growth: '+1.8% avg',
            icon: '🇵🇷',
            explanation: language === 'es'
                ? 'La construcción representa el 6.2% del PIB de Puerto Rico, con tendencia al alza debido a los programas de reconstrucción post-María y Fiona.'
                : 'Construction represents 6.2% of Puerto Rico\'s GDP, trending upward due to post-Maria and Fiona reconstruction programs.',
            whatItMeans: language === 'es'
                ? '✅ La industria de la construcción es un pilar económico clave con demanda sostenida.'
                : '✅ The construction industry is a key economic pillar with sustained demand.',
            action: language === 'es'
                ? '💡 Diversifique sus servicios para incluir construcción resiliente y eficiencia energética - áreas de alta demanda.'
                : '💡 Diversify your services to include resilient construction and energy efficiency - high demand areas.'
        }
    ]

    const challenges = [
        {
            icon: '👷',
            title: language === 'es' ? 'Escasez de Mano de Obra' : 'Labor Shortage',
            description: language === 'es'
                ? 'Alta demanda de mano de obra calificada vs oferta limitada en PR impacta significativamente cronogramas y costos de proyectos.'
                : 'High demand for skilled labor vs limited supply in PR significantly impacts project schedules and costs.'
        },
        {
            icon: '📦',
            title: language === 'es' ? 'Volatilidad de Costos de Materiales' : 'Material Cost Volatility',
            description: language === 'es'
                ? 'Fluctuaciones en precios globales de acero, cemento y madera requieren gestión estricta de contingencias y contratos escalables.'
                : 'Fluctuations in global prices of steel, cement, and lumber require strict contingency management and escalable contracts.'
        },
        {
            icon: '📋',
            title: language === 'es' ? 'Retrasos en Permisos' : 'Permitting Delays',
            description: language === 'es'
                ? 'Procesos burocráticos en OGPe pueden retrasar inicios de proyecto 3-6 meses. Documentación proactiva es esencial.'
                : 'Bureaucratic processes at OGPe can delay project starts 3-6 months. Proactive documentation is essential.'
        },
        {
            icon: '🌀',
            title: language === 'es' ? 'Riesgo de Huracanes' : 'Hurricane Risk',
            description: language === 'es'
                ? 'Cronogramas de proyecto deben considerar la temporada de huracanes (Jun-Nov) y requisitos de seguros aumentados.'
                : 'Project schedules must account for hurricane season (Jun-Nov) and increased insurance requirements.'
        }
    ]

    const opportunities = [
        {
            icon: '💰',
            title: language === 'es' ? 'Fondos Federales (CDBG-DR)' : 'Federal Funds (CDBG-DR)',
            description: language === 'es'
                ? 'Miles de millones en fondos de recuperación disponibles para vivienda, infraestructura y proyectos comunitarios hasta 2030.'
                : 'Billions in recovery funds available for housing, infrastructure, and community projects through 2030.'
        },
        {
            icon: '🏠',
            title: language === 'es' ? 'Vivienda Asequible' : 'Affordable Housing',
            description: language === 'es'
                ? 'Demanda crítica de vivienda nueva y rehabilitación de unidades existentes bajo programas HUD y R3.'
                : 'Critical demand for new housing and rehabilitation of existing units under HUD and R3 programs.'
        },
        {
            icon: '⚡',
            title: language === 'es' ? 'Energía Renovable' : 'Renewable Energy',
            description: language === 'es'
                ? 'Instalación de sistemas solares y almacenamiento de energía en edificios comerciales y residenciales.'
                : 'Installation of solar systems and energy storage in commercial and residential buildings.'
        },
        {
            icon: '🏗️',
            title: language === 'es' ? 'Construcción Resiliente' : 'Resilient Construction',
            description: language === 'es'
                ? 'Demanda creciente de estructuras a prueba de huracanes y edificios con certificación FORTIFIED.'
                : 'Growing demand for hurricane-proof structures and FORTIFIED certified buildings.'
        }
    ]

    const recommendations = [
        {
            priority: 'high',
            title: language === 'es' ? 'Certificaciones Federales' : 'Federal Certifications',
            description: language === 'es'
                ? 'Obtenga certificación SBA 8(a), HUBZone, o WOSB para calificar para contratos federales set-aside.'
                : 'Obtain SBA 8(a), HUBZone, or WOSB certification to qualify for federal set-aside contracts.',
            timeline: '3-6 months'
        },
        {
            priority: 'high',
            title: language === 'es' ? 'Gestión de Flujo de Caja' : 'Cash Flow Management',
            description: language === 'es'
                ? 'Implemente facturación progresiva estricta (AIA G702/G703) y negocie términos de pago más favorables con proveedores.'
                : 'Implement strict progress billing (AIA G702/G703) and negotiate more favorable payment terms with suppliers.',
            timeline: '1-3 months'
        },
        {
            priority: 'medium',
            title: language === 'es' ? 'Programa de Seguridad OSHA' : 'OSHA Safety Program',
            description: language === 'es'
                ? 'Fortalezca cumplimiento OSHA 1926 para reducir primas de seguro y calificar para contratos más grandes.'
                : 'Strengthen OSHA 1926 compliance to reduce insurance premiums and qualify for larger contracts.',
            timeline: '3-6 months'
        },
        {
            priority: 'medium',
            title: language === 'es' ? 'Tecnología de Construcción' : 'Construction Technology',
            description: language === 'es'
                ? 'Adopte software de gestión de proyectos (Procore, Buildertrend, PlanGrid) para seguimiento en tiempo real.'
                : 'Adopt project management software (Procore, Buildertrend, PlanGrid) for real-time tracking.',
            timeline: '6-12 months'
        }
    ]

    const legislationUpdates = [
        {
            jurisdiction: 'Federal',
            law: 'OSHA 29 CFR 1926',
            status: language === 'es' ? 'Activo' : 'Active',
            statusColor: 'green',
            impact: language === 'es'
                ? 'Estándares de seguridad en construcción. Documentación electrónica de incidentes requerida para 2025.'
                : 'Construction safety standards. Electronic incident documentation required for 2025.'
        },
        {
            jurisdiction: 'Federal',
            law: 'Davis-Bacon Act',
            status: language === 'es' ? 'Activo' : 'Active',
            statusColor: 'green',
            impact: language === 'es'
                ? 'Salarios prevalecientes requeridos en todos los contratos federales de construcción sobre $2,000.'
                : 'Prevailing wages required on all federal construction contracts over $2,000.'
        },
        {
            jurisdiction: 'Puerto Rico',
            law: 'Act 60-2019',
            status: language === 'es' ? 'Activo' : 'Active',
            statusColor: 'green',
            impact: language === 'es'
                ? 'Incentivos para actividades de construcción cualificadas, especialmente exportación de servicios.'
                : 'Incentives for qualified construction activities, especially export of services.'
        }
    ]

    // Glossary terms for client education
    const glossaryTerms = [
        {
            term: 'NAICS',
            definition: language === 'es'
                ? 'Sistema de Clasificación Industrial de Norteamérica - código estándar que identifica su tipo de negocio (236220 = Construcción Comercial).'
                : 'North American Industry Classification System - standard code identifying your business type (236220 = Commercial Construction).'
        },
        {
            term: 'CDBG-DR',
            definition: language === 'es'
                ? 'Community Development Block Grant - Disaster Recovery. Fondos federales para reconstrucción post-desastre.'
                : 'Community Development Block Grant - Disaster Recovery. Federal funds for post-disaster reconstruction.'
        },
        {
            term: 'Retainage',
            definition: language === 'es'
                ? 'Porcentaje del pago (típicamente 5-10%) retenido hasta completar el proyecto satisfactoriamente.'
                : 'Percentage of payment (typically 5-10%) withheld until satisfactory project completion.'
        },
        {
            term: 'WIP (Work in Progress)',
            definition: language === 'es'
                ? 'Trabajo ejecutado pero no facturado aún. Crítico para contabilidad de contratos de construcción.'
                : 'Work performed but not yet billed. Critical for construction contract accounting.'
        },
        {
            term: 'AIA G702/G703',
            definition: language === 'es'
                ? 'Formularios estándar de la industria para solicitudes de pago y hojas de continuación en proyectos de construcción.'
                : 'Industry standard forms for payment applications and continuation sheets on construction projects.'
        },
        {
            term: 'Bonding',
            definition: language === 'es'
                ? 'Fianzas de cumplimiento y pago requeridas para contratos de construcción. Capacidad de bonding es crítica.'
                : 'Performance and payment bonds required for construction contracts. Bonding capacity is critical.'
        }
    ]

    // Checklist items for client preparation
    const checklistItems = language === 'es' ? [
        'Verificar licencia de contratista vigente y renovaciones',
        'Revisar capacidad de bonding con su aseguradora',
        'Auditar cumplimiento OSHA y documentación de seguridad',
        'Evaluar elegibilidad para certificaciones federales (8(a), HUBZone)',
        'Desarrollar plan de contingencia para temporada de huracanes',
        'Programar revisión de estrategia fiscal con su CPA'
    ] : [
        'Verify current contractor license and renewals',
        'Review bonding capacity with your insurer',
        'Audit OSHA compliance and safety documentation',
        'Evaluate eligibility for federal certifications (8(a), HUBZone)',
        'Develop contingency plan for hurricane season',
        'Schedule tax strategy review with your CPA'
    ]

    return (
        <div className="industry-analysis">
            {/* Educational Introduction Banner */}
            <div className="industry-intro-banner">
                <h3 className="industry-intro-title">
                    📚 {language === 'es' ? '¿Por Qué Este Análisis es Importante Para Usted?' : 'Why This Analysis Matters For You'}
                </h3>
                <p className="industry-intro-text">
                    {language === 'es'
                        ? 'Este análisis de industria le ayuda a entender su posición competitiva en el mercado de construcción de Puerto Rico, identificar oportunidades de crecimiento con fondos federales, y prepararse para requisitos regulatorios que afectan su negocio.'
                        : 'This industry analysis helps you understand your competitive position in Puerto Rico\'s construction market, identify growth opportunities with federal funds, and prepare for regulatory requirements affecting your business.'
                    }
                </p>

                {/* Client Checklist */}
                <ul className="industry-checklist">
                    {checklistItems.map((item, idx) => (
                        <li key={idx} className="industry-checklist-item">
                            <span className="industry-checklist-icon">✓</span>
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Glossary Section */}
            <div className="industry-glossary">
                <h4 className="industry-glossary-title">
                    📖 {language === 'es' ? 'Términos Clave de Construcción' : 'Key Construction Terms'}
                </h4>
                <div className="industry-glossary-grid">
                    {glossaryTerms.map((item, idx) => (
                        <div key={idx} className="industry-glossary-item">
                            <div className="industry-glossary-term">{item.term}</div>
                            <div className="industry-glossary-def">{item.definition}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* NAICS Classification Header */}
            <div className="card" style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                        <h2 style={{ margin: 0, marginBottom: '0.5rem' }}>
                            🏗️ {t('industry.title') || 'Industry Analysis'}
                        </h2>
                        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                            {t('industry.subtitle') || 'NAICS Classification & Market Overview'}
                        </p>
                    </div>
                    <div style={{
                        backgroundColor: 'var(--bg-secondary)',
                        padding: '1rem 1.5rem',
                        borderRadius: '12px',
                        border: '1px solid var(--border-color)',
                        textAlign: 'center'
                    }}>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>
                            NAICS Code
                        </div>
                        <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--accent-primary)' }}>
                            {naicsData.code}
                        </div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                            ({naicsData.subCode})
                        </div>
                    </div>
                </div>

                <div style={{ marginTop: '1.5rem', padding: '1rem', backgroundColor: 'rgba(0,150,255,0.1)', borderRadius: '8px', borderLeft: '4px solid var(--accent-primary)' }}>
                    <div style={{ fontWeight: 600, marginBottom: '0.5rem' }}>{naicsData.title}</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                        {t('industry.description') || 'General contractors primarily responsible for the construction of commercial and institutional buildings, including new work, additions, alterations, and renovations.'}
                    </div>
                </div>
            </div>

            {/* Market Statistics - Enhanced with Explanations */}
            <div className="card" style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ margin: 0, marginBottom: '1rem' }}>
                    📊 {language === 'es' ? 'Métricas del Mercado de Construcción' : 'Construction Market Metrics'}
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                    {language === 'es'
                        ? 'Estas son las métricas clave que muestran la salud y oportunidades en la industria de la construcción en Puerto Rico.'
                        : 'These are the key metrics showing the health and opportunities in Puerto Rico\'s construction industry.'}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {marketStats.map((stat, idx) => (
                        <div key={idx} style={{
                            backgroundColor: 'var(--bg-secondary)',
                            borderRadius: '12px',
                            border: '1px solid var(--border-color)',
                            overflow: 'hidden'
                        }}>
                            {/* Metric Header */}
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '1rem 1.5rem',
                                borderBottom: '1px solid var(--border-color)',
                                backgroundColor: 'rgba(0,150,255,0.05)'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <span style={{ fontSize: '2rem' }}>{stat.icon}</span>
                                    <div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '2px' }}>
                                            {stat.label}
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem' }}>
                                            <span style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--accent-primary)' }}>
                                                {stat.value}
                                            </span>
                                            <span style={{ fontSize: '0.9rem', color: '#22c55e', fontWeight: 600 }}>
                                                {stat.growth}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Explanation Section */}
                            <div style={{ padding: '1.25rem 1.5rem' }}>
                                {/* What is this? */}
                                <div style={{ marginBottom: '1rem' }}>
                                    <div style={{
                                        fontSize: '0.7rem',
                                        fontWeight: 600,
                                        color: 'var(--text-secondary)',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.5px',
                                        marginBottom: '0.5rem'
                                    }}>
                                        🔍 {language === 'es' ? '¿Qué significa esto?' : 'What does this mean?'}
                                    </div>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-primary)', margin: 0, lineHeight: 1.6 }}>
                                        {stat.explanation}
                                    </p>
                                </div>

                                {/* What it means for you */}
                                <div style={{
                                    padding: '0.75rem 1rem',
                                    backgroundColor: 'rgba(34, 197, 94, 0.1)',
                                    borderRadius: '8px',
                                    borderLeft: '4px solid #22c55e',
                                    marginBottom: '1rem'
                                }}>
                                    <div style={{
                                        fontSize: '0.7rem',
                                        fontWeight: 600,
                                        color: '#22c55e',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.5px',
                                        marginBottom: '0.25rem'
                                    }}>
                                        {language === 'es' ? 'Para Su Negocio' : 'For Your Business'}
                                    </div>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-primary)', margin: 0 }}>
                                        {stat.whatItMeans}
                                    </p>
                                </div>

                                {/* Recommended Action */}
                                <div style={{
                                    padding: '0.75rem 1rem',
                                    backgroundColor: 'rgba(0, 150, 255, 0.1)',
                                    borderRadius: '8px',
                                    borderLeft: '4px solid var(--accent-primary)'
                                }}>
                                    <div style={{
                                        fontSize: '0.7rem',
                                        fontWeight: 600,
                                        color: 'var(--accent-primary)',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.5px',
                                        marginBottom: '0.25rem'
                                    }}>
                                        {language === 'es' ? 'Acción Recomendada' : 'Recommended Action'}
                                    </div>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-primary)', margin: 0 }}>
                                        {stat.action}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Challenges & Opportunities Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
                {/* Challenges */}
                <div className="card">
                    <h3 style={{ margin: 0, marginBottom: '1rem', color: '#f59e0b' }}>
                        ⚠️ {t('industry.challengesTitle') || 'Current Challenges'}
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {challenges.map((item, idx) => (
                            <div key={idx} style={{ display: 'flex', gap: '0.75rem', padding: '0.75rem', backgroundColor: 'rgba(255,180,0,0.1)', borderRadius: '8px' }}>
                                <span style={{ fontSize: '1.5rem' }}>{item.icon}</span>
                                <div>
                                    <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{item.title}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{item.description}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Opportunities */}
                <div className="card">
                    <h3 style={{ margin: 0, marginBottom: '1rem', color: '#22c55e' }}>
                        ✅ {t('industry.opportunitiesTitle') || 'Growth Opportunities'}
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {opportunities.map((item, idx) => (
                            <div key={idx} style={{ display: 'flex', gap: '0.75rem', padding: '0.75rem', backgroundColor: 'rgba(0,200,100,0.1)', borderRadius: '8px' }}>
                                <span style={{ fontSize: '1.5rem' }}>{item.icon}</span>
                                <div>
                                    <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{item.title}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{item.description}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Legislation Updates */}
            <div className="card" style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ margin: 0, marginBottom: '1rem' }}>
                    📜 {t('industry.legislationTitle') || 'Regulatory & Legislative Updates'}
                </h3>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid var(--border-color)' }}>
                                <th style={{ textAlign: 'left', padding: '0.75rem' }}>{t('industry.jurisdiction') || 'Jurisdiction'}</th>
                                <th style={{ textAlign: 'left', padding: '0.75rem' }}>{t('industry.lawRegulation') || 'Law/Regulation'}</th>
                                <th style={{ textAlign: 'center', padding: '0.75rem' }}>{t('industry.status') || 'Status'}</th>
                                <th style={{ textAlign: 'left', padding: '0.75rem' }}>{t('industry.impactRelevance') || 'Impact & Relevance'}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {legislationUpdates.map((item, idx) => (
                                <tr key={idx} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    <td style={{ padding: '0.75rem', fontWeight: 600 }}>{item.jurisdiction}</td>
                                    <td style={{ padding: '0.75rem' }}>{item.law}</td>
                                    <td style={{ padding: '0.75rem', textAlign: 'center' }}>
                                        <span className={`status-badge status-${item.statusColor}`}>{item.status}</span>
                                    </td>
                                    <td style={{ padding: '0.75rem', fontSize: '0.8rem' }}>{item.impact}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Strategic Recommendations */}
            <div className="card">
                <h3 style={{ margin: 0, marginBottom: '1rem' }}>
                    💡 {t('industry.recommendationsTitle') || 'Strategic Recommendations'}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {recommendations.map((rec, idx) => (
                        <div key={idx} style={{
                            display: 'flex',
                            gap: '1rem',
                            padding: '1rem',
                            backgroundColor: rec.priority === 'high' ? 'rgba(0,150,255,0.1)' : 'var(--bg-secondary)',
                            borderRadius: '8px',
                            borderLeft: rec.priority === 'high' ? '4px solid var(--accent-primary)' : '4px solid var(--border-color)'
                        }}>
                            <div style={{
                                minWidth: '32px',
                                height: '32px',
                                borderRadius: '50%',
                                backgroundColor: rec.priority === 'high' ? 'var(--accent-primary)' : 'var(--bg-card)',
                                color: rec.priority === 'high' ? 'white' : 'var(--text-secondary)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: 700
                            }}>
                                {idx + 1}
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                                    <span style={{ fontWeight: 600 }}>{rec.title}</span>
                                    <span style={{ fontSize: '0.7rem', backgroundColor: 'var(--bg-card)', padding: '2px 8px', borderRadius: '4px', border: '1px solid var(--border-color)' }}>
                                        {rec.timeline}
                                    </span>
                                </div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{rec.description}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Action Callout */}
            <div className="industry-action-callout">
                <h4 className="industry-action-title">
                    📞 {language === 'es' ? 'Próximos Pasos' : 'Next Steps'}
                </h4>
                <p className="industry-action-text">
                    {language === 'es'
                        ? 'Para discutir cómo estas tendencias de la industria de construcción afectan específicamente su negocio y desarrollar un plan de acción personalizado, comuníquese con su asesor de Reyes Contractor Group. Estamos aquí para ayudarle a capitalizar las oportunidades disponibles.'
                        : 'To discuss how these construction industry trends specifically affect your business and develop a customized action plan, contact your Reyes Contractor Group advisor. We\'re here to help you capitalize on available opportunities.'}
                </p>
            </div>
        </div>
    )
}
