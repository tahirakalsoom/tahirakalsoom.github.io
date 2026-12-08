// JavaScript for rendering the adhesion test results chart.
document.addEventListener('DOMContentLoaded', function () {
    var canvas = document.getElementById('adhesionChart');

    if (!canvas || typeof window.Chart === 'undefined') {
        return;
    }

    var styles = window.getComputedStyle(document.documentElement);
    var accent = styles.getPropertyValue('--accent-color').trim() || '#0055FF';
    var textColor = styles.getPropertyValue('--text-color').trim() || '#121212';
    var muted = styles.getPropertyValue('--text-muted').trim() || '#6E6E68';
    var border = styles.getPropertyValue('--border-color').trim() || 'rgba(18,18,18,0.16)';
    var monoFamily = "'JetBrains Mono', ui-monospace, monospace";

    new window.Chart(canvas.getContext('2d'), {
        type: 'bar',
        data: {
            labels: ['100% Polyester', 'Polyester / Spandex', 'Nylon / Lycra', 'Micro Polyamide / Elastane'],
            datasets: [
                {
                    label: 'Dry',
                    data: [131, 120, 102, 12.6],
                    backgroundColor: 'rgba(18,18,18,0.85)',
                    borderColor: textColor,
                    borderWidth: 0
                },
                {
                    label: 'Water',
                    data: [160, 148, 113, 16.9],
                    backgroundColor: accent,
                    borderColor: accent,
                    borderWidth: 0
                },
                {
                    label: 'Chlorine',
                    data: [143, 128, 107, 14.8],
                    backgroundColor: 'rgba(18,18,18,0.32)',
                    borderColor: textColor,
                    borderWidth: 0
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: { duration: 700 },
            plugins: {
                legend: {
                    position: 'top',
                    align: 'start',
                    labels: {
                        color: textColor,
                        boxWidth: 12,
                        boxHeight: 12,
                        padding: 18,
                        font: { family: monoFamily, size: 11 }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function (ctx) {
                            return ' ' + ctx.dataset.label + ': ' + ctx.parsed.y + ' N';
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    border: { color: border },
                    ticks: {
                        color: muted,
                        font: { family: monoFamily, size: 10 }
                    }
                },
                y: {
                    beginAtZero: true,
                    suggestedMax: 180,
                    grid: { color: border },
                    border: { color: border },
                    ticks: {
                        color: muted,
                        font: { family: monoFamily, size: 10 },
                        callback: function (value) {
                            return value + ' N';
                        }
                    }
                }
            }
        }
    });
});