document.getElementById('predictionForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const formData = {
        gender: document.getElementById('gender').value,
        ageGroup: document.getElementById('ageGroup').value,
        imt: document.getElementById('imt').value,
        smokingHistory: document.getElementById('smokingHistory').value,
        comorbidDisease: document.getElementById('comorbidDisease').value,
        tbHistory: document.getElementById('tbHistory').value,
        oatRegimen: document.getElementById('oatRegimen').value,
        tbType: document.getElementById('tbType').value,
        treatmentDuration: document.getElementById('treatmentDuration').value,
        initialBTA: document.getElementById('initialBTA').value,
        initialCulture: document.getElementById('initialCulture').value,
        bcgStatus: document.getElementById('bcgStatus').value
    };

    if (Object.values(formData).some(value => !value)) {
        alert('Harap lengkapi semua data sebelum melakukan prediksi.');
        return;
    }

    const prediction = predictOutcome(formData);
    displayResult(prediction);
});


// ==============================
// SEMUA FUNCTION ANDA TETAP SAMA
// ==============================

function predictOutcome(formData) {

   const coefficients = {
                meninggal: {
                    intercept: 195.962,
                    gender: {
                        1: 8.401,
                        2: 0
                    },
                    ageGroup: {
                        1: -43.300,
                        2: -34.243,
                        3: -77.791,
                        4: 0
                    },
                    imt: {
                        1: -42.165,
                        2: 4.349,
                        4: 0
                    },
                    smokingHistory: {
                        1: 9.339,
                        2: 0
                    },
                    comorbidDisease: {
                        1: -68.155,
                        2: 0
                    },
                    tbHistory: {
                        1: 35.500,
                        2: -9.008,
                        3: -2.053,
                        4: 0
                    },
                    oatRegimen: {
                        1: 83.880,
                        2: 102.653,
                        3: 34.613,
                        4: 0
                    },
                    tbType: {
                        1: -75.843,
                        2: 33.035,
                        3: 0
                    },
                    treatmentDuration: {
                        1: -163.262,
                        2: -81.748,
                        3: -144.776,
                        4: 0
                    },
                    initialBTA: {
                        1: -86.972,
                        2: -88.775,
                        3: 0
                    },
                    initialCulture: {
                        1: -46.418,
                        2: 6.666,
                        3: 0
                    },
                    bcgStatus: {
                        1: -0.850,
                        2: 0
                    }
                },
                putus: {
                    intercept: 273.048,
                    gender: {
                        1: -26.903,
                        2: 0
                    },
                    ageGroup: {
                        1: 27.532,
                        2: 71.812,
                        3: 31.209,
                        4: 0
                    },
                    imt: {
                        1: 73.764,
                        2: -60.314,
                        4: 0
                    },
                    smokingHistory: {
                        1: -37.604,
                        2: 0
                    },
                    comorbidDisease: {
                        1: -75.732,
                        2: 0
                    },
                    tbHistory: {
                        1: -83.759,
                        2: -157.652,
                        3: -13.772,
                        4: 0
                    },
                    oatRegimen: {
                        1: -162.647,
                        2: -9.494,
                        3: -15.054,
                        4: 0
                    },
                    tbType: {
                        1: -79.441,
                        2: -82.097,
                        3: 0
                    },
                    treatmentDuration: {
                        1: -219.461,
                        2: -207.522,
                        3: -128.920,
                        4: 0
                    },
                    initialBTA: {
                        1: 37.656,
                        2: 43.072,
                        3: 0
                    },
                    initialCulture: {
                        1: -106.455,
                        2: -51.944,
                        3: 0
                    },
                    bcgStatus: {
                        1: 75.572,
                        2: 0
                    }
                },
                gagal: {
                    intercept: 179.172,
                    gender: {
                        1: -13.830,
                        2: 0
                    },
                    ageGroup: {
                        1: -14.075,
                        2: 21.112,
                        3: -48.508,
                        4: 0
                    },
                    imt: {
                        1: -22.489,
                        2: -6.688,
                        4: 0
                    },
                    smokingHistory: {
                        1: 5.989,
                        2: 0
                    },
                    comorbidDisease: {
                        1: -55.970,
                        2: 0
                    },
                    tbHistory: {
                        1: -3.917,
                        2: -55.515,
                        3: 4.128,
                        4: 0
                    },
                    oatRegimen: {
                        1: -87.352,
                        2: 25.209,
                        3: 5.457,
                        4: 0
                    },
                    tbType: {
                        1: -21.522,
                        2: 54.365,
                        3: 0
                    },
                    treatmentDuration: {
                        1: -179.312,
                        2: -103.643,
                        3: -110.660,
                        4: 0
                    },
                    initialBTA: {
                        1: -7.047,
                        2: -6.719,
                        3: 0
                    },
                    initialCulture: {
                        1: -74.470,
                        2: 13.061,
                        3: 0
                    },
                    bcgStatus: {
                        1: -26.004,
                        2: 0
                    }
                },
                sembuh: {
                    intercept: 0,
                    gender: {1: 0, 2: 0},
                    ageGroup: {1: 0, 2: 0, 3: 0, 4: 0},
                    imt: {1: 0, 2: 0, 4: 0},
                    smokingHistory: {1: 0, 2: 0},
                    comorbidDisease: {1: 0, 2: 0},
                    tbHistory: {1: 0, 2: 0, 3: 0, 4: 0},
                    oatRegimen: {1: 0, 2: 0, 3: 0, 4: 0},
                    tbType: {1: 0, 2: 0, 3: 0},
                    treatmentDuration: {1: 0, 2: 0, 3: 0, 4: 0},
                    initialBTA: {1: 0, 2: 0, 3: 0},
                    initialCulture: {1: 0, 2: 0, 3: 0},
                    bcgStatus: {1: 0, 2: 0}
                }
            };

    const scores = {};
    for (const outcome in coefficients) {
        scores[outcome] = coefficients[outcome].intercept;

        for (const variable in formData) {
            if (variable in coefficients[outcome]) {
                scores[outcome] += coefficients[outcome][variable][formData[variable]];
            }
        }
    }

    return softmax(scores);
}

