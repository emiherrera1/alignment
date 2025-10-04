// Creator Capital Alignment Slots Game - Terminal Edition with Slot Machine Lever
let gameStats = {
    totalSpins: 0,
    perfectAlignments: 0,
    totalMultiplier: 0
};

// Define the symbols for each reel
const founderSymbols = [
    { symbol: '[BLD]', text: 'Build Legacy', type: 'long-term' },
    { symbol: '[REI]', text: 'Reinvest Everything', type: 'growth' },
    { symbol: '[DOM]', text: 'Market Domination', type: 'aggressive' },
    { symbol: '[SUST]', text: 'Sustainable Growth', type: 'balanced' },
    { symbol: '[PIV]', text: 'Pivot Ready', type: 'flexible' }
];

const investorSymbols = [
    { symbol: '[10X]', text: '10x Returns', type: 'high-risk' },
    { symbol: '[EXIT]', text: 'Quick Exit', type: 'short-term' },
    { symbol: '[DIAM]', text: 'Diamond Hands', type: 'patient' },
    { symbol: '[PROV]', text: 'Proven Model', type: 'low-risk' },
    { symbol: '[TIME]', text: 'Market Timing', type: 'opportunistic' }
];

const managerSymbols = [
    { symbol: '[RKT]', text: 'Rocket Growth', type: 'aggressive' },
    { symbol: '[EXEC]', text: 'Steady Execution', type: 'reliable' },
    { symbol: '[DEAL]', text: 'Big Deals', type: 'high-profile' },
    { symbol: '[DATA]', text: 'Data Driven', type: 'metrics' },
    { symbol: '[NET]', text: 'Relationship Builder', type: 'network' }
];

// Alignment scoring matrix
const alignmentMatrix = {
    'long-term': { 'patient': 10, 'low-risk': 8, 'reliable': 7, 'short-term': 2, 'high-risk': 3 },
    'growth': { 'high-risk': 9, 'aggressive': 8, 'opportunistic': 7, 'patient': 4, 'low-risk': 3 },
    'aggressive': { 'high-risk': 10, 'aggressive': 9, 'opportunistic': 8, 'patient': 2, 'low-risk': 1 },
    'balanced': { 'reliable': 9, 'low-risk': 8, 'metrics': 7, 'high-risk': 4, 'aggressive': 5 },
    'flexible': { 'opportunistic': 9, 'metrics': 8, 'network': 7, 'patient': 6, 'aggressive': 6 }
};

function pullLever() {
    const lever = document.getElementById('slot-lever');
    
    // Add pulled class for animation
    lever.classList.add('pulled');
    
    // Add terminal feedback
    addTerminalLine('> Lever pulled! Initiating spin sequence...');
    
    // Trigger spin after lever animation
    setTimeout(() => {
        spinSlots();
    }, 500);
    
    // Reset lever after spin completes
    setTimeout(() => {
        lever.classList.remove('pulled');
    }, 3000);
}

function spinSlots() {
    const spinButton = document.getElementById('spin-button');
    const results = document.getElementById('results');
    const advice = document.getElementById('advice');
    
    // Disable button during spin
    spinButton.disabled = true;
    spinButton.textContent = '[ SPINNING... ]';
    
    // Hide previous results
    results.style.display = 'none';
    advice.style.display = 'none';
    
    // Add terminal feedback
    addTerminalLine('> Initiating alignment sequence...');
    addTerminalLine('> Spinning stakeholder reels...');
    
    // Spin each reel with different durations for realistic effect
    spinReel('founder-reel', 'founder-symbol', founderSymbols, 1000);
    setTimeout(() => spinReel('investor-reel', 'investor-symbol', investorSymbols, 1500), 200);
    setTimeout(() => spinReel('manager-reel', 'manager-symbol', managerSymbols, 2000), 400);
    
    // Calculate results after all reels stop
    setTimeout(() => {
        addTerminalLine('> Calculating alignment matrix...');
        const results = calculateAlignment();
        displayResults(results);
        updateStats(results.multiplier);
        
        // Re-enable button
        spinButton.disabled = false;
        spinButton.textContent = '[ SPIN TO ALIGN ]';
        
        addTerminalLine('> Alignment assessment complete.');
    }, 2500);
}

