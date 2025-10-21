import React from 'react';
import { Users, DollarSign, Star, Download, TrendingUp } from 'lucide-react';
import './ReportsPage.css';

const ReportsPage = () => {
  const reportCards = [
    {
      icon: Users,
      title: 'Reporte de Asistencia',
      value: '87%',
      description: 'Promedio de asistencia eventos',
      color: '#667eea',
    },
    {
      icon: DollarSign,
      title: 'Reporte Financiero',
      value: '$15,450',
      description: 'Presupuesto total eventos',
      color: '#4caf50',
    },
    {
      icon: Star,
      title: 'Evaluaciones',
      value: '4.6/5',
      description: 'Satisfacción promedio',
      color: '#ff9800',
    },
  ];

  const attendanceData = [
    { event: 'Festival de Ciencias', attended: 125, total: 150, percentage: 83 },
    { event: 'Torneo de Fútbol', attended: 78, total: 80, percentage: 97 },
    { event: 'Obra de Teatro', attended: 165, total: 200, percentage: 82 },
  ];

  const evaluationScores = [
    { category: 'Organización', score: 4.8 },
    { category: 'Contenido', score: 4.6 },
    { category: 'Logística', score: 4.3 },
    { category: 'Satisfacción General', score: 4.7 },
  ];

  return (
    <div className="reports-page">
      <h1 className="page-title">Reportes Automáticos</h1>

      <div className="reports-cards">
        {reportCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div key={index} className="report-card" style={{ borderLeftColor: card.color }}>
              <div className="report-icon" style={{ background: card.color }}>
                <Icon size={24} color="white" />
              </div>
              <div className="report-info">
                <h4>{card.title}</h4>
                <div className="report-value">{card.value}</div>
                <p>{card.description}</p>
                <button className="btn-view-report">Ver Detalles</button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="reports-grid">
        <div className="attendance-section">
          <div className="section-header">
            <h3>
              <TrendingUp size={20} />
              Asistencia por Evento
            </h3>
          </div>
          <div className="chart-placeholder">
            Gráfico de Barras - Asistencia por Evento
          </div>
          <div className="attendance-list">
            {attendanceData.map((item, index) => (
              <div key={index} className="attendance-item">
                <span className="event-name">{item.event}</span>
                <span className="attendance-stats">
                  {item.attended}/{item.total} ({item.percentage}%)
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="financial-section">
          <div className="section-header">
            <h3>
              <DollarSign size={20} />
              Resumen Financiero
            </h3>
          </div>
          <div className="financial-summary">
            <div className="financial-amount">
              <div className="amount-value">$12,340</div>
              <div className="amount-label">Presupuesto Ejecutado</div>
            </div>
            <div className="financial-details">
              <div className="financial-row">
                <span>Ingresos:</span>
                <span className="positive">$15,450</span>
              </div>
              <div className="financial-row">
                <span>Gastos:</span>
                <span className="negative">$12,340</span>
              </div>
              <hr />
              <div className="financial-row total">
                <span>Balance:</span>
                <span className="positive">+$3,110</span>
              </div>
            </div>
            <button className="btn-export">
              <Download size={16} />
              Exportar PDF
            </button>
          </div>
        </div>
      </div>

      <div className="evaluation-section">
        <div className="section-header">
          <h3>
            <Star size={20} />
            Evaluación Post-Evento
          </h3>
        </div>
        <p className="evaluation-subtitle">
          Resultados de la encuesta de satisfacción - Festival de Ciencias 2025
        </p>
        <div className="evaluation-scores">
          {evaluationScores.map((item, index) => (
            <div key={index} className="score-item">
              <div className="score-value">{item.score}</div>
              <div className="score-label">{item.category}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;