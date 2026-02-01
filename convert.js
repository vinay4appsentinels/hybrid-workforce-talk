const pptxgen = require('pptxgenjs');
const html2pptx = require('./html2pptx.js');
const path = require('path');

async function createPresentation() {
    const pptx = new pptxgen();
    pptx.layout = 'LAYOUT_16x9';
    pptx.author = 'AppSentinels';
    pptx.title = 'The Hybrid Workforce: Managing Teams of Humans and AI Agents';
    pptx.subject = 'Expert Talk - Case Study';

    const slidesDir = '/tmp/hybrid-workforce/slides';

    const slideFiles = [
        'slide01-title.html',
        'slide02-shift.html',
        'slide03-tool-vs-coworker.html',
        'slide04-ai-today-tomorrow.html',
        'slide05-agentic-sdlc.html',
        'slide06-section2-intro.html',
        'slide07-three-gaps.html',
        'slide08-choice.html',
        'slide09-four-pillars.html',
        'slide10-data-security.html',
        'slide11-closing.html'
    ];

    for (let i = 0; i < slideFiles.length; i++) {
        const htmlFile = path.join(slidesDir, slideFiles[i]);
        console.log(`Processing slide ${i + 1}/${slideFiles.length}: ${slideFiles[i]}`);

        try {
            await html2pptx(htmlFile, pptx);
        } catch (error) {
            console.error(`Error processing ${slideFiles[i]}:`, error.message);
            throw error;
        }
    }

    const outputPath = '/tmp/hybrid-workforce/hybrid-workforce.pptx';
    await pptx.writeFile({ fileName: outputPath });
    console.log(`\nPresentation created: ${outputPath}`);
}

createPresentation().catch(err => {
    console.error('Failed to create presentation:', err);
    process.exit(1);
});