function addTerminalLine(text) {
    const gameContainer = document.querySelector('.game-container');
    const terminalLine = document.createElement('div');
    terminalLine.className = 'terminal-line';
    terminalLine.textContent = text;
    gameContainer.insertBefore(terminalLine, gameContainer.firstChild);
    
    // Keep only last 3 terminal lines
    const terminalLines = gameContainer.querySelectorAll('.terminal-line');
    if (terminalLines.length > 3) {
        terminalLines[terminalLines.length - 1].remove();
    }
}

function spinReel(reelId, symbolId, symbols, duration) {
    const reel = document.getElementById(reelId);
    const symbol = document.getElementById(symbolId);
    
    // Add spinning animation
    reel.style.animation = 'spin 0.1s linear infinite';
    
    // Randomly change symbols during spin
    const spinInterval = setInterval(() => {
        const randomSymbol = symbols[Math.floor(Math.random() * symbols.length)];
        updateSymbol(symbol, randomSymbol);
    }, 100);
    
    // Stop spinning and show final result
    setTimeout(() => {
        clearInterval(spinInterval);
        reel.style.animation = 'none';
        
        // Set final symbol
        const finalSymbol = symbols[Math.floor(Math.random() * symbols.length)];
        updateSymbol(symbol, finalSymbol);
        
        // Store the result for calculation
        window.currentResults = window.currentResults || {};
        if (reelId === 'founder-reel') window.currentResults.founder = finalSymbol;
        if (reelId === 'investor-reel') window.currentResults.investor = finalSymbol;
        if (reelId === 'manager-reel') window.currentResults.manager = finalSymbol;
    }, duration);
}

function updateSymbol(symbolElement, symbol) {
    symbolElement.innerHTML = `
        <div>${symbol.symbol}</div>
        <div class="symbol-text">${symbol.text}</div>
    `;
}

function calculateAlignment() {
    const founder = window.currentResults.founder;
    const investor = window.currentResults.investor;
    const manager = window.currentResults.manager;
    
    // Calculate alignment scores
    const founderInvestorScore = alignmentMatrix[founder.type]?.[investor.type] || 0;
    const founderManagerScore = alignmentMatrix[founder.type]?.[manager.type] || 0;
    const investorManagerScore = alignmentMatrix[investor.type]?.[manager.type] || 0;
    
    const totalScore = founderInvestorScore + founderManagerScore + investorManagerScore;
    const avgScore = totalScore / 3;
    
    // Determine alignment level and multiplier
    let alignmentLevel, multiplier, riskLevel;
    
    if (avgScore >= 8) {
        alignmentLevel = 'PERFECT ALIGNMENT';
        multiplier = 10;
        riskLevel = 'low';
    } else if (avgScore >= 6) {
        alignmentLevel = 'GOOD ALIGNMENT';
        multiplier = 3;
        riskLevel = 'medium';
    } else {
        alignmentLevel = 'POOR ALIGNMENT';
        multiplier = 1;
        riskLevel = 'high';
    }
    
    return {
        alignmentLevel,
        multiplier,
        riskLevel,
        avgScore,
        founder,
        investor,
        manager,
        scores: {
            founderInvestor: founderInvestorScore,
            founderManager: founderManagerScore,
            investorManager: investorManagerScore
        }
    };
}

function displayResults(results) {
    const resultsDiv = document.getElementById('results');
    const adviceDiv = document.getElementById('advice');
    
    // Update alignment score
    const alignmentScore = document.getElementById('alignment-score');
    alignmentScore.textContent = results.alignmentLevel;
    alignmentScore.className = `alignment-score score-${results.riskLevel}`;
    
    // Update multiplier
    const multiplier = document.getElementById('multiplier');
    multiplier.textContent = `${results.multiplier}x MULTIPLIER`;
    
    // Update risk indicators
    const riskIndicators = document.getElementById('risk-indicators');
    riskIndicators.innerHTML = `<span class="risk-indicator risk-${results.riskLevel}">RISK LEVEL: ${results.riskLevel.toUpperCase()}</span>`;
    
    // Generate advice
    const adviceText = generateAdvice(results);
    document.getElementById('advice-text').innerHTML = adviceText;
    
    // Show results
    resultsDiv.style.display = 'block';
    adviceDiv.style.display = 'block';
}

