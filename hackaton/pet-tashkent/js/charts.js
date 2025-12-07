document.addEventListener('DOMContentLoaded', () => {
    const ctx1 = document.getElementById('chartPopular');
    const ctx2 = document.getElementById('chartProfit');

    if (!ctx1 || !ctx2) return;

    // Chart.js global defaults for font color
    Chart.defaults.color = '#ffffff';
    Chart.defaults.borderColor = 'rgba(255,255,255,0.2)';

    // Chart 1: Popular Pets (Doughnut)
    new Chart(ctx1, {
        type: 'doughnut',
        data: {
            labels: ['Dogs', 'Cats', 'Birds', 'Rodents', 'Reptiles'],
            datasets: [{
                data: [45, 35, 10, 5, 5],
                backgroundColor: [
                    '#00ff66', // Neon Green
                    '#00cc55',
                    '#009944',
                    '#006633',
                    '#003311'
                ],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            },
            animation: {
                animateScale: true,
                animateRotate: true
            }
        }
    });

    // Chart 2: Profitability (Bar)
    new Chart(ctx2, {
        type: 'bar',
        data: {
            labels: ['Buying Pets', 'Renting Pets', 'Pet Sitting'],
            datasets: [{
                label: 'Profitability (%)',
                data: [50, 30, 20],
                backgroundColor: '#00ff66',
                borderColor: '#ffffff',
                borderWidth: 1,
                barThickness: 50
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeOutBounce'
            }
        }
    });
});
