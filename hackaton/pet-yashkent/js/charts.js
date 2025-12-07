document.addEventListener('DOMContentLoaded', () => {
    const ctx1 = document.getElementById('purchaseChart').getContext('2d');
    const ctx2 = document.getElementById('profitChart').getContext('2d');

    const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim();
    const textColor = getComputedStyle(document.body).color;

    // Chart 1: Most Purchased Pets (Doughnut)
    new Chart(ctx1, {
        type: 'doughnut',
        data: {
            labels: ['Dogs', 'Cats', 'Birds', 'Rodents', 'Reptiles'],
            datasets: [{
                data: [45, 35, 10, 5, 5],
                backgroundColor: [
                    '#00ff55',
                    '#00cc44',
                    '#009933',
                    '#006622',
                    '#003311'
                ],
                borderColor: '#000',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: { color: '#888' } // tough to match dynamic text color exactly without reload, using gray
                }
            }
        }
    });

    // Chart 2: Profitability (Bar)
    new Chart(ctx2, {
        type: 'bar',
        data: {
            labels: ['Buying Pets', 'Renting Pets', 'Pet Sitting'],
            datasets: [{
                label: 'Profitability %',
                data: [50, 30, 20],
                backgroundColor: '#00ff55',
                borderColor: '#00ff55',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { color: '#888' }
                },
                x: {
                    ticks: { color: '#888' }
                }
            },
            plugins: {
                legend: {
                    labels: { color: '#888' }
                }
            }
        }
    });
});