function softmax(scores) {
    const expScores = {};
    let sumExpScores = 0;

    for (const outcome in scores) {
        const adjustedScore = Math.max(Math.min(scores[outcome], 700), -700);
        expScores[outcome] = Math.exp(adjustedScore);
        sumExpScores += expScores[outcome];
    }

    const probabilities = {};
    for (const outcome in expScores) {
        probabilities[outcome] = expScores[outcome] / sumExpScores;
    }

    return probabilities;
}

   function displayResult(prediction) {
            const resultDiv = document.getElementById('result');
            resultDiv.style.display = 'block';
            
            // Menemukan hasil dengan probabilitas tertinggi
            let maxProb = 0;
            let predictedOutcome = '';
            
            for (const outcome in prediction) {
                if (prediction[outcome] > maxProb) {
                    maxProb = prediction[outcome];
                    predictedOutcome = outcome;
                }
            }
            
            // Menentukan kelas CSS berdasarkan hasil prediksi
            let resultClass = '';
            let resultText = '';
            let resultDescription = '';
            
            switch(predictedOutcome) {
                case 'sembuh':
                    resultClass = 'success';
                    resultText = 'Sembuh';
                    resultDescription = 'Pasien diprediksi akan mencapai kesembuhan dengan pengobatan yang diberikan.';
                    break;
                case 'meninggal':
                    resultClass = 'danger';
                    resultText = 'Meninggal';
                    resultDescription = 'Pasien memiliki risiko tinggi mengalami kematian selama pengobatan. Perlu monitoring intensif.';
                    break;
                case 'putus':
                    resultClass = 'warning';
                    resultText = 'Putus Pengobatan';
                    resultDescription = 'Pasien berisiko tinggi untuk tidak menyelesaikan regimen pengobatan. Perlu pendekatan khusus untuk adherence.';
                    break;
                case 'gagal':
                    resultClass = 'warning';
                    resultText = 'Gagal Pengobatan';
                    resultDescription = 'Pasien berisiko mengalami kegagalan pengobatan. Evaluasi regimen dan faktor pendukung diperlukan.';
                    break;
            }
            
            resultDiv.className = `result ${resultClass}`;
            
            // Membuat konten hasil
            let resultHTML = `<h2>Hasil Prediksi: ${resultText}</h2>`;
            resultHTML += `<p><strong>${resultDescription}</strong></p>`;
            resultHTML += '<p>Probabilitas untuk setiap hasil:</p>';
            
            // Menambahkan bar probabilitas untuk setiap hasil
            for (const outcome in prediction) {
                let outcomeText = '';
                let outcomeColor = '';
                
                switch(outcome) {
                    case 'sembuh': 
                        outcomeText = 'Sembuh'; 
                        outcomeColor = '#28a745';
                        break;
                    case 'meninggal': 
                        outcomeText = 'Meninggal'; 
                        outcomeColor = '#dc3545';
                        break;
                    case 'putus': 
                        outcomeText = 'Putus Pengobatan'; 
                        outcomeColor = '#ffc107';
                        break;
                    case 'gagal': 
                        outcomeText = 'Gagal Pengobatan'; 
                        outcomeColor = '#fd7e14';
                        break;
                }
                
                const percentage = (prediction[outcome] * 100).toFixed(1);
                
                resultHTML += `
                    <div class="probability-label">
                        <span>${outcomeText}</span>
                        <span>${percentage}%</span>
                    </div>
                    <div class="probability-bar">
                        <div class="probability-fill" style="width: ${percentage}%; background-color: ${outcomeColor}">
                            ${percentage >= 10 ? percentage + '%' : ''}
                        </div>
                    </div>
                `;
            }
            
            resultHTML += `<p><small><em>Berdasarkan model regresi logistik multinomial dengan akurasi 96.7%</em></small></p>`;
            
            resultDiv.innerHTML = resultHTML;
            
            // Scroll ke hasil
            resultDiv.scrollIntoView({ behavior: 'smooth' });
        }