function generateAdvice(results) {
    const { founder, investor, manager, scores } = results;
    
    let advice = `<strong>> ALIGNMENT BREAKDOWN:</strong><br><br>`;
    advice += `FOUNDER <strong>${founder.text}</strong> + INVESTOR <strong>${investor.text}</strong> = ${scores.founderInvestor}/10<br>`;
    advice += `FOUNDER <strong>${founder.text}</strong> + MANAGER <strong>${manager.text}</strong> = ${scores.founderManager}/10<br>`;
    advice += `INVESTOR <strong>${investor.text}</strong> + MANAGER <strong>${manager.text}</strong> = ${scores.investorManager}/10<br><br>`;
    
    if (results.multiplier === 10) {
        advice += `<strong>[SUCCESS] PERFECT ALIGNMENT DETECTED!</strong><br>Your stakeholder goals are optimally aligned. This configuration has maximum success probability with strong long-term potential.`;
    } else if (results.multiplier === 3) {
        advice += `<strong>[GOOD] GOOD ALIGNMENT STATUS</strong><br>Your team demonstrates adequate alignment with optimization opportunities. Focus on communication protocols and shared objective setting.`;
    } else {
        advice += `<strong>[WARNING] ALIGNMENT WARNING</strong><br>Significant stakeholder misalignment detected. Consider incentive restructuring, communication enhancement, or partner realignment.`;
    }
    
    return advice;
}

function updateStats(multiplier) {
    gameStats.totalSpins++;
    if (multiplier === 10) gameStats.perfectAlignments++;
    gameStats.totalMultiplier += multiplier;
    
    // Update display
    document.getElementById('total-spins').textContent = gameStats.totalSpins;
    document.getElementById('perfect-alignments').textContent = gameStats.perfectAlignments;
    document.getElementById('avg-multiplier').textContent = Math.round(gameStats.totalMultiplier / gameStats.totalSpins) + 'x';
}

function shareResults() {
    const results = window.currentResults;
    if (!results) {
        alert('> ERROR: No alignment data available. Please spin first.');
        return;
    }
    
    const shareText = `Creator Economy Alignment: ${results.founder.text} + ${results.investor.text} + ${results.manager.text} = ${calculateAlignment().multiplier}x multiplier! Try Creator Capital Alignment Slots!`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Creator Capital Alignment Slots',
            text: shareText,
            url: window.location.href
        });
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(shareText).then(() => {
            alert('> Results copied to clipboard. Ready for distribution.');
        });
    }
}

function resetGame() {
    addTerminalLine('> Resetting alignment matrix...');
    
    // Reset stats
    gameStats = {
        totalSpins: 0,
        perfectAlignments: 0,
        totalMultiplier: 0
    };
    
    // Update display
    document.getElementById('total-spins').textContent = '0';
    document.getElementById('perfect-alignments').textContent = '0';
    document.getElementById('avg-multiplier').textContent = '0x';
    
    // Hide results
    document.getElementById('results').style.display = 'none';
    document.getElementById('advice').style.display = 'none';
    
    // Reset to default symbols
    updateSymbol(document.getElementById('founder-symbol'), founderSymbols[0]);
    updateSymbol(document.getElementById('investor-symbol'), investorSymbols[0]);
    updateSymbol(document.getElementById('manager-symbol'), managerSymbols[0]);
    
    window.currentResults = null;
    
    addTerminalLine('> System reset complete. Ready for new assessment.');
}

// Add CSS for spinning animation
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        0% { transform: translateY(0); }
        100% { transform: translateY(-100px); }
    }
`;
document.head.appendChild(style);

// Initialize terminal
addTerminalLine('> Creator Capital Alignment Slots v1.0 initialized');
addTerminalLine('> Ready for stakeholder alignment assessment');